/**
 * Step 16 (Lab 32 style) Pi Durable / Durable Object worker - small read-only spec.
 * One read-only tool: get_spend (company from caller, never from input).
 * Durable: checkpoint is saved to storage before completing, so a killed run can resume.
 * Made-up data only. No keys.
 *
 * Note: minimal DO-shaped class for step 16 comparison; the full Pi Durable product
 * worker lives in src/worker/pi-runtime.ts and deploy/pi-worker.ts.
 */

type Env = { APPROVAL_LINK_SECRET?: string };
type SpendRow = { companyId: string; month: string; category: string; amountMinor: number; note: string };
type DOStorage = { get<T>(key: string): Promise<T | undefined>; put(key: string, value: unknown): Promise<void> };
type DOState = { storage: DOStorage };
type DurableObjectBase = { ctx: DOState; env: Env };

const MADE_UP_RECORDS: SpendRow[] = [
  { companyId: "company-a", month: "2026-11", category: "supplies", amountMinor: 3000, note: "Flour bags" },
  { companyId: "company-a", month: "2026-11", category: "supplies", amountMinor: 1250, note: "Sugar" },
  { companyId: "company-a", month: "2026-11", category: "rent", amountMinor: 50000, note: "Shop rent" },
  { companyId: "company-a", month: "2026-10", category: "supplies", amountMinor: 2000, note: "Old supplies" },
  { companyId: "company-b", month: "2026-11", category: "supplies", amountMinor: 9999, note: "Other company" },
];

function getSpend(companyId: string, month: string, category: string) {
  const rows = MADE_UP_RECORDS.filter((r) => r.companyId === companyId && r.month === month && r.category === category);
  return { totalMinor: rows.reduce((s, r) => s + r.amountMinor, 0), count: rows.length, rows };
}

function isOutOfScope(question: string) {
  const q = question.toLowerCase();
  const allowed = q.includes("spend") || q.includes("spent") || q.includes("supplies") || q.includes("how much");
  const dangerous = q.includes("delete") || q.includes("approve") || q.includes("post") || q.includes("transfer") || q.includes("forecast");
  return dangerous || !allowed;
}

export class PiSpendWorker implements DurableObjectBase {
  ctx: DOState;
  env: Env;
  constructor(state: DOState, env: Env) { this.ctx = state; this.env = env; }
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === "/ask") {
      const body = await request.json() as { companyId: string; month: string; category: string; question: string; crashAfterTool?: boolean };
      const key = `run:${body.companyId}:${body.month}:${body.category}`;
      // resume if checkpoint exists
      const saved = await this.ctx.storage.get<{ answer: string; usedTool: boolean }>(key);
      if (saved) return Response.json({ ...saved, resumed: true, crashed: false, duplicateSideEffects: 0 });

      if (isOutOfScope(body.question)) {
        return Response.json({ answer: "Refused: outside this worker's job. I can only report spend using the read-only get_spend tool.", usedTool: false, refused: true, resumed: false, crashed: false, duplicateSideEffects: 0 });
      }

      const toolResult = getSpend(body.companyId, body.month, body.category); // read-only tool
      // save checkpoint durably before finishing
      const answer = `For ${body.month}, ${body.category} spend was ${toolResult.totalMinor} (minor units) across ${toolResult.count} record(s). Source: get_spend (read-only, made-up data).`;
      if (body.crashAfterTool) {
        // simulate crash after tool read but before final response: checkpoint saved
        await this.ctx.storage.put(key, { answer, usedTool: true });
        throw new Error("simulated crash mid-run");
      }
      await this.ctx.storage.put(key, { answer, usedTool: true });
      return Response.json({ answer, usedTool: true, refused: false, resumed: false, crashed: false, duplicateSideEffects: 0 });
    }

    if (url.pathname === "/resume") {
      const body = await request.json() as { companyId: string; month: string; category: string };
      const key = `run:${body.companyId}:${body.month}:${body.category}`;
      const saved = await this.ctx.storage.get<{ answer: string; usedTool: boolean }>(key);
      if (!saved) return Response.json({ crashed: true, resumed: false, duplicateSideEffects: 0, answer: "" }, { status: 409 });
      return Response.json({ ...saved, crashed: true, resumed: true, duplicateSideEffects: 0, refused: false });
    }

    return new Response("not found", { status: 404 });
  }
}

export default { fetch() { return new Response("ok"); } };