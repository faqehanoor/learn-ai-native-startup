#!/usr/bin/env node
/**
 * OPERATOR-ONLY / STAGING-ONLY: prepare/register a fictional OAuth client for
 * Ledger Desk MCP staging using Better Auth's supported admin API.
 *
 * DOES NOT run migrations, does not deploy, does not create users/memberships.
 * DOES NOT print secrets or DB credentials.
 *
 * Usage (local terminal only; do not paste secrets into chat):
 *   $env:STAGING_DATABASE_URL="..."   # staging owner/appropriate role, local shell only
 *   $env:STAGING_EMAIL="<fictional staging user email>"
 *   $env:STAGING_PASSWORD="<fictional staging user password>"
 *   node scripts/oauth-staging-register-client.mjs --environment staging --confirmed-branch <staging-branch> --expected-host <neon-host> --redirect-uri http://127.0.0.1:3000/oauth/callback --dry-run
 *   node scripts/oauth-staging-register-client.mjs --environment staging --confirmed-branch <staging-branch> --expected-host <neon-host> --redirect-uri http://127.0.0.1:3000/oauth/callback --confirm-create --out .secrets/oauth-client.json
 *
 * Creating the client signs in as the existing fictional staging user
 * (STAGING_EMAIL / STAGING_PASSWORD) to obtain the session the server-only
 * Better Auth admin endpoint requires. It still creates no users/memberships.
 *
 * Output:
 * - Default: prints NON-SECRET client metadata only (client_id, redirect_uris, scopes, grant_types). client_secret is REDACTED.
 * - With --out <path>: writes FULL JSON response to the local file (operator-controlled). The file may contain client_secret; do NOT commit it.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { jwt, organization } from "better-auth/plugins";
import { createAccessControl } from "better-auth/plugins/access";
import { defaultStatements, ownerAc } from "better-auth/plugins/organization/access";
import { oauthProvider } from "@better-auth/oauth-provider";
import { betterAuth } from "better-auth";
import { Pool } from "@neondatabase/serverless";
import { PostgresDialect } from "kysely";

export function fail(msg) {
  console.error(`STOP: ${msg}`);
  process.exit(1);
}

export function argValue(argv, name) {
  const i = argv.indexOf(name);
  return i === -1 ? undefined : argv[i + 1];
}

export function hasFlag(argv, name) {
  return argv.includes(name);
}

export function parseArgs(argv) {
  return {
    environment: argValue(argv, "--environment"),
    confirmedBranch: argValue(argv, "--confirmed-branch"),
    expectedHost: argValue(argv, "--expected-host"),
    redirectUri: argValue(argv, "--redirect-uri"),
    outPath: argValue(argv, "--out"),
    dryRun: hasFlag(argv, "--dry-run"),
    confirmCreate: hasFlag(argv, "--confirm-create"),
  };
}

/** Token-based branch check (see generate-oauth-migration.mjs for why). */
export function validateBranchName(confirmedBranch) {
  const tokens = confirmedBranch.trim().toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const forbidden = ["prod", "production", "main", "primary", "master"];
  if (tokens.some((token) => forbidden.includes(token))) {
    return "Refusing: branch confirmation looks like production/main.";
  }
  const allowed = ["staging", "stage", "stg", "dev", "development", "preview", "test", "tests", "testing", "qa", "sandbox"];
  if (!tokens.some((token) => allowed.includes(token))) {
    return "Refusing: --confirmed-branch must clearly indicate a staging/dev/preview/test branch.";
  }
  return null;
}

export function validateArgs({ environment, confirmedBranch, expectedHost, redirectUri, dbUrl }) {
  if (environment !== "staging") return "Missing or invalid --environment staging.";
  if (!confirmedBranch || !confirmedBranch.trim()) return "Missing --confirmed-branch <branch-name>.";
  if (!expectedHost || !expectedHost.trim()) return "Missing --expected-host <database-host>.";
  const branchProblem = validateBranchName(confirmedBranch);
  if (branchProblem) return branchProblem;
  if (!redirectUri) return "Missing --redirect-uri (exact redirect URI to register, e.g. http://127.0.0.1:3000/oauth/callback).";
  let redirect;
  try { redirect = new URL(redirectUri); } catch { return "--redirect-uri is not a valid URL (value not shown)."; }
  if (!["http:", "https:"].includes(redirect.protocol)) return "Refusing: --redirect-uri must use http or https.";
  if (!dbUrl) return "STAGING_DATABASE_URL is not set in process environment.";
  let parsed;
  try { parsed = new URL(dbUrl); } catch { return "STAGING_DATABASE_URL is not a valid URL (value not shown)."; }
  if (parsed.hostname !== expectedHost) return "Expected host mismatch. Connection host did not match --expected-host (values not shown).";
  if (!parsed.hostname.includes("neon")) return "Refusing: expected host does not look like a Neon host.";
  return null;
}

export function plannedClientRegistration({ redirectUri, baseURL, audience, confirmedBranch }) {
  return {
    environment: "staging",
    confirmedBranch: confirmedBranch.trim(),
    expectedHostMatched: true,
    baseURL,
    audience,
    redirect_uri: redirectUri,
    client_name: "Ledger Desk Staging MCP Operator (fictional)",
    application_type: "native",
    grant_types: ["authorization_code", "refresh_token"],
    response_types: ["code"],
    scope: "openid profile offline_access ledger:mcp:read",
    resources: [audience],
    require_pkce: true,
    pkce_method: "S256",
    token_endpoint_auth_method: "none",
    note: "Fictional staging-only client. Do not use production data. Do not commit secrets.",
  };
}

export function validatePlannedRegistration(plan) {
  if (plan?.require_pkce !== true) return "Refusing: require_pkce must be true (PKCE S256).";
  if (plan?.pkce_method !== "S256") return "Refusing: pkce_method must be S256.";
  if (plan?.token_endpoint_auth_method !== "none") return "Refusing: token_endpoint_auth_method must be 'none' for public PKCE client.";
  if (!Array.isArray(plan?.grant_types) || !plan.grant_types.includes("authorization_code") || plan.grant_types.includes("implicit")) {
    return "Refusing: grant_types must include authorization_code and must not include implicit.";
  }
  if (!Array.isArray(plan?.response_types) || !plan.response_types.includes("code")) return "Refusing: response_types must include code.";
  if (typeof plan?.scope !== "string" || !plan.scope.includes("ledger:mcp:read")) return "Refusing: scope must include ledger:mcp:read.";
  if (!Array.isArray(plan?.resources) || plan.resources.length === 0 || !plan.resources.includes(plan.audience)) {
    return "Refusing: resources must include the MCP audience (resource).";
  }
  return null;
}

export function redactClientSecret(result) {
  const redacted = { ...(result && typeof result === "object" ? result : {}) };
  if ("client_secret" in redacted) redacted.client_secret = "[REDACTED]";
  if ("clientSecret" in redacted) redacted.clientSecret = "[REDACTED]";
  return redacted;
}

async function main(argv = process.argv.slice(2)) {
  const args = parseArgs(argv);
  const { environment, confirmedBranch, expectedHost, redirectUri, outPath, dryRun, confirmCreate } = args;
  const dbUrl = process.env.STAGING_DATABASE_URL;
  const err = validateArgs({ environment, confirmedBranch, expectedHost, redirectUri, dbUrl });
  if (err) fail(err);

  const baseURL = process.env.BETTER_AUTH_URL || "https://ledger-desk-staging.learn-mcp-step-14.workers.dev";
  const audience = process.env.OAUTH_MCP_AUDIENCE || "https://ledger-desk-mcp-staging.learn-mcp-step-14.workers.dev/mcp";
  const planned = plannedClientRegistration({ redirectUri, baseURL, audience, confirmedBranch });
  const planErr = validatePlannedRegistration(planned);
  if (planErr) fail(planErr);

  if (dryRun || !confirmCreate) {
    console.log(JSON.stringify({ status: "DRY_RUN", create: false, planned }, null, 2));
    return;
  }

  if (outPath) {
    const resolved = path.resolve(outPath);
    if (!resolved.includes(`${path.sep}.secrets${path.sep}`) && path.basename(resolved) !== ".oauth-client.json") {
      console.error("WARNING: --out is outside a .secrets/ path; ensure the file is not committed.");
    }
  }

  const pool = new Pool({ connectionString: dbUrl });
  const kyselyPool = pool;
  const ac = createAccessControl(defaultStatements);
  const auth = betterAuth({
    database: { dialect: new PostgresDialect({ pool: kyselyPool }), type: "postgres" },
    secret: process.env.BETTER_AUTH_SECRET || (() => fail("BETTER_AUTH_SECRET is not set in process environment."))(),
    baseURL,
    emailAndPassword: { enabled: true },
    plugins: [
      organization({ ac, roles: { owner: ownerAc, reviewer: ac.newRole({ ac: ["read"] }), viewer: ac.newRole({ ac: ["read"] }) }, creatorRole: "owner" }),
      jwt(),
      oauthProvider({
        loginPage: "/oauth/login",
        consentPage: "/oauth/consent",
        scopes: ["openid", "profile", "offline_access", "ledger:mcp:read"],
        allowDynamicClientRegistration: false,
        allowUnauthenticatedClientRegistration: false,
        accessTokenExpiresIn: 600,
        refreshTokenExpiresIn: 3600,
        codeExpiresIn: 300,
        grantTypes: ["authorization_code", "refresh_token"],
      }),
    ],
  });

  try {
    // The server-only admin endpoint requires an authenticated session. Sign in
    // as the existing fictional staging user through the same in-process handler.
    const email = process.env.STAGING_EMAIL;
    const password = process.env.STAGING_PASSWORD;
    if (!email || !password) fail("STAGING_EMAIL and STAGING_PASSWORD must be set (fictional staging user; no user is created by this script).");
    const base = `${baseURL.replace(/\/$/, "")}/api/auth`;
    const signInRes = await auth.handler(new Request(`${base}/sign-in/email`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, password }),
    }));
    if (!signInRes.ok) fail(`Staging user sign-in failed with HTTP ${signInRes.status}. Check STAGING_EMAIL / STAGING_PASSWORD.`);
    const setCookies = typeof signInRes.headers.getSetCookie === "function" ? signInRes.headers.getSetCookie() : [];
    const cookie = setCookies.map((c) => c.split(";")[0]).join("; ");
    if (!cookie) fail("Staging user sign-in returned no session cookie.");

    // Server-only admin API (Better Auth oauth-provider). Requires server context and the session.
    const result = await auth.api.adminCreateOAuthClient({
      headers: new Headers({ cookie }),
      body: {
        redirect_uris: [redirectUri],
        client_name: planned.client_name,
        application_type: "native",
        grant_types: ["authorization_code", "refresh_token"],
        response_types: ["code"],
        scope: planned.scope,
        resources: planned.resources,
        token_endpoint_auth_method: "none",
        require_pkce: true,
        // public client: no secret expected when token_endpoint_auth_method is none
      },
    });

    if (outPath) {
      const resolved = path.resolve(outPath);
      fs.mkdirSync(path.dirname(resolved), { recursive: true });
      fs.writeFileSync(resolved, JSON.stringify(result, null, 2) + "\n", { mode: 0o600 });
      console.error(`WROTE_NONCOMMITTED_OUTPUT:${resolved}`);
    }

    console.log(JSON.stringify({ status: "CREATED", nonSecret: redactClientSecret(result), outPath: outPath ? path.resolve(outPath) : null }, null, 2));
  } finally {
    await pool.end().catch(() => {});
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  main().catch((e) => fail(e?.message || String(e)));
}