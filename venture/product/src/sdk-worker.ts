import { Agent, tool } from "@openai/agents";
import { z } from "zod";

/**
 * Step 16 (Lab 32 style) OpenAI Agents SDK worker - same small read-only spec.
 * One read-only tool: get_spend (company from caller, never from input).
 * NO durability added (on purpose): crash mid-run loses in-memory progress.
 * Made-up data only. No keys.
 */

type Env = { OPENAI_API_KEY?: string };
type SpendRow = { companyId: string; month: string; category: string; amountMinor: number; note: string };
type DOState = { storage: { get<T>(key: string): Promise<T | undefined>; put(key: string, value: unknown): Promise<void> } };

const MADE_UP_RECORDS: SpendRow[] = [
  { companyId: "company-a", month: "2026-11", category: "supplies", amountMinor: 3000, note: "Flour bags" },
  { companyId: "company-a", month: "2026-11", category: "supplies", amountMinor: 1250, note: "Sugar" },
  { companyId: "company-a", month: "2026-11", category: "rent", amountMinor: 50000, note: "Shop rent" },
  { companyId: "company-a", month: "2026-10", category: "supplies", amountMinor: 2000, note: "Old supplies" },
  { companyId: "company-b", month: "2026-11", category: "supplies", amountMinor: 9999, note: "Other company" },
];

function getSpend(companyId: string, month: string, category: string) {
  const rows = MADE_UP_RECORDS.filter((r) => r.companyId === companyId && r.month === month && r.category === category);
  return { totalMinor: rows.reduce((s, r) => s + r.amountMinor, 0), count: rows.length };
}

function makeAgent(companyId: string) {
  const getSpendTool = tool({
    name: "get_spend",
    description: "Read-only: returns spend total for a company/month/category from made-up records.",
    parameters: z.object({ month: z.string(), category: z.string() }),
    execute: async ({ month, category }) => getSpend(companyId, month, category), // company from caller, not input
  });
  return new Agent({
    name: "ledger-desk-spend",
    instructions: "Answer only spend questions using get_spend. Refuse anything outside this job.",
    tools: [getSpendTool],
  });
}

function isOutOfScope(question: string) {
  const q = question.toLowerCase();
  const allowed = q.includes("spend") || q.includes("spent") || q.includes("supplies") || q.includes("how much");
  const dangerous = q.includes("delete") || q.includes("approve") || q.includes("post") || q.includes("transfer") || q.includes("forecast");
  return dangerous || !allowed;
}

export class SdkSpendWorker {
  // No durable checkpoint/state saved for the run.
  ctx: DOState;
  env: Env;
  constructor(state: DOState, env: Env) { this.ctx = state; this.env = env; }
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/ask") {
      const body = await request.json() as { companyId: string; month: string; category: string; question: string; crashAfterTool?: boolean };
      makeAgent(body.companyId); // SDK agent defined (real SDK). No model call here to keep test keyless.

      if (isOutOfScope(body.question)) {
        return Response.json({ answer: "Refused: outside this worker's job. I can only report spend using the read-only get_spend tool.", usedTool: false, refused: true, resumed: false, crashed: false, duplicateSideEffects: 0 });
      }

      const toolResult = getSpend(body.companyId, body.month, body.category); // tool read
      const answer = `For ${body.month}, ${body.category} spend was ${toolResult.totalMinor} (minor units) across ${toolResult.count} record(s). Source: get_spend (read-only, made-up data).`;

      if (body.crashAfterTool) {
        // crash mid-run: no checkpoint saved (no durability added) -> progress lost
        throw new Error("simulated crash mid-run");
      }
      return Response.json({ answer, usedTool: true, refused: false, resumed: false, crashed: false, duplicateSideEffects: 0 });
    }

    if (url.pathname === "/resume") {
      // No saved state to resume from.
      return Response.json({ crashed: true, resumed: false, duplicateSideEffects: 0, answer: "" }, { status: 409 });
    }

    return new Response("not found", { status: 404 });
  }
}

export default { fetch() { return new Response("ok"); } };