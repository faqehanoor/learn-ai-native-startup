// Stage 3 (reduced): the MonthlyClose Workflow only. No Queue, DLQ, Cron, R2,
// AI Gateway, secrets or Neon. The fake ledger is made up, in code.
// Caps live here AND in wrangler.jsonc's limits.steps, so no instance can run away.

import { WorkflowEntrypoint } from "cloudflare:workers";

export { ConversationDO, CoordinatorDO } from "./stage2-worker.js";
import stage2 from "./stage2-worker.js";

interface WorkflowInstance {
  id: string;
  status(): Promise<{ status: string; output?: unknown; error?: unknown; steps?: Array<{ name: string; status: string; attempts?: number }> }>;
  sendEvent(event: { type: string; payload?: unknown }): Promise<void>;
  terminate(): Promise<void>;
}
interface WorkflowBinding {
  create(options: { id?: string; params?: unknown }): Promise<WorkflowInstance>;
  get(id: string): Promise<WorkflowInstance>;
}
interface Stage3Env {
  MONTHLY_CLOSE: WorkflowBinding;
}

type CloseParams = { companyId: string; period: string };

const MAX_STEPS = 12; // the code cap; wrangler.jsonc sets the platform cap too
const APPROVAL_TIMEOUT = "60 seconds"; // short on purpose: no instance waits for days

export class MonthlyClose extends WorkflowEntrypoint {
  async run(event: { payload?: CloseParams }, step: any): Promise<unknown> {
    const { companyId, period } = event.payload ?? ({} as CloseParams);
    if (!companyId || !period) throw new Error("companyId and period are required");

    let used = 0;
    const cap = async (name: string, run: () => Promise<unknown>, config?: unknown) => {
      used += 1;
      if (used > MAX_STEPS) throw new Error(`step cap reached (${MAX_STEPS})`);
      return config ? step.do(name, config, run) : step.do(name, run);
    };

    // A fake ledger, in code: a made-up company, no external call.
    const ledger = { accounts: [{ code: "5100", name: "Ingredients" }], posted: 0 };
    const reconciled = await cap("reconcile accounts", async () => ({ accounts: ledger.accounts.length }));

    // One failing step, retried: it always throws here, so the retries run and are recorded.
    let flakyFailed = false;
    try {
      await cap(
        "post matches (flaky, retried)",
        async () => {
          throw new Error("fake ledger hiccup");
        },
        { retries: { limit: 2, delay: "1 second", backoff: "constant" } },
      );
    } catch {
      flakyFailed = true;
    }

    await cap("post matches", async () => {
      ledger.posted += 2;
      return { posted: ledger.posted };
    });
    await cap("collect exceptions", async () => ({ question: "is this flour payment a duplicate?" }));

    used += 1;
    if (used > MAX_STEPS) throw new Error(`step cap reached (${MAX_STEPS})`);
    try {
      await step.waitForEvent("wait for the owner's approval", { type: "approval", timeout: APPROVAL_TIMEOUT });
    } catch {
      // The timeout ends the instance with a clear output; nothing waits for days.
      return { companyId, period, timedOut: true, reconciled, flakyFailed };
    }

    await cap("deliver reports", async () => ({ delivered: true }));
    return { companyId, period, approved: true, reconciled, flakyFailed };
  }
}

async function handleClose(url: URL, request: Request, env: Stage3Env): Promise<Response> {
  const id = (url.searchParams.get("id") ?? "").replaceAll(":", "-"); // the logical id is accepted too
  const binding = env.MONTHLY_CLOSE;

  if (url.pathname === "/close/start" && request.method === "POST") {
    const body = (await request.json()) as { companyId?: string; period?: string };
    const companyId = String(body.companyId ?? "");
    const period = String(body.period ?? "");
    if (!/^[a-z0-9-]{1,40}$/.test(companyId) || !/^\d{4}-\d{2}$/.test(period)) {
      return Response.json({ error: "companyId (a-z0-9-) and period (YYYY-MM) are required" }, { status: 400 });
    }
    // The academy's stable process id is company:<id>:close:<period>. The Workflow
    // platform refuses ':' in an instance id (instance.invalid_id, seen live), so the
    // platform id substitutes '-': the same identity, one documented substitution.
    const processId = `company:${companyId}:close:${period}`;
    const platformId = processId.replaceAll(":", "-");
    try {
      const instance = await binding.create({ id: platformId, params: { companyId, period, processId } });
      return Response.json({ id: instance.id, processId, created: true });
    } catch (error) {
      if (String((error as Error).message).includes("instance.already_exists")) {
        const existing = await binding.get(platformId);
        return Response.json({ id: existing.id, processId, created: false, note: "already started: no second instance" });
      }
      throw error;
    }
  }

  if (url.pathname === "/close/status" && request.method === "GET") {
    const instance = await binding.get(id);
    const status = await instance.status();
    return Response.json({
      id: instance.id,
      status: status.status,
      output: status.output ?? null,
      error: status.error ?? null,
      steps: (status.steps ?? []).map((s) => ({ name: s.name, status: s.status, attempts: s.attempts ?? null })),
    });
  }

  if (url.pathname === "/close/approve" && request.method === "POST") {
    const instance = await binding.get(id);
    await instance.sendEvent({ type: "approval", payload: { approved: true } });
    return Response.json({ sent: "approval", id });
  }

  if (url.pathname === "/close/terminate" && request.method === "POST") {
    const instance = await binding.get(id);
    await instance.terminate();
    return Response.json({ terminated: id });
  }

  return new Response("not found", { status: 404 });
}

export default {
  async fetch(request: Request, env: Stage3Env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/close/")) return handleClose(url, request, env);
    return (stage2 as { fetch(request: Request, env: unknown): Promise<Response> }).fetch(request, env);
  },
};
