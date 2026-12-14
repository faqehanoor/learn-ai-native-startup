// The agent loop: call the model, run any tool it asks for, send the result back,
// and stop on the model's answer, the turn cap or the dollar cap - whichever comes first.
// The caps are our code, so a confused model cannot run forever or spend without end.

import type { Message, ToolSchema } from "./types.js";
import type { Model } from "./model.js";

export const TURN_CAP = 5;
export const DOLLAR_CAP_USD = 0.05;

// Price per million tokens, from platform.claude.com/docs/en/about-claude/pricing
// (checked 14 Dec 2026). We count money in integer micro-dollars (1e-6 USD) so the
// cap can't drift with floating point: tokens x dollars-per-MTok is already micro-dollars.
export const PRICES_USD_PER_MTOK: Record<string, { input: number; output: number }> = {
  "claude-sonnet-5-5": { input: 2, output: 10 },
  // OpenRouter's free variant: its official models catalog lists prompt and completion
  // at $0 per token (https://openrouter.ai/api/v1/models, checked 14 Dec 2026).
  // Free means $0 per token, not unlimited: the free tier has request limits.
  "z-ai/glm-5.3:free": { input: 0, output: 0 },
};

export type TraceCall = {
  call: number;
  inputTokens: number;
  outputTokens: number;
  costMicroUsd: number;
  durationMs: number;
  stopReason: string;
  toolRequested: string | null;
};

export type LoopResult = {
  answer: string;
  // "end_turn" is a real answer, "turn_cap"/"dollar_cap" are our own limits, and any
  // other value (for example "length") is the model's reason for stopping early.
  stopReason: string;
  trace: TraceCall[];
  costMicroUsd: number;
};

export async function runWorker(opts: {
  model: Model;
  modelId: string;
  system: string;
  messages: Message[];
  tools: ToolSchema[];
  runTool: (name: string, input: unknown) => unknown;
  turnCap?: number;
  dollarCapUsd?: number;
}): Promise<LoopResult> {
  const prices = PRICES_USD_PER_MTOK[opts.modelId];
  if (!prices) throw new Error(`No price for model ${opts.modelId}; add it to PRICES_USD_PER_MTOK.`);
  const turnCap = opts.turnCap ?? TURN_CAP;
  const dollarCapMicroUsd = Math.round((opts.dollarCapUsd ?? DOLLAR_CAP_USD) * 1_000_000);

  const messages = [...opts.messages];
  const trace: TraceCall[] = [];
  let costMicroUsd = 0;

  for (let call = 1; call <= turnCap; call++) {
    const started = Date.now();
    const reply = await opts.model({ system: opts.system, messages, tools: opts.tools });
    const cost = reply.usage.input_tokens * prices.input + reply.usage.output_tokens * prices.output;
    costMicroUsd += cost;
    const toolUse = reply.content.find((block) => block.type === "tool_use");
    trace.push({
      call,
      inputTokens: reply.usage.input_tokens,
      outputTokens: reply.usage.output_tokens,
      costMicroUsd: cost,
      durationMs: Date.now() - started,
      stopReason: reply.stop_reason,
      toolRequested: toolUse?.name ?? null,
    });

    // The conversation grows by the model's reply...
    messages.push({ role: "assistant", content: reply.content });

    // ...and, if it asked for tools, by each tool's result, so the next call sees them.
    if (reply.stop_reason === "tool_use") {
      const results = reply.content
        .filter((block) => block.type === "tool_use")
        .map((block) => ({
          type: "tool_result" as const,
          tool_use_id: block.id,
          content: JSON.stringify(opts.runTool(block.name, block.input)),
        }));
      messages.push({ role: "user", content: results });
    } else if (reply.stop_reason === "end_turn") {
      // The model answered: this run is done, and the answer is what the customer sees.
      const answer = reply.content
        .filter((block) => block.type === "text")
        .map((block) => block.text)
        .join("\n");
      return { answer, stopReason: "end_turn", trace, costMicroUsd };
    } else {
      // Truncated, filtered or errored: not an answer. Keep the trace and report the
      // model's own reason, so a partial reply is never shown as a success.
      return { answer: "", stopReason: reply.stop_reason, trace, costMicroUsd };
    }

    // Check the dollar cap before the next call, never after spending more.
    if (costMicroUsd >= dollarCapMicroUsd) {
      return { answer: "", stopReason: "dollar_cap", trace, costMicroUsd };
    }
  }

  return { answer: "", stopReason: "turn_cap", trace, costMicroUsd };
}
