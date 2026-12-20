import { describe, expect, it } from "vitest";
import type { Caller } from "../src/core/context.js";
import { fakeAdapter } from "../src/dsor/adapters/fake.js";
import { nativeNeonAdapter, type SqlClient } from "../src/dsor/adapters/native-neon.js";
import { runPortContract } from "../src/dsor/contract.js";
import { memoryDoorStores, Door } from "../src/dsor/door.js";

const ownerA: Caller = { userId: "user-a", companyId: "company-a", role: "owner" };
const viewerA: Caller = { userId: "viewer-a", companyId: "company-a", role: "viewer" };

function setup(options: { adapterThrows?: boolean; memberships?: Array<{ userId: string; companyId: string; role: "owner" | "reviewer" | "viewer" }> } = {}) {
  const events: string[] = [];
  const stores = memoryDoorStores(events);
  const port = fakeAdapter(
    {
      accounts: [{ companyId: "company-a", code: "5100", name: "Ingredients" }],
      transactions: [
        { companyId: "company-a", id: "t-a", date: "2026-11-02", description: "FLOUR", amountMinor: 425_000n, currency: "PKR" },
        { companyId: "company-b", id: "t-b", date: "2026-11-02", description: "SECRET B", amountMinor: 999_999n, currency: "PKR" },
      ],
    },
    options.adapterThrows ? () => { throw new Error("network down after the call"); } : undefined,
  );
  const door = new Door({
    port,
    adapterFor: () => port,
    memberships: stores.memberships(
      options.memberships ?? [
        { userId: "user-a", companyId: "company-a", role: "owner" },
        { userId: "viewer-a", companyId: "company-a", role: "viewer" },
      ],
    ),
    rules: stores.rules({ approvalThresholdMinor: 100_000n }),
    approvals: stores.approvals(),
    idempotency: stores.idempotency(),
    decisions: stores.decisions(),
    intents: stores.intents(),
    evidence: stores.evidence(),
    now: () => new Date("2026-12-19T10:00:00Z"),
    trace: (event) => events.push(event),
  });
  return { door, events, port };
}

const entry = { date: "2026-11-02", description: "FLOUR", amountMinor: 42_500n, currency: "PKR", category: "5100" };

describe("the governed door", () => {
  it("records the decision before the port call, and the intent before a side effect", async () => {
    const { door, events } = setup();
    const outcome = await door.execute(ownerA, { kind: "post_entries", entries: [entry] }, "key-1");
    expect(outcome.status).toBe("committed");
    const decision = events.indexOf("decision");
    const intent = events.indexOf("intent");
    const posted = events.indexOf("port.postEntries");
    expect(decision).toBeGreaterThanOrEqual(0);
    expect(decision).toBeLessThan(posted);
    expect(intent).toBeGreaterThanOrEqual(0);
    expect(intent).toBeLessThan(posted);
  });

  it("refuses a viewer, and records the refusal as a decision", async () => {
    const { door, events } = setup();
    const outcome = await door.execute(viewerA, { kind: "post_entries", entries: [entry] }, "key-2");
    expect(outcome.status).toBe("refused");
    expect(events).toContain("decision");
    expect(events).not.toContain("port.postEntries");
  });

  it("re-checks the role in the database, not the caller's word", async () => {
    const { door } = setup({ memberships: [{ userId: "user-a", companyId: "company-a", role: "viewer" }] });
    const outcome = await door.execute(ownerA, { kind: "post_entries", entries: [entry] }, "key-3");
    expect(outcome.status).toBe("refused");
  });

  it("posts once for one idempotency key, however often it is called", async () => {
    const { door, port } = setup();
    const first = await door.execute(ownerA, { kind: "post_entries", entries: [entry] }, "key-4");
    const second = await door.execute(ownerA, { kind: "post_entries", entries: [entry] }, "key-4");
    expect(first.status).toBe("committed");
    expect(second.status).toBe("committed");
    expect(port.postedEntries()).toHaveLength(1);
  });

  it("waits for an approval when the rules demand one, and proceeds once it exists", async () => {
    const { door, events } = setup();
    const big = { ...entry, amountMinor: 200_000n };
    const refused = await door.execute(ownerA, { kind: "post_entries", entries: [big] }, "key-5");
    expect(refused).toMatchObject({ status: "refused", code: "approval-required" });
    events.length = 0;
    await door.execute(ownerA, { kind: "approve", intentId: "key-5" }, "key-6");
    const approved = await door.execute(ownerA, { kind: "post_entries", entries: [big] }, "key-5");
    expect(approved.status).toBe("committed");
  });

  it("refuses a command that carries a company id (the company comes from the caller)", async () => {
    const { door } = setup();
    const outcome = await door.execute(ownerA, { kind: "post_entries", entries: [entry], companyId: "company-b" }, "key-7");
    expect(outcome.status).toBe("refused");
  });

  it("reports OUTCOME_UNKNOWN, never success or failure, when the outcome can't be known", async () => {
    const { door } = setup({ adapterThrows: true });
    const outcome = await door.execute(ownerA, { kind: "post_entries", entries: [entry] }, "key-8");
    expect(outcome.status).toBe("outcome_unknown");
  });

  it("keeps money exact with a currency", async () => {
    const { door, port } = setup();
    // Under the approval threshold: this tests exactness, not the approval rule.
    const sum = { ...entry, amountMinor: 99_901n };
    await door.execute(ownerA, { kind: "post_entries", entries: [sum] }, "key-9");
    expect(port.postedEntries()[0]?.amountMinor).toBe(99_901n);
    expect(port.postedEntries()[0]?.currency).toBe("PKR");
  });
});

describe("the port contract, on every adapter", () => {
  // The fake adapter now; the native one needs the founder's Neon branch.
  runPortContract("fake", () => fakeAdapter({ accounts: [], transactions: [] }));

  const url = process.env.DATABASE_URL;
  (url ? it : it.skip)("native-neon sets the company on the transaction before every query", async () => {
    const calls: string[] = [];
    const client: SqlClient = {
      async transaction(companyId, fn) {
        calls.push(`set_config:${companyId}`);
        return fn({
          async query(text) {
            calls.push(text.trim().split(/\s+/)[0] ?? "");
            return { rows: [] };
          },
        });
      },
    };
    const adapter = nativeNeonAdapter(client);
    await adapter.listTransactions({ companyId: "company-a", userId: "u", role: "owner" }, "2026-11");
    expect(calls[0]).toBe("set_config:company-a");
    expect(calls.length).toBeGreaterThan(1);
  });
});
