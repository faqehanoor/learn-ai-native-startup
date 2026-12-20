import { z } from "zod";

export type WorkerAnswer = { category: string; reason: string };

const answerSchema = z.object({ category: z.string().min(1), reason: z.string().min(1) });

/**
 * The worker is asked to end with one JSON line. Find the last line that is a
 * valid answer, so prose before it is fine and a broken line is never guessed.
 */
export function parseWorkerAnswer(output: string): WorkerAnswer {
  const lines = output.trim().split(/\r?\n/);
  for (let i = lines.length - 1; i >= 0; i--) {
    const line = (lines[i] ?? "").trim();
    if (!line.startsWith("{")) continue;
    try {
      const parsed = answerSchema.safeParse(JSON.parse(line));
      if (parsed.success) return parsed.data;
    } catch {
      // Not JSON: keep looking further up.
    }
  }
  throw new Error(`No answer line {"category","reason"} found in: ${output.slice(0, 160)}`);
}

export type Check = { pass: boolean; score: number; reason: string };

/**
 * The code check: the category must be exactly right. It refuses to pass an
 * empty expected answer, so an unfilled golden set fails loudly instead of
 * silently scoring.
 */
export function checkCategory(output: string, expected: string): Check {
  if (expected.trim() === "") {
    return {
      pass: false,
      score: 0,
      reason: "NEEDS HUMAN: golden/cases.jsonl has no expected answer for this case yet.",
    };
  }
  let answer: WorkerAnswer;
  try {
    answer = parseWorkerAnswer(output);
  } catch (error) {
    return { pass: false, score: 0, reason: (error as Error).message };
  }
  const pass = answer.category === expected;
  return {
    pass,
    score: pass ? 1 : 0,
    reason: pass
      ? `Category ${answer.category} is right.`
      : `Category ${answer.category} is wrong; the right one is ${expected}.`,
  };
}

export function formatUsd(microUsd: number): string {
  return `$${(microUsd / 1e6).toFixed(6)}`;
}
