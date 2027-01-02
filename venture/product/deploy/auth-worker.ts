// Stage E: the real customer door. Better Auth (organization plugin) handles
// /api/auth/*; /api/v1/* goes through the tenant module, which takes the person,
// company and role from the session and the member table - never from the request.
// Secrets: BETTER_AUTH_SECRET (and BETTER_AUTH_URL) set with `wrangler secret put`.
// To deploy this entry, set "main": "deploy/auth-worker.ts" in wrangler.jsonc.

import { Client } from "@neondatabase/serverless";
import { createAuth, type AuthEnv } from "./auth.js";
import { renderOAuthConsentPage, renderOAuthLoginPage } from "../src/auth/oauth-pages.js";
import { handleApi } from "../src/tenant/api.js";
import type { MembershipStore } from "../src/tenant/memberships.js";
import { sessionFromAuth } from "../src/tenant/module.js";
import { draftOutreachBatch, parseTrackerCsv } from "../src/outreach/batch.js";
import { runWeeklyBrief, type BriefSender } from "../src/operations/brief-runner.js";
import type { ContributionSnapshot, FunnelCounts } from "../src/operations/weekly-brief.js";
import type { UsageRow } from "../src/usage/usage.js";

// The Durable Objects and the Workflow stay bound to this Worker.
export { ConversationDO, CoordinatorDO } from "./stage2-worker.js";
export { MonthlyClose } from "./stage3-worker.js";
export { ScreenDraftDO } from "./screen-draft-do.js";

type Env = AuthEnv;

// One auth instance PER REQUEST, never across requests: Workers forbids reusing a
// connection pool's I/O from the request that created it ("Cannot perform I/O on
// behalf of a different request"). The pool is closed before the request returns.
export default {
  // Step 41 (option B): draft outreach batches on a schedule. NEVER sends messages.
  // Step 42: Monday weekly metrics brief (Cron "0 8 * * 1"). Sends only when
  // deployment adapters are configured; reads each company's usage under its own
  // RLS/audited service identity (per-company usageFor). No customer names.
  async scheduled(controller: ScheduledController, env: Env & {
    TRACKER_CSV?: string;
    BRIEF_TO?: string;
    BRIEF_COMPANY_IDS?: string;
    BRIEF_USAGE_JSON?: string;
    BRIEF_PREVIOUS_USAGE_JSON?: string;
    BRIEF_CONTRIBUTION_JSON?: string;
    BRIEF_PREVIOUS_CONTRIBUTION_JSON?: string;
    BRIEF_FUNNEL_JSON?: string;
    BRIEF_PREVIOUS_FUNNEL_JSON?: string;
  }, _ctx: ExecutionContext): Promise<void> {
    const today = new Date().toISOString().slice(0, 10);

    // Monday 08:00 UTC: weekly metrics brief.
    if (controller.cron === "0 8 * * 1") {
      const to = env.BRIEF_TO;
      if (!to) {
        console.log(JSON.stringify({ kind: "weekly-brief", generatedAt: today, sent: false, note: "BRIEF_TO not configured; no brief sent. Configure per-company RLS usage source + email sender." }));
        return;
      }
      const companyIds = JSON.parse(env.BRIEF_COMPANY_IDS ?? "[]") as string[];
      const usage = JSON.parse(env.BRIEF_USAGE_JSON ?? "[]") as UsageRow[];
      const previousUsage = JSON.parse(env.BRIEF_PREVIOUS_USAGE_JSON ?? "[]") as UsageRow[];
      const contribution = JSON.parse(env.BRIEF_CONTRIBUTION_JSON ?? "null") as ContributionSnapshot | null;
      const previousContribution = JSON.parse(env.BRIEF_PREVIOUS_CONTRIBUTION_JSON ?? "null") as ContributionSnapshot | null;
      const funnel = JSON.parse(env.BRIEF_FUNNEL_JSON ?? "null") as FunnelCounts | null;
      const previousFunnel = JSON.parse(env.BRIEF_PREVIOUS_FUNNEL_JSON ?? "null") as FunnelCounts | null;
      if (!contribution || !funnel || companyIds.length === 0) {
        console.log(JSON.stringify({ kind: "weekly-brief", generatedAt: today, sent: false, note: "Missing BRIEF_COMPANY_IDS/BRIEF_CONTRIBUTION_JSON/BRIEF_FUNNEL_JSON; no brief sent." }));
        return;
      }
      // NOTE: This env-JSON path is a staging/dry-run wiring. Production must supply
      // usageFor that reads each company under its own RLS/audited service identity.
      const usageByCompany = new Map<string, UsageRow[]>();
      for (const row of usage) {
        const list = usageByCompany.get(row.companyId) ?? [];
        list.push(row);
        usageByCompany.set(row.companyId, list);
      }
      const prevByCompany = new Map<string, UsageRow[]>();
      for (const row of previousUsage) {
        const list = prevByCompany.get(row.companyId) ?? [];
        list.push(row);
        prevByCompany.set(row.companyId, list);
      }
      const sender: BriefSender = {
        async send(message) {
          // Deployment must replace with a real email sender (secret-configured). No secrets in repo.
          console.log(JSON.stringify({ kind: "weekly-brief.email", to: message.to, subject: message.subject }));
          console.log(message.text);
        },
      };
      // weekOf = the Monday of the previous week (the week being reported).
      const d = new Date(`${today}T00:00:00Z`);
      d.setUTCDate(d.getUTCDate() - 7);
      const weekOf = d.toISOString().slice(0, 10);
      const result = await runWeeklyBrief({
        weekOf,
        now: () => new Date(`${today}T08:00:00Z`),
        companies: async () => companyIds,
        usageFor: async (companyId) => usageByCompany.get(companyId) ?? [],
        contribution: async () => contribution,
        previousContribution: async () => previousContribution ?? undefined,
        funnel: async () => funnel,
        previousFunnel: async () => previousFunnel ?? undefined,
        sender,
        to,
      });
      console.log(JSON.stringify({ kind: "weekly-brief", generatedAt: today, weekOf, sent: result.sent, companies: result.companies }));
      return;
    }

    // Outreach batch draft (Mon/Thu 04:00 UTC). NEVER sends messages.
    const csv = env.TRACKER_CSV ?? "";
    if (!csv.trim()) {
      console.log(JSON.stringify({ kind: "outreach.batch", generatedAt: today, requiresApproval: true, sendsNothing: true, messages: [], note: "No TRACKER_CSV bound; draft nothing. Founder must provide tracker and approve batches." }));
      return;
    }
    const batch = draftOutreachBatch(parseTrackerCsv(csv), today);
    // Draft only. A human-approved send step is separate and never automatic.
    console.log(JSON.stringify({ kind: "outreach.batch", ...batch }));
  },

  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Minimal staging OAuth pages (login/consent) for Better Auth oauth-provider.
    // These are simple operator-facing pages; no secrets, no customer data.
    // All query-string values are escaped in src/auth/oauth-pages.ts.
    if (url.pathname === "/oauth/login") {
      return new Response(renderOAuthLoginPage(url.searchParams.get("callbackURL")), {
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
    if (url.pathname === "/oauth/consent") {
      const html = renderOAuthConsentPage({
        oauthQuery: url.search.slice(1),
        clientId: url.searchParams.get("client_id"),
        scope: url.searchParams.get("scope"),
      });
      return new Response(html, { headers: { "content-type": "text/html; charset=utf-8" } });
    }

    // Keep the CPU-heavy organization plugin off the OAuth/sign-in paths. The
    // staging auth Worker runs on Workers Free (10 ms CPU/request) and creating
    // Better Auth with every plugin on every request exceeded the limit.
    // OAuth endpoints, sign-in and JWKS only need the core + JWT + OAuth provider.
    const liteAuthPath =
      url.pathname === "/api/auth/ok" ||
      url.pathname === "/api/auth/jwks" ||
      url.pathname.startsWith("/api/auth/sign-in/") ||
      url.pathname.startsWith("/api/auth/sign-out") ||
      url.pathname.startsWith("/api/auth/oauth2/") ||
      url.pathname.startsWith("/api/auth/.well-known/");
    const auth = createAuth(env, { includeOrganization: !liteAuthPath });

    // Sign-in, sign-out, session, organization and invitation endpoints.
    if (url.pathname.startsWith("/api/auth/")) {
      try {
        return await auth.handler(request);
      } finally {
        await auth.close().catch(() => {});
      }
    }

    if (!url.pathname.startsWith("/api/v1/")) {
      await auth.close().catch(() => {});
      return new Response("not found", { status: 404 });
    }

    let session: Awaited<ReturnType<typeof auth.api.getSession>>;
    try {
      session = await auth.api.getSession({ headers: request.headers });
    } finally {
      await auth.close().catch(() => {});
    }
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
