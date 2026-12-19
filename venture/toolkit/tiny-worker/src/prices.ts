// One place for model prices, so the worker, the eval and the report agree.
// Price per million tokens (MTok). Read from
// platform.claude.com/docs/en/about-claude/pricing on 2026-12-14.
// Prices change: reread them and update the date before you quote a cost.

export type ModelPrices = { input: number; output: number };

export const PRICES_READ_ON = "2026-12-14";

export const PRICES_USD_PER_MTOK: Record<string, ModelPrices> = {
  "claude-sonnet-5-5": { input: 2, output: 10 },
  // OpenRouter's free variant: its official models catalog lists prompt and completion
  // at $0 per token (https://openrouter.ai/api/v1/models, checked 14 Dec 2026).
  // Free means $0 per token, not unlimited: the free tier has request limits.
  "z-ai/glm-5.3:free": { input: 0, output: 0 },
  // Another OpenRouter free variant, also $0 per token in the same catalog
  // (https://openrouter.ai/api/v1/models, checked 19 Dec 2026). PRICES_READ_ON is not
  // changed because the other models' prices were not re-read today.
  "nvidia/nemotron-3.5-lightning:free": { input: 0, output: 0 },
};

export function requirePrices(modelId: string): ModelPrices {
  const prices = PRICES_USD_PER_MTOK[modelId];
  if (!prices) {
    throw new Error(
      `No price for model ${modelId}; check the pricing page, add it to PRICES_USD_PER_MTOK and update PRICES_READ_ON.`,
    );
  }
  return prices;
}

// Money in integer micro-dollars (1e-6 USD), so sums can't drift with floating point:
// tokens x dollars-per-MTok is already micro-dollars.
export function costMicroUsd(
  modelId: string,
  usage: { input_tokens: number; output_tokens: number },
): number {
  const prices = requirePrices(modelId);
  return usage.input_tokens * prices.input + usage.output_tokens * prices.output;
}
