// Stage E: the real customer door. Better Auth (organization plugin) handles
// /api/auth/*; /api/v1/* goes through the tenant module, which takes the person,
// company and role from the session and the member table - never from the request.
// Secrets: BETTER_AUTH_SECRET (and BETTER_AUTH_URL) set with `wrangler secret put`.
// To deploy this entry, set "main": "deploy/auth-worker.ts" in wrangler.jsonc.

import { Client } from "@neondatabase/serverless";
import { createAuth, type AuthEnv } from "./auth.js";
import { handleApi } from "../src/tenant/api.js";
import type { MembershipStore } from "../src/tenant/memberships.js";
import { sessionFromAuth } from "../src/tenant/module.js";

// The Durable Objects and the Workflow stay bound to this Worker.
export { ConversationDO, CoordinatorDO } from "./stage2-worker.js";
export { MonthlyClose } from "./stage3-worker.js";

type Env = AuthEnv;

// One auth instance per isolate (its pool is per instance, not per request).
let cached: { key: string; auth: ReturnType<typeof createAuth> } | null = null;
function authFor(env: Env) {
  const key = `${env.APP_DATABASE_URL}|${env.BETTER_AUTH_SECRET}|${env.BETTER_AUTH_URL ?? ""}`;
  if (cached?.key !== key) cached = { key, auth: createAuth(env) };
  return cached.auth;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const auth = authFor(env);

    // Sign-in, sign-out, session, organization and invitation endpoints.
    if (url.pathname.startsWith("/api/auth/")) return auth.handler(request);

    if (!url.pathname.startsWith("/api/v1/")) return new Response("not found", { status: 404 });

    const session = await auth.api.getSession({ headers: request.headers });
    const db = new Client({ connectionString: env.APP_DATABASE_URL });
    await db.connect();
    try {
      await db.query("begin");
      const query = (text: string, params?: unknown[]) => db.query(text, params);

      // Read fresh from Better Auth's member table on every request.
      const memberships: MembershipStore = {
        async roleOf(userId, companyId) {
          const { rows } = await query('select role from member where "userId" = $1 and "organizationId" = $2', [userId, companyId]);
          const role = String(rows[0]?.role ?? "");
          return role === "owner" || role === "reviewer" || role === "viewer" ? role : null;
        },
        async remove() {
          throw new Error("Better Auth owns membership changes.");
        },
      };

      const body = request.method === "GET" ? {} : ((await request.json().catch(() => ({}))) as Record<string, unknown>);
      const result = await handleApi(
        { method: request.method, path: url.pathname, body, headers: Object.fromEntries(request.headers) },
        {
          session: sessionFromAuth(session?.session ?? null),
          memberships,
          tx: {
            async setCompany(companyId) {
              await query("select set_config('app.company_id', $1, true)", [companyId]);
            },
          },
        },
      );
      await db.query("commit");
      return Response.json(result.body, { status: result.status });
    } catch (error) {
      await db.query("rollback");
      throw error;
    } finally {
      await db.end();
    }
  },
};
