// Dedicated staging MCP worker (OAuth-protected, read-only, fictional company only).
// Better Auth is the OAuth authorization server (configured in deploy/auth.ts).
// This worker is a resource server: it validates Bearer access tokens and exposes
// only read-only MCP tools for the red-team fictional staging company.

import { Client } from "@neondatabase/serverless";
import { createMcpOAuthAuthenticator } from "../src/mcp/oauth-auth.js";
import { DEMO_INSTRUCTIONS, READ_ONLY_TOOLS, demoCallerFor } from "../src/mcp/demo-connector.js";
import { createDemoWorld } from "../src/mcp/demo-world.js";
import { handleMcp, type JsonRpcRequest } from "../src/mcp/server.js";
import type { MembershipStore } from "../src/tenant/memberships.js";

export interface Env {
  APP_DATABASE_URL: string;
  DEMO_MODE?: string;
  /** Better Auth issuer/base URL (e.g. https://ledger-desk-staging...workers.dev) */
  BETTER_AUTH_URL?: string;
  /** OAuth MCP resource audience (this worker's /mcp URL). */
  OAUTH_MCP_AUDIENCE?: string;
  /** JWKS URL; defaults to `${BETTER_AUTH_URL}/api/auth/jwks`. */
  OAUTH_JWKS_URL?: string;
  /** Optional remote introspection (enables revocation checks). */
  OAUTH_INTROSPECT_URL?: string;
  OAUTH_INTROSPECT_CLIENT_ID?: string;
  OAUTH_INTROSPECT_CLIENT_SECRET?: string;
  /** Fictional staging company only. */
  OAUTH_ALLOWED_COMPANY_ID?: string;
  /** Required scope, space not used; single scope name. */
  OAUTH_REQUIRED_SCOPE?: string;
}

let world: Promise<Awaited<ReturnType<typeof createDemoWorld>>> | null = null;
function demoWorld() {
  // Read-only MCP staging: no approval-link signing/verification.
  world ??= createDemoWorld(() => new Date(), { includeApprovals: false });
  return world;
}

function json(status: number, body: unknown): Response {
  return Response.json(body, { status });
}

function isStaging(env: Env): boolean {
  return env.DEMO_MODE === "staging";
}

function membershipStore(env: Env): MembershipStore {
  return {
    async roleOf(userId, companyId) {
      const db = new Client({ connectionString: env.APP_DATABASE_URL });
      await db.connect();
      try {
        await db.query("begin");
        await db.query("select set_config('app.company_id', $1, true)", [companyId]);
        const { rows } = await db.query("select role from memberships where user_id = $1", [userId]);
        await db.query("commit");
        const role = rows[0]?.role;
        return role === "owner" || role === "reviewer" || role === "viewer" ? role : null;
      } catch (error) {
        await db.query("rollback").catch(() => {});
        throw error;
      } finally {
        await db.end();
      }
    },
    async remove() {
      throw new Error("Membership mutation is not supported by MCP staging worker.");
    },
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/health") return json(200, { status: "ok", service: "ledger-desk-mcp-staging" });
    if (url.pathname !== "/mcp") return json(404, { error: "not-found" });
    if (request.method !== "POST") return new Response("method not allowed", { status: 405 });

    // Fail closed outside staging.
    if (!isStaging(env)) {
      return json(403, { error: "staging-only", message: "This MCP endpoint is only available in staging." });
    }

    // Better Auth's issuer is its base path, e.g. https://host/api/auth (see
    // /.well-known/openid-configuration). BETTER_AUTH_URL is the site origin
    // without /api/auth, so normalize before comparing the token's iss claim.
    const authBase = env.BETTER_AUTH_URL?.replace(/\/+$/, "");
    const issuer = authBase ? (authBase.endsWith("/api/auth") ? authBase : `${authBase}/api/auth`) : undefined;
    const audience = env.OAUTH_MCP_AUDIENCE;
    const allowedCompanyId = env.OAUTH_ALLOWED_COMPANY_ID ?? "company-a";
    const jwksUrl = env.OAUTH_JWKS_URL ?? (issuer ? `${issuer}/jwks` : undefined);
    const requiredScope = env.OAUTH_REQUIRED_SCOPE ?? "ledger:mcp:read";
    if (!issuer || !audience || !jwksUrl) {
      return json(503, { error: "oauth-not-configured", message: "OAuth MCP verification is not configured." });
    }

    const authenticate = createMcpOAuthAuthenticator({
      config: {
        issuer,
        audience,
        jwksUrl,
        allowedCompanyId,
        requiredScopes: [requiredScope],
        ...(env.OAUTH_INTROSPECT_URL && env.OAUTH_INTROSPECT_CLIENT_ID && env.OAUTH_INTROSPECT_CLIENT_SECRET
          ? {
              remoteVerify: {
                introspectUrl: env.OAUTH_INTROSPECT_URL,
                clientId: env.OAUTH_INTROSPECT_CLIENT_ID,
                clientSecret: env.OAUTH_INTROSPECT_CLIENT_SECRET,
              },
            }
          : {}),
      },
      memberships: membershipStore(env),
      // Staging diagnostics only: never log the token or its claims.
      onVerifyError: (error) => {
        const e = error as { name?: unknown; message?: unknown; code?: unknown; status?: unknown; body?: { error?: unknown; error_description?: unknown; message?: unknown }; cause?: unknown };
        console.error("mcp-oauth verify failed", JSON.stringify({
          name: e?.name,
          message: e?.message,
          code: e?.code,
          status: e?.status,
          body: e?.body ? { error: e.body.error, error_description: e.body.error_description, message: e.body.message } : undefined,
          cause: e?.cause ? String((e.cause as { message?: unknown })?.message ?? e.cause) : undefined,
          // Public configuration only (never the token or its claims).
          issuer,
          audience,
          jwksUrl,
        }));
      },
    });

    let rpc: JsonRpcRequest;
    try {
      rpc = (await request.json()) as JsonRpcRequest;
    } catch {
      return json(400, { error: "bad-json" });
    }

    try {
      const response = await handleMcp(rpc, {
        tokenForRequest: () => request.headers.get("authorization"),
        // authenticate() checks the OAuth token and fresh DB membership/role for
        // the real user id; the demo world only knows DEMO_CALLER, so map onto it
        // after that check (never before).
        callerForToken: async (token) => demoCallerFor(await authenticate(token)),
        tools: await demoWorld(),
        toolFilter: (name) => (READ_ONLY_TOOLS as readonly string[]).includes(name),
        instructions: DEMO_INSTRUCTIONS,
        newCorrelationId: () => crypto.randomUUID(),
        log: (row) => console.log(JSON.stringify({ companyId: row.companyId, tool: row.tool, correlationId: row.correlationId })),
      });
      if (response && typeof response === "object" && "error" in response) {
        const errCode = (response as { error?: { code?: unknown } }).error?.code;
        if (errCode === -32001) return json(401, { error: "unauthorized", message: "A valid OAuth access token is required." });
      }
      return response ? json(200, response) : new Response(null, { status: 202 });
    } catch (error) {
      // Fail closed. Never leak token or internal details.
      const code = (error as { code?: unknown })?.code;
      if (code === "unauthorized") return json(401, { error: "unauthorized", message: "A valid OAuth access token is required." });
      if (code === "forbidden") return json(403, { error: "forbidden", message: "Access denied." });
      return json(500, { error: "internal-error", message: "Request failed." });
    }
  },
};
