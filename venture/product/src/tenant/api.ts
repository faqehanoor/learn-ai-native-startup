import { can } from "../core/roles.js";
import type { Caller } from "../core/context.js";
import { Refused } from "../core/errors.js";
import { resolveCaller, type Session, type TenantTx } from "./module.js";
import type { MembershipStore } from "./memberships.js";

export type ApiRequest = {
  method: string;
  path: string;
  body: Record<string, unknown>;
  headers: Record<string, string>;
};

export type ApiResponse = { status: number; body: unknown };

export type ApiDeps = { session: Session | null; memberships: MembershipStore; tx: TenantTx };

/**
 * The small API. The company comes from the session; any company in the body,
 * a header or a document is data, and is never used.
 */
export async function handleApi(request: ApiRequest, deps: ApiDeps): Promise<ApiResponse> {
  let caller: Caller;
  try {
    caller = await resolveCaller(deps.session, deps.memberships, deps.tx);
  } catch (error) {
    if (error instanceof Refused) return { status: 401, body: { error: error.code, message: error.message } };
    throw error;
  }

  if (request.method === "GET" && request.path === "/api/v1/whoami") {
    return { status: 200, body: { companyId: caller.companyId, role: caller.role } };
  }

  if (request.method === "POST" && request.path === "/api/v1/closes/approve") {
    if (!can(caller.role, "approve_close")) return { status: 403, body: { error: "forbidden", action: "approve_close" } };
    return { status: 200, body: { approved: String(request.body.period ?? ""), companyId: caller.companyId } };
  }

  if (request.method === "POST" && request.path === "/api/v1/expenses") {
    if (!can(caller.role, "record_expense")) return { status: 403, body: { error: "forbidden", action: "record_expense" } };
    // body.companyId and any note are data: never the company.
    return { status: 201, body: { recordedFor: caller.companyId, amount: String(request.body.amount ?? "") } };
  }

  return { status: 404, body: { error: "not-found" } };
}
