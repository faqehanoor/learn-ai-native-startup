import { describe, expect, it } from "vitest";
import {
  escapeHtml,
  renderOAuthConsentPage,
  renderOAuthLoginPage,
  safeCallbackUrl,
} from "../src/auth/oauth-pages.js";
import { DEMO_CALLER, demoCallerFor } from "../src/mcp/demo-connector.js";
import { createDemoWorld } from "../src/mcp/demo-world.js";
import { handleMcp } from "../src/mcp/server.js";
import { createMcpOAuthAuthenticator } from "../src/mcp/oauth-auth.js";
import { memoryMemberships } from "../src/tenant/memberships.js";

describe("staging OAuth pages", () => {
  it("escapes HTML metacharacters", () => {
    expect(escapeHtml(`<script>alert("x")</script>&'`)).toBe("&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt;&amp;&#39;");
  });

  it("escapes a hostile callbackURL and only accepts a local path", () => {
    expect(safeCallbackUrl("https://evil.example/")).toBe("/api/auth/oauth2/authorize");
    expect(safeCallbackUrl("//evil.example/")).toBe("/api/auth/oauth2/authorize");
    expect(safeCallbackUrl("/\\evil.example/")).toBe("/api/auth/oauth2/authorize");
    expect(safeCallbackUrl("/oauth/consent?x=1")).toBe("/oauth/consent?x=1");

    const html = renderOAuthLoginPage(`/x" autofocus onfocus="alert(1)`);
    expect(html).not.toContain(`onfocus="alert(1)"`);
    expect(html).toContain("&quot; autofocus onfocus=&quot;alert(1)");
  });

  it("escapes client id, scope and consent code on the consent page", () => {
    const html = renderOAuthConsentPage({
      oauthQuery: `"><script>alert(1)</script>`,
      clientId: `<img src=x onerror=alert(1)>`,
      scope: `ledger:mcp:read&<b>`,
    });
    expect(html).not.toContain("<script>");
    expect(html).not.toContain("<img");
    expect(html).not.toContain("<b>");
    expect(html).toContain("&lt;img src=x onerror=alert(1)&gt;");
    expect(html).toContain("ledger:mcp:read&amp;&lt;b&gt;");
  });
});

describe("OAuth caller mapped onto the read-only demo world", () => {
  it("maps an authenticated viewer onto the fixed demo caller, but never another company", () => {
    expect(demoCallerFor({ userId: "staging-user-1", companyId: "company-a", role: "viewer" })).toEqual(DEMO_CALLER);
    expect(() => demoCallerFor({ userId: "staging-user-1", companyId: "company-b", role: "viewer" })).toThrow(/not allowed/);
  });

  it("lets a real (non-demo) authenticated user id read the demo tools", async () => {
    process.env.APPROVAL_LINK_SECRET ??= "test-secret-at-least-32-characters-long";
    const world = await createDemoWorld(() => new Date("2026-12-19T10:00:00Z"), { includeApprovals: false });
    const authenticate = createMcpOAuthAuthenticator({
      config: {
        issuer: "https://auth.example.test",
        audience: "https://mcp.example.test/mcp",
        jwksUrl: "https://auth.example.test/api/auth/jwks",
        allowedCompanyId: "company-a",
        requiredScopes: ["ledger:mcp:read"],
      },
      memberships: memoryMemberships([{ userId: "staging-user-1", companyId: "company-a", role: "viewer" }]),
      verifyBearerToken: async () => ({ sub: "staging-user-1", scope: "openid ledger:mcp:read" }),
    });
    const deps = {
      tokenForRequest: () => "Bearer ok",
      callerForToken: async (token: string | null) => demoCallerFor(await authenticate(token)),
      tools: world,
      instructions: "demo",
      newCorrelationId: () => "corr-oauth-real-user",
    };

    const questions = await handleMcp({ jsonrpc: "2.0", id: 1, method: "tools/call", params: { name: "list_open_questions", arguments: {} } }, deps);
    expect((questions?.result as { isError: boolean }).isError).toBe(false);

    const status = await handleMcp({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "get_close_status", arguments: { period: "2026-11" } } }, deps);
    expect((status?.result as { isError: boolean }).isError).toBe(false);

    const accounts = await handleMcp({ jsonrpc: "2.0", id: 3, method: "resources/read", params: { uri: "ledger://company/chart-of-accounts" } }, deps);
    expect(JSON.stringify(accounts?.result)).toContain("5100");
  });
});
