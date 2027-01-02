// A tiny Durable Object for MCP App screen drafts (step 22/38). It stores one
// draft JSON value per object; the auth Worker binds it as SCREEN_DRAFTS so the
// class and its migration stay published even though the /oauth pages do not use it.
import { DurableObject } from "cloudflare:workers";

export class ScreenDraftDO extends DurableObject {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/draft") {
      const draft = await this.ctx.storage.get("draft");
      return Response.json({ draft: draft ?? null });
    }
    if (request.method === "PUT" && url.pathname === "/draft") {
      const body = (await request.json()) as { draft?: unknown };
      await this.ctx.storage.put("draft", body.draft);
      return Response.json({ ok: true });
    }
    return new Response("not found", { status: 404 });
  }
}
