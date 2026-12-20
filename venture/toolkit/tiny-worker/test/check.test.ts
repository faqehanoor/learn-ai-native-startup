
import { describe, expect, it } from "vitest";
import { checkCategory, formatUsd, parseWorkerAnswer } from "../golden/check.js";
import { costMicroUsd, requirePrices } from "../src/prices.js";

describe("parseWorkerAnswer", () => {
  it("finds the answer line after prose", () => {
    const answer = parseWorkerAnswer("The flour is an ingredient.\n{\"category\":\"5100\",\"reason\":\"Flour is an ingredient cost.\"}");
    expect(answer).toEqual({ category: "5100", reason: "Flour is an ingredient cost." });
  });

  it("takes the last valid line when an earlier one is broken", () => {
    const answer = parseWorkerAnswer("{\"category\":\n{\"category\":\"6100\",\"reason\":\"It is electricity.\"}");
    expect(answer.category).toBe("6100");
  });

  it("refuses output with no answer line", () => {
    expect(() => parseWorkerAnswer("I would categorize this as utilities.")).toThrow(/No answer line/);
  });
});

describe("checkCategory (the code check)", () => {
  it("fails loudly when the expected answer is empty", () => {
    const check = checkCategory("{\"category\":\"5100\",\"reason\":\"x\"}", "");
    expect(check.pass).toBe(false);
    expect(check.reason).toMatch(/NEEDS HUMAN/);
  });

  it("passes only an exact category", () => {
    expect(checkCategory("{\"category\":\"5100\",\"reason\":\"x\"}", "5100").pass).toBe(true);
    const wrong = checkCategory("{\"category\":\"6200\",\"reason\":\"x\"}", "5100");
    expect(wrong.pass).toBe(false);
    expect(wrong.reason).toMatch(/right one is 5100/);
  });
});

describe("prices", () => {
  it("costs a call in micro-dollars: one million input tokens at $2/MTok is $2", () => {
    expect(costMicroUsd("claude-sonnet-5-5", { input_tokens: 1_000_000, output_tokens: 0 })).toBe(2_000_000);
    expect(formatUsd(2_000_000)).toBe("$2.000000");
  });

  it("refuses an unpriced model instead of guessing", () => {
    expect(() => requirePrices("model-with-no-price")).toThrow(/No price for model/);
  });
});
