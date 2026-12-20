import { createHmac, timingSafeEqual } from "node:crypto";
import { Refused } from "../core/errors.js";
import type { MembershipStore } from "../tenant/memberships.js";

export type ApprovalPayload = { companyId: string; intentId: string; reviewerUserId: string; expiresAt: number };
export type Approval = { companyId: string; intentId: string; reviewerUserId: string; decision: "approved" | "rejected"; at: string };

/** A signed, expiring link: the signature proves we issued it, the expiry limits it. */
export function signApprovalLink(secret: string, payload: ApprovalPayload): string {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = createHmac("sha256", secret).update(body).digest("base64url");
  return `${body}.${signature}`;
}

export function verifyApprovalLink(secret: string, token: string, now: Date): ApprovalPayload {
  const [body, signature] = token.split(".");
  if (!body || !signature) throw new Refused("bad-link", "The approval link is malformed.");
  const expected = createHmac("sha256", secret).update(body).digest("base64url");
  const given = Buffer.from(signature);
  const want = Buffer.from(expected);
  if (given.length !== want.length || !timingSafeEqual(given, want)) {
    throw new Refused("bad-link", "The approval link is not signed by us.");
  }
  const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as ApprovalPayload;
  if (now.getTime() > payload.expiresAt) throw new Refused("expired", "The approval link has expired.");
  return payload;
}

export interface ApprovalStore {
  save(approval: Approval): Promise<void>;
  get(intentId: string): Promise<Approval | undefined>;
}

export function memoryApprovalStore(): ApprovalStore {
  const rows = new Map<string, Approval>();
  return {
    async save(approval) {
      rows.set(approval.intentId, approval);
    },
    async get(intentId) {
      return rows.get(intentId);
    },
  };
}

/**
 * The reviewer approves from a signed link, signed in. Their membership is
 * re-checked at the moment of deciding, so a removed reviewer is refused.
 */
export class ApprovalService {
  constructor(
    private readonly deps: {
      secret: string;
      store: ApprovalStore;
      memberships: MembershipStore;
      now: () => Date;
    },
  ) {}

  create(companyId: string, intentId: string, reviewerUserId: string, ttlMs = 7 * 24 * 3600 * 1000): string {
    return signApprovalLink(this.deps.secret, {
      companyId,
      intentId,
      reviewerUserId,
      expiresAt: this.deps.now().getTime() + ttlMs,
    });
  }

  async decide(token: string, decision: "approved" | "rejected", signedInUserId: string): Promise<Approval> {
    const payload = verifyApprovalLink(this.deps.secret, token, this.deps.now());
    if (payload.reviewerUserId !== signedInUserId) {
      throw new Refused("not-the-reviewer", "Only the named reviewer may decide this approval.");
    }
    const role = await this.deps.memberships.roleOf(signedInUserId, payload.companyId);
    if (role !== "owner" && role !== "reviewer") {
      throw new Refused("forbidden", "The reviewer role is needed, and it is re-checked now.");
    }
    const approval: Approval = {
      companyId: payload.companyId,
      intentId: payload.intentId,
      reviewerUserId: signedInUserId,
      decision,
      at: this.deps.now().toISOString(),
    };
    await this.deps.store.save(approval);
    return approval;
  }
}
