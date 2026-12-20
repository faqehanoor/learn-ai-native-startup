// The WhatsApp channel (Cloud API). The signature is checked first, a duplicate
// delivery is handled once, a number acts only as the member it is linked to,
// and a chat reply can never approve anything - approvals are signed links.

import { createHmac, timingSafeEqual } from "node:crypto";
import type { Caller } from "../core/context.js";
import type { MembershipStore } from "../tenant/memberships.js";

export type WhatsAppRequest = { headers: Record<string, string>; body: string };

export type LinkedMember = { userId: string; companyId: string };

export interface LinkStore {
  byNumber(number: string): Promise<LinkedMember | null>;
  createLinkCode(member: LinkedMember): Promise<string>;
  linkWithCode(number: string, code: string): Promise<boolean>;
  /** Claims a message id atomically: true only for the first delivery. */
  claimMessage(id: string): Promise<boolean>;
}

export function memoryLinkStore(): LinkStore {
  const numbers = new Map<string, LinkedMember>();
  const codes = new Map<string, LinkedMember>();
  const seen = new Set<string>();
  let counter = 0;
  return {
    async byNumber(number) {
      return numbers.get(number) ?? null;
    },
    async createLinkCode(member) {
      const code = `code-${++counter}`;
      codes.set(code, member);
      return code;
    },
    async linkWithCode(number, code) {
      const member = codes.get(code);
      if (!member) return false;
      codes.delete(code); // one-time
      numbers.set(number, member);
      return true;
    },
    async claimMessage(id) {
      // No await between the check and the write: one winner, even for concurrent copies.
      if (seen.has(id)) return false;
      seen.add(id);
      return true;
    },
  };
}

export function verifyWhatsAppSignature(appSecret: string, body: string, header: string | undefined): boolean {
  if (!header?.startsWith("sha256=")) return false;
  const expected = `sha256=${createHmac("sha256", appSecret).update(body).digest("hex")}`;
  const given = Buffer.from(header);
  const want = Buffer.from(expected);
  return given.length === want.length && timingSafeEqual(given, want);
}

type Incoming = { id: string; from: string; text: string };

type CloudApiBody = {
  entry?: Array<{
    changes?: Array<{
      value?: {
        messages?: Array<{ id: string; from: string; text?: { body?: string } }>;
      };
    }>;
  }>;
};

function parseMessage(body: string): Incoming | null {
  let parsed: CloudApiBody;
  try {
    parsed = JSON.parse(body) as CloudApiBody;
  } catch {
    return null; // a signed but malformed body: nothing to act on, never a crash
  }
  const message = parsed.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
  if (!message) return null; // a status callback, not a message
  if (typeof message.id !== "string" || typeof message.from !== "string") return null;
  return { id: message.id, from: message.from, text: message.text?.body ?? "" };
}

export type WhatsAppDeps = {
  appSecret: string;
  links: LinkStore;
  memberships: MembershipStore;
  conversationFor: (caller: Caller, conversationId: string) => { send(message: { text: string; receipt?: { name: string; content: string } }): Promise<string> };
  sender: (to: string, text: string) => Promise<void>;
  inviteUrl: string;
};

export async function handleWhatsApp(request: WhatsAppRequest, deps: WhatsAppDeps): Promise<{ status: number }> {
  if (!verifyWhatsAppSignature(deps.appSecret, request.body, request.headers["x-hub-signature-256"])) {
    return { status: 401 };
  }
  const message = parseMessage(request.body);
  if (!message) return { status: 200 };

  // Meta can deliver the same message twice; the atomic claim handles it once.
  if (!(await deps.links.claimMessage(message.id))) return { status: 200 };

  const linked = await deps.links.byNumber(message.from);
  if (!linked) {
    await deps.sender(message.from, `I don't know this number yet. Sign in at ${deps.inviteUrl} and link it with a one-time code.`);
    return { status: 200 };
  }

  const role = await deps.memberships.roleOf(linked.userId, linked.companyId);
  if (!role) {
    await deps.sender(message.from, "That account is no longer a member of the company. Sign in for an invitation.");
    return { status: 200 };
  }

  // The company and role come from the link, never from what the message says.
  const caller: Caller = { userId: linked.userId, companyId: linked.companyId, role };
  const conversation = deps.conversationFor(caller, `whatsapp:${message.from}`);
  const reply = await conversation.send({ text: message.text });
  await deps.sender(message.from, reply);
  return { status: 200 };
}
