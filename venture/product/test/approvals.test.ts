// The approval link: signed, expiring, and claimed exactly once.

import { describe, expect, it } from "vitest";
import { memoryDoorStores } from "../src/dsor/door.js";
import { ApprovalService, memoryApprovalStore } from "../src/worker/approvals.js";

const secret = "test-secret-at-least-32-characters-long";

function setup() {
  const memberships = memoryDoorStores([]).memberships([{ userId: "reviewer-a", companyId: "company-a", role: "reviewer" }]);
  const now = () => new Date("2026-12-19T10:00:00Z");
  const service = new ApprovalService({ secret, store: memoryApprovalStore(), memberships, now });
  return { service };
}

describe("the approval link is used once", () => {
  it("refuses a second click on the same link, even with the other decision", async () => {
    const { service } = setup();
    const link = service.create("company-a", "intent-1", "reviewer-a");
    await expect(service.decide(link, "approved", "reviewer-a")).resolves.toMatchObject({ decision: "approved" });
    await expect(service.decide(link, "rejected", "reviewer-a")).rejects.toThrow(/already used/);
  });

  it("two concurrent clicks: exactly one succeeds", async () => {
    const { service } = setup();
    const link = service.create("company-a", "intent-2", "reviewer-a");
    const outcomes = await Promise.allSettled([
      service.decide(link, "approved", "reviewer-a"),
      service.decide(link, "rejected", "reviewer-a"),
    ]);
    expect(outcomes.filter((o) => o.status === "fulfilled")).toHaveLength(1);
    expect(outcomes.filter((o) => o.status === "rejected")).toHaveLength(1);
  });

  it("cannot decide another company's approval: the scope is in the signed token and checked against membership", async () => {
    const { service } = setup();
    const linkForB = service.create("company-b", "intent-3", "reviewer-a");
    await expect(service.decide(linkForB, "approved", "reviewer-a")).rejects.toThrow(/role is needed|forbidden/);
  });

  it("refuses to sign at all without an explicit secret", () => {
    const memberships = memoryDoorStores([]).memberships([]);
    expect(
      () =>
        new ApprovalService({
          secret: "",
          store: memoryApprovalStore(),
          memberships,
          now: () => new Date("2026-12-19T10:00:00Z"),
        }),
    ).toThrow(/explicit secret/);
  });

  it("the store refuses to overwrite a decision once set", async () => {
    const store = memoryApprovalStore();
    await store.save("company-a", { companyId: "company-a", intentId: "i-1", reviewerUserId: "r", decision: "approved", at: "x" });
    await expect(
      store.save("company-a", { companyId: "company-a", intentId: "i-1", reviewerUserId: "r", decision: "rejected", at: "y" }),
    ).rejects.toThrow(/already decided/);
    expect((await store.get("company-a", "i-1"))?.decision).toBe("approved");
  });
});
