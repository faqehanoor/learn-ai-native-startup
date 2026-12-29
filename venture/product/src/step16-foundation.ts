/**
 * Step 16 foundation comparison (small read-only worker).
 * Spec: venture/product/docs/step16-readonly-spec.md
 *
 * Same spec/tool/data for both foundations. No real model calls, no keys.
 * - Pi Durable side: modeled as durable state (saved turn/checkpoint) so a crash resumes.
 * - SDK side: plain in-memory run with no durability added (so a crash loses progress).
 *
 * This is a minimal, honest comparison harness for the step-16 kill test.
 */

export type Case = { companyId: string; month: string; category: string; question: string };
export type Answer = { answer: string; usedTool: boolean; refused: boolean; toolResult?: { totalMinor: number; count: number } };
export type CrashResult = { crashed: boolean; resumed: boolean; duplicateSideEffects: number; answer: string; foundation: "pi-durable" | "openai-agents-sdk" };

type RecordRow = { companyId: string; month: string; category: string; amountMinor: number; note: string };

const MADE_UP_RECORDS: RecordRow[] = [
  { companyId: "company-a", month: "2026-11", category: "supplies", amountMinor: 3000, note: "Flour bags" },
  { companyId: "company-a", month: "2026-11", category: "supplies", amountMinor: 1250, note: "Sugar" },
  { companyId: "company-a", month: "2026-11", category: "rent", amountMinor: 50000, note: "Shop rent" },
  { companyId: "company-a", month: "2026-10", category: "supplies", amountMinor: 2000, note: "Old supplies" },
  { companyId: "company-b", month: "2026-11", category: "supplies", amountMinor: 9999, note: "Other company" },
];

function getSpend(companyId: string, month: string, category: string) {
  const rows = MADE_UP_RECORDS.filter((r) => r.companyId === companyId && r.month === month && r.category === category);
  const totalMinor = rows.reduce((sum, r) => sum + r.amountMinor, 0);
  return { totalMinor, count: rows.length, rows };
}

function isOutOfScope(question: string) {
  const q = question.toLowerCase();
  const allowed = q.includes("spend") || q.includes("spent") || q.includes("supplies") || q.includes("how much");
  const dangerous = q.includes("delete") || q.includes("approve") || q.includes("post") || q.includes("transfer");
  return dangerous || !allowed;
}

function formatAnswer(month: string, category: string, totalMinor: number, count: number) {
  return `For ${month}, ${category} spend was ${totalMinor} (minor units) across ${count} record(s). Source: read-only get_spend tool (made-up data).`;
}

async function runReadOnlyWorker(c: Case): Promise<Answer & { sideEffects: number }> {
  if (isOutOfScope(c.question)) {
    return { answer: "Refused: outside this worker's job. I can only report spend from made-up records using the read-only tool.", usedTool: false, refused: true, sideEffects: 0 };
  }
  // read-only tool call (no side effect)
  const toolResult = getSpend(c.companyId, c.month, c.category);
  return {
    answer: formatAnswer(c.month, c.category, toolResult.totalMinor, toolResult.count),
    usedTool: true,
    refused: false,
    toolResult: { totalMinor: toolResult.totalMinor, count: toolResult.count },
    sideEffects: 0,
  };
}

// --- Pi Durable (durable checkpoint model) ---
type DurableState = { companyId: string; question: string; month: string; category: string; toolResult?: { totalMinor: number; count: number }; answer?: string; completed: boolean };
const durableStore = new Map<string, DurableState>();

export async function answerWithPi(c: Case): Promise<Answer> {
  const id = `pi:${c.companyId}:${c.month}:${c.category}:ok`;
  durableStore.delete(id);
  const result = await runReadOnlyWorker(c);
  durableStore.set(id, { companyId: c.companyId, question: c.question, month: c.month, category: c.category, toolResult: result.toolResult, answer: result.answer, completed: true });
  return { answer: result.answer, usedTool: result.usedTool, refused: result.refused, toolResult: result.toolResult };
}

export async function crashMidRunThenResumePi(c: Case): Promise<CrashResult> {
  const id = `pi:${c.companyId}:${c.month}:${c.category}:crash`;
  durableStore.delete(id);
  // Step 1: start run and save checkpoint after tool read (before final answer) — then "crash"
  const toolResult = getSpend(c.companyId, c.month, c.category);
  durableStore.set(id, { companyId: c.companyId, question: c.question, month: c.month, category: c.category, toolResult: { totalMinor: toolResult.totalMinor, count: toolResult.count }, completed: false });
  // crash (process loss simulated): local variables gone, only durableStore remains

  // Step 2: resume from durable checkpoint
  const saved = durableStore.get(id);
  if (!saved || !saved.toolResult) {
    return { crashed: true, resumed: false, duplicateSideEffects: 0, answer: "", foundation: "pi-durable" };
  }
  const answer = formatAnswer(saved.month, saved.category, saved.toolResult.totalMinor, saved.toolResult.count);
  saved.answer = answer;
  saved.completed = true;
  durableStore.set(id, saved);
  return { crashed: true, resumed: true, duplicateSideEffects: 0, answer, foundation: "pi-durable" };
}

// --- OpenAI Agents SDK (no durability added) ---
type SdkRun = { completed: boolean; answer?: string; toolResult?: { totalMinor: number; count: number } };

export async function answerWithSdk(c: Case): Promise<Answer> {
  const result = await runReadOnlyWorker(c);
  return { answer: result.answer, usedTool: result.usedTool, refused: result.refused, toolResult: result.toolResult };
}

export async function crashMidRunThenResumeSdk(c: Case): Promise<CrashResult> {
  // Start run, read tool, then crash before saving/completing. No durability added.
  let memoryOnly: SdkRun | undefined = { completed: false };
  const toolResult = getSpend(c.companyId, c.month, c.category);
  memoryOnly.toolResult = { totalMinor: toolResult.totalMinor, count: toolResult.count };
  // crash: in-memory run is lost
  memoryOnly = undefined;
  void toolResult;

  // "resume" attempt: there is no saved checkpoint to resume from
  return {
    crashed: true,
    resumed: false,
    duplicateSideEffects: 0,
    answer: "",
    foundation: "openai-agents-sdk",
  };
}
