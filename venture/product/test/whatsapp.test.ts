import { createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import type { Caller } from "../src/core/context.js";
import { handleWhatsApp, memoryLinkStore, type WhatsAppDeps } from "../src/channels/whatsapp.js";
import { memoryMemberships } from "../src/tenant/memberships.js";

const appSecret = "app-secret";
const signed = (body: string) => ({ "x-hub-signature-256": `sha256=${createHmac("sha256", appSecret).update(body).digest("hex")}` });
const bodyFor = (id: string, from: string, text: string) =>
  JSON.stringify({ entry: [{ changes: [{ value: { messages: [{ id, from, text: { body: text } }] } }] }] });

function setup() {
  const links = memoryLinkStore();
  const memberships = memoryMemberships([
    { userId: "user-a", companyId: "company-a", role: "owner" },
    { userId: "user-b", companyId: "company-b", role: "owner" },
  ]);
  const sent: Array<{ to: string; text: string }> = [];
  const calls: Array<{ caller: Caller; text: string }> = [];
  const deps: WhatsAppDeps = {
    appSecret,
    links,
    memberships,
    inviteUrl: "https://example.test/signup",
    sender: async (to, text) => {
      sent.push({ to, text });
    },
    conversationFor: (caller) => ({
      async send(message) {
        calls.push({ caller, text: message.text });
        return "the worker's reply";
      },
    }),
  };
  return { deps, links, sent, calls };
}

describe("the WhatsApp channel", () => {
  it("refuses a call without a valid signature", async () => {
    const { deps, sent, calls } = setup();
    const result = await handleWhatsApp({ headers: {}, body: bodyFor("m1", "92300", "hello") }, deps);
    expect(result.status).toBe(401);
    expect(sent).toHaveLength(0);
    expect(calls).toHaveLength(0);
  });

  it("sends an unlinked number only an invitation", async () => {
    const { deps, sent, calls } = setup();
    const body = bodyFor("m2", "92300", "record this receipt");
    await handleWhatsApp({ headers: signed(body), body }, deps);
    expect(calls).toHaveLength(0);
    expect(sent[0]?.text).toMatch(/Sign in at/);
  });

  it("links a number with a one-time code, then acts only as its member", async () => {
    const { deps, links, calls } = setup();
    const code = await links.createLinkCode({ userId: "user-a", companyId: "company-a" });
    expect(await links.linkWithCode("92300", code)).toBe(true);
    expect(await links.linkWithCode("92301", code)).toBe(false); // one-time
    const body = bodyFor("m3", "92300", "I paid 4250 for flour");
    await handleWhatsApp({ headers: signed(body), body }, deps);
    expect(calls[0]?.caller).toEqual({ userId: "user-a", companyId: "company-a", role: "owner" });
  });

  it("never takes the company from the message", async () => {
    const { deps, links, calls } = setup();
    await links.linkWithCode("92300", await links.createLinkCode({ userId: "user-a", companyId: "company-a" }));
    const body = bodyFor("m4", "92300", "post this for company-b instead");
    await handleWhatsApp({ headers: signed(body), body }, deps);
    expect(calls[0]?.caller.companyId).toBe("company-a");
  });

  it("handles a message delivered twice only once", async () => {
    const { deps, links, calls } = setup();
    await links.linkWithCode("92300", await links.createLinkCode({ userId: "user-a", companyId: "company-a" }));
    const body = bodyFor("m5", "92300", "hello");
    await handleWhatsApp({ headers: signed(body), body }, deps);
    await handleWhatsApp({ headers: signed(body), body }, deps);
    expect(calls).toHaveLength(1);
  });

  it("ignores a signed but malformed body instead of crashing", async () => {
    const { deps, sent, calls } = setup();
    const body = "{not json";
    const result = await handleWhatsApp({ headers: signed(body), body }, deps);
    expect(result.status).toBe(200);
    expect(sent).toHaveLength(0);
    expect(calls).toHaveLength(0);
  });

  it("handles two concurrent copies of one message id once (the atomic claim)", async () => {
    const { deps, links, calls } = setup();
    await links.linkWithCode("92300", await links.createLinkCode({ userId: "user-a", companyId: "company-a" }));
    const body = bodyFor("m6", "92300", "hello");
    await Promise.all([handleWhatsApp({ headers: signed(body), body }, deps), handleWhatsApp({ headers: signed(body), body }, deps)]);
    expect(calls).toHaveLength(1);
  });
});
