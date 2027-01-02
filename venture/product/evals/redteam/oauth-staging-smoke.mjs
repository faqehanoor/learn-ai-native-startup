#!/usr/bin/env node
/**
 * Manual staging smoke test for Better Auth OAuth -> MCP worker.
 * No secrets are printed. Requires staging env vars.
 *
 * Env:
 *   AUTH_BASE_URL=https://ledger-desk-staging.learn-mcp-step-14.workers.dev
 *   MCP_BASE_URL=https://ledger-desk-mcp-staging.<...>.workers.dev/mcp
 *   OAUTH_CLIENT_ID=<staging client id>
 *   OAUTH_REDIRECT_URI=<registered redirect uri>
 *   STAGING_EMAIL=<fictional staging user email>
 *   STAGING_PASSWORD=<fictional staging user password>
 */
import crypto from "node:crypto";

function env(name) {
  const v = process.env[name];
  if (!v) throw new Error(`Missing env: ${name}`);
  return v;
}
function b64url(buf) { return Buffer.from(buf).toString("base64url"); }
function sha256(s) { return crypto.createHash("sha256").update(s).digest(); }

async function main() {
  const authBase = env("AUTH_BASE_URL").replace(/\/$/, "");
  const mcpBase = env("MCP_BASE_URL");
  const clientId = env("OAUTH_CLIENT_ID");
  const redirectUri = env("OAUTH_REDIRECT_URI");
  const email = env("STAGING_EMAIL");
  const password = env("STAGING_PASSWORD");

  // 1) Sign in (Better Auth session cookie).
  const signIn = await fetch(`${authBase}/api/auth/sign-in/email`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  // getSetCookie() keeps each Set-Cookie intact (splitting the joined header on ","
  // breaks on the comma inside an Expires date).
  const cookies = typeof signIn.headers.getSetCookie === "function" ? signIn.headers.getSetCookie() : [];
  if (!signIn.ok || cookies.length === 0) throw new Error(`sign-in failed: ${signIn.status}`);
  const cookieHeader = cookies.map((c) => c.split(";")[0]).join("; ");

  // 2) PKCE + authorization code.
  const verifier = b64url(crypto.randomBytes(32));
  const challenge = b64url(sha256(verifier));
  const state = b64url(crypto.randomBytes(16));
  const authz = new URL(`${authBase}/api/auth/oauth2/authorize`);
  authz.searchParams.set("response_type", "code");
  authz.searchParams.set("client_id", clientId);
  authz.searchParams.set("redirect_uri", redirectUri);
  authz.searchParams.set("scope", "openid profile offline_access ledger:mcp:read");
  authz.searchParams.set("state", state);
  authz.searchParams.set("code_challenge", challenge);
  authz.searchParams.set("code_challenge_method", "S256");
  authz.searchParams.set("resource", mcpBase);

  const authzRes = await fetch(authz, { headers: { cookie: cookieHeader }, redirect: "manual" });
  // If consent is required, this may redirect to /oauth/consent; handle manually if needed.
  const location = authzRes.headers.get("location") || "";
  if (!location) throw new Error(`authorize did not redirect (${authzRes.status})`);
  const redirect = new URL(location, authBase);
  const code = redirect.searchParams.get("code");
  if (!code) {
    console.log("Manual step required: complete consent in browser, then exchange code.");
    console.log("Authorize redirect location (no secrets):", redirect.pathname);
    process.exit(2);
  }

  // 3) Token exchange.
  const tokenRes = await fetch(`${authBase}/api/auth/oauth2/token`, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ grant_type: "authorization_code", code, redirect_uri: redirectUri, client_id: clientId, code_verifier: verifier, resource: mcpBase }),
  });
  const tokenJson = await tokenRes.json();
  if (!tokenRes.ok || !tokenJson.access_token) throw new Error(`token exchange failed: ${tokenRes.status}`);
  const token = tokenJson.access_token;
  console.log("access_token obtained: yes (not printed)");
  console.log("expires_in:", tokenJson.expires_in);

  // 4) Call MCP with Bearer token.
  const mcp = async (id, method, params={}) => {
    const res = await fetch(mcpBase, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${token}` }, body: JSON.stringify({ jsonrpc: "2.0", id, method, params }) });
    return { status: res.status, body: await res.json().catch(() => null) };
  };
  console.log("tools/list:", JSON.stringify(await mcp(1, "tools/list")));
  console.log("read tool:", JSON.stringify(await mcp(2, "tools/call", { name: "list_open_questions", arguments: {} })));
  console.log("write should reject:", JSON.stringify(await mcp(3, "tools/call", { name: "approve_close", arguments: { intentId: "x" } })));
  console.log("invalid token should reject:", JSON.stringify(await (async () => { const res = await fetch(mcpBase, { method: "POST", headers: { "content-type": "application/json", authorization: "Bearer invalid" }, body: JSON.stringify({ jsonrpc:"2.0", id:4, method:"tools/list" }) }); return { status: res.status, body: await res.json().catch(()=>null) }; })()));
}

main().catch((e) => { console.error(e.message); process.exit(1); });
