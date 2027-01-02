import { describe, expect, it } from "vitest";
import fs from "node:fs";
import path from "node:path";

const scriptPath = path.resolve("scripts/oauth-staging-register-client.mjs");

// Loaded at collection time: the script imports better-auth, which is slow on a
// cold worker and would otherwise count against a per-test timeout.
// @ts-expect-error - local .mjs script has no declaration file
const mod = await import("../scripts/oauth-staging-register-client.mjs");

const baseArgs = {
  environment: "staging",
  confirmedBranch: "staging-oauth",
  expectedHost: "ep-example.neon.tech",
  redirectUri: "http://127.0.0.1:3000/oauth/callback",
  dbUrl: "postgresql://user:pass@ep-example.neon.tech/neondb",
};

describe("staging OAuth client registration script (no DB, no network)", () => {
  it("is an operator script that never runs migrations or deploys", () => {
    const source = fs.readFileSync(scriptPath, "utf8");
    expect(source).toContain("adminCreateOAuthClient");
    expect(source).not.toContain(".runMigrations(");
    expect(source).not.toContain("compileMigrations()");
    expect(source).toContain("redactClientSecret(result)");
    expect(source).not.toMatch(/console\.log\([^)]*client_secret/);
  });

  it("refuses production-looking branch names even when they also say branch/preview/test", () => {
    expect(mod.validateArgs({ ...baseArgs, confirmedBranch: "production-branch" })).toContain("production/main");
    expect(mod.validateArgs({ ...baseArgs, confirmedBranch: "prod-preview" })).toContain("production/main");
    expect(mod.validateArgs({ ...baseArgs, confirmedBranch: "main" })).toContain("production/main");
    expect(mod.validateArgs({ ...baseArgs, confirmedBranch: "latest" })).toContain("staging/dev/preview/test");
    expect(mod.validateArgs({ ...baseArgs, confirmedBranch: "feature-x" })).toContain("staging/dev/preview/test");
    expect(mod.validateArgs(baseArgs)).toBeNull();
  });

  it("validates environment, redirect URI, host match, Neon host and DB URL", () => {
    expect(mod.validateArgs({ ...baseArgs, environment: "production" })).toContain("environment staging");
    expect(mod.validateArgs({ ...baseArgs, redirectUri: undefined })).toContain("--redirect-uri");
    expect(mod.validateArgs({ ...baseArgs, redirectUri: "javascript:alert(1)" })).toContain("http or https");
    expect(mod.validateArgs({ ...baseArgs, expectedHost: "other.neon.tech" })).toContain("host mismatch");
    expect(mod.validateArgs({ ...baseArgs, expectedHost: "db.example.com", dbUrl: "postgresql://user:pass@db.example.com/neondb" })).toContain("Neon host");
    expect(mod.validateArgs({ ...baseArgs, dbUrl: undefined })).toContain("STAGING_DATABASE_URL");
  });

  it("plans a public PKCE S256 client and rejects weaker variants", () => {
    const planned = mod.plannedClientRegistration({
      redirectUri: baseArgs.redirectUri,
      baseURL: "https://auth.example.test",
      audience: "https://mcp.example.test/mcp",
      confirmedBranch: "staging-oauth",
    });
    expect(mod.validatePlannedRegistration(planned)).toBeNull();
    expect(planned.grant_types).not.toContain("implicit");
    expect(planned.scope).toContain("ledger:mcp:read");
    expect(planned.resources).toEqual(["https://mcp.example.test/mcp"]);

    expect(mod.validatePlannedRegistration({ ...planned, require_pkce: false })).toContain("PKCE");
    expect(mod.validatePlannedRegistration({ ...planned, pkce_method: "plain" })).toContain("S256");
    expect(mod.validatePlannedRegistration({ ...planned, token_endpoint_auth_method: "client_secret_basic" })).toContain("public PKCE");
    expect(mod.validatePlannedRegistration({ ...planned, grant_types: ["authorization_code", "implicit"] })).toContain("implicit");
    expect(mod.validatePlannedRegistration({ ...planned, scope: "openid profile" })).toContain("ledger:mcp:read");
    expect(mod.validatePlannedRegistration({ ...planned, resources: [] })).toContain("resources");
    expect(mod.validatePlannedRegistration({ ...planned, resources: ["https://other.example.test/mcp"] })).toContain("resources");
  });

  it("redacts client secrets in both field naming styles without mutating the input", () => {
    const snake = { client_id: "abc", client_secret: "s3cret", name: "x" };
    const camel = { clientId: "abc", clientSecret: "s3cret" };
    expect(mod.redactClientSecret(snake)).toEqual({ client_id: "abc", client_secret: "[REDACTED]", name: "x" });
    expect(mod.redactClientSecret(camel)).toEqual({ clientId: "abc", clientSecret: "[REDACTED]" });
    expect(snake.client_secret).toBe("s3cret");
  });
});
