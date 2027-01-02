import { describe, expect, it } from "vitest";
import type { JWTPayload } from "jose";
import { createMcpOAuthAuthenticator } from "../src/mcp/oauth-auth.js";
import { memoryMemberships } from "../src/tenant/memberships.js";
import { handleMcp } from "../src/mcp/server.js";
import { READ_ONLY_TOOLS } from "../src/mcp/demo-connector.js";
import { createDemoWorld } from "../src/mcp/demo-world.js";

process.env.APPROVAL_LINK_SECRET ??= "test-secret-at-least-32-characters-long";

const config = {
  issuer: "https://auth.example.test",
  audience: "https://mcp.example.test/mcp",
  jwksUrl: "https://auth.example.test/api/auth/jwks",
  allowedCompanyId: "company-a",
  requiredScopes: ["ledger:mcp:read"],
};

function makeAuth(payload: JWTPayload | Error, role: "owner" | "reviewer" | "viewer" | null = "viewer", companyId = "company-a") {
  const memberships = memoryMemberships(role ? [{ userId: "user-a", companyId, role }] : []);
  return createMcpOAuthAuthenticator({
    config,
    memberships,
    verifyBearerToken: async () => {
      if (payload instanceof Error) throw payload;
      return payload;
    },
  });
}

const validPayload: JWTPayload = { sub: "user-a", scope: "openid ledger:mcp:read" };

describe("MCP OAuth access token validation", () => {
  it("rejects missing token", async () => {
    const auth = makeAuth(validPayload);
    await expect(auth(null)).rejects.toMatchObject({ code: "unauthorized" });
  });

  it("rejects invalid token", async () => {
    const auth = makeAuth(new Error("bad signature"));
    await expect(auth("Bearer bad")).rejects.toMatchObject({ code: "unauthorized" });
  });

  it("rejects expired token", async () => {
    const auth = makeAuth(new Error("jwt expired"));
    await expect(auth("Bearer expired")).rejects.toMatchObject({ code: "unauthorized" });
  });

  it("rejects revoked token", async () => {
    const auth = makeAuth(new Error("token revoked"));
    await expect(auth("Bearer revoked")).rejects.toMatchObject({ code: "unauthorized" });
  });

  it("rejects wrong audience/issuer (verifier error)", async () => {
    const auth = makeAuth(new Error("unexpected aud"));
    await expect(auth("Bearer wrong-aud")).rejects.toMatchObject({ code: "unauthorized" });
  });

  it("rejects missing scope", async () => {
    const auth = makeAuth({ sub: "user-a", scope: "openid profile" });
    await expect(auth("Bearer noscope")).rejects.toMatchObject({ code: "forbidden" });
  });

  it("rejects wrong company claim", async () => {
    const auth = makeAuth({ sub: "user-a", scope: "openid ledger:mcp:read", companyId: "company-b" });
    await expect(auth("Bearer wrongco")).rejects.toMatchObject({ code: "forbidden" });
  });

  it("rejects insufficient role / missing membership", async () => {
    const auth = makeAuth(validPayload, null);
    await expect(auth("Bearer nouser")).rejects.toMatchObject({ code: "forbidden" });
  });

  it("rejects non-viewer role for staging MCP", async () => {
    const auth = makeAuth(validPayload, "owner");
    await expect(auth("Bearer owner")).rejects.toMatchObject({ code: "forbidden" });
  });

  it("accepts valid fictional staging viewer", async () => {
    const auth = makeAuth(validPayload, "viewer");
    await expect(auth("Bearer ok")).resolves.toEqual({ userId: "user-a", companyId: "company-a", role: "viewer" });
  });
});

describe("OAuth-protected MCP staging behavior", () => {
  it("allows read-only tool and rejects write tool", async () => {
    const world = await createDemoWorld(() => new Date("2026-12-19T10:00:00Z"));
    const caller = { userId: "demo-connector", companyId: "company-a", role: "viewer" as const };
    const deps = {
      tokenForRequest: () => "Bearer ok",
      callerForToken: async () => caller,
      tools: world,
      toolFilter: (name: string) => (READ_ONLY_TOOLS as readonly string[]).includes(name),
      instructions: "demo",
      newCorrelationId: () => "corr-oauth",
    };

    const list = await handleMcp({ jsonrpc: "2.0", id: 1, method: "tools/list" }, deps);
    const names = ((list?.result as any).tools as Array<{ name: string }>).map((t) => t.name);
    expect(names).toEqual(READ_ONLY_TOOLS);
    expect(names).not.toContain("approve_close");

    const write = await handleMcp({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "approve_close", arguments: { intentId: "x" } } }, deps);
    expect((write?.result as any).isError).toBe(true);
    expect((write?.result as any).content[0].text).toContain("unknown-tool");
  });
});
