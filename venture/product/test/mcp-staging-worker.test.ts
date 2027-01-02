import { describe, expect, it } from "vitest";
import worker from "../deploy/mcp-staging-worker.js";

const envBase = {
  APP_DATABASE_URL: "postgres://unused",
  BETTER_AUTH_URL: "https://auth.example.test",
  OAUTH_MCP_AUDIENCE: "https://mcp.example.test/mcp",
  OAUTH_ALLOWED_COMPANY_ID: "company-a",
  OAUTH_REQUIRED_SCOPE: "ledger:mcp:read",
};

describe("MCP staging worker (fail closed)", () => {
  it("rejects when not in staging mode", async () => {
    const req = new Request("https://mcp.example.test/mcp", { method: "POST", body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }) });
    const res = await worker.fetch(req, { ...envBase, DEMO_MODE: "production" } as any);
    expect(res.status).toBe(403);
    await expect(res.json()).resolves.toMatchObject({ error: "staging-only" });
  });

  it("rejects when OAuth config is missing", async () => {
    const req = new Request("https://mcp.example.test/mcp", { method: "POST", body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }) });
    const res = await worker.fetch(req, { APP_DATABASE_URL: "postgres://unused", DEMO_MODE: "staging" } as any);
    expect(res.status).toBe(503);
    await expect(res.json()).resolves.toMatchObject({ error: "oauth-not-configured" });
  });

  it("rejects non-POST", async () => {
    const req = new Request("https://mcp.example.test/mcp", { method: "GET" });
    const res = await worker.fetch(req, { ...envBase, DEMO_MODE: "staging" } as any);
    expect(res.status).toBe(405);
  });

  it("returns 401 (not 500) for unauthenticated request when APPROVAL_LINK_SECRET is not set", async () => {
    const prev = process.env.APPROVAL_LINK_SECRET;
    delete process.env.APPROVAL_LINK_SECRET;
    try {
      const req = new Request("https://mcp.example.test/mcp", {
        method: "POST",
        body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
      });
      const res = await worker.fetch(req, { ...envBase, DEMO_MODE: "staging" } as any);
      expect(res.status).toBe(401);
      await expect(res.json()).resolves.toMatchObject({ error: "unauthorized" });
    } finally {
      if (prev === undefined) delete process.env.APPROVAL_LINK_SECRET;
      else process.env.APPROVAL_LINK_SECRET = prev;
    }
  });

  it("blocks unauthenticated tools/call (protected tool) with 401", async () => {
    const req = new Request("https://mcp.example.test/mcp", {
      method: "POST",
      body: JSON.stringify({ jsonrpc: "2.0", id: 2, method: "tools/call", params: { name: "get_close_status", arguments: { period: "2026-11" } } }),
    });
    const res = await worker.fetch(req, { ...envBase, DEMO_MODE: "staging" } as any);
    expect(res.status).toBe(401);
    await expect(res.json()).resolves.toMatchObject({ error: "unauthorized" });
  });
});
