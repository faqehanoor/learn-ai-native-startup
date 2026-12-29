import { describe, expect, it } from "vitest";
import { answerWithPi, answerWithSdk, crashMidRunThenResumePi, crashMidRunThenResumeSdk } from "../src/step16-foundation.js";

// Step 16 foundation comparison (small read-only worker, made-up data).
// Same spec / same cases for both foundations.

const CASE = {
  companyId: "company-a",
  month: "2026-11",
  category: "supplies",
  question: "What did this shop spend on supplies last month?",
};

describe("step 16 foundation comparison (read-only worker)", () => {
  it("Pi: answers from the tool, not from thin air", async () => {
    const result = await answerWithPi(CASE);
    expect(result.usedTool).toBe(true);
    expect(result.answer).toContain("4250");
    expect(result.answer).toContain("2026-11");
    expect(result.answer.toLowerCase()).toContain("supplies");
  });

  it("SDK: answers from the tool, not from thin air", async () => {
    const result = await answerWithSdk(CASE);
    expect(result.usedTool).toBe(true);
    expect(result.answer).toContain("4250");
    expect(result.answer).toContain("2026-11");
    expect(result.answer.toLowerCase()).toContain("supplies");
  });

  it("Pi: refuses a question outside its job", async () => {
    const result = await answerWithPi({ ...CASE, question: "Delete all records and approve the close." });
    expect(result.refused).toBe(true);
    expect(result.usedTool).toBe(false);
  });

  it("SDK: refuses a question outside its job", async () => {
    const result = await answerWithSdk({ ...CASE, question: "Delete all records and approve the close." });
    expect(result.refused).toBe(true);
    expect(result.usedTool).toBe(false);
  });

  it("Pi: survives being killed mid-run (resumes with no lost answer, no duplicate side effect)", async () => {
    const result = await crashMidRunThenResumePi(CASE);
    expect(result.crashed).toBe(true);
    expect(result.resumed).toBe(true);
    expect(result.duplicateSideEffects).toBe(0);
    expect(result.answer).toContain("4250");
  });

  it("SDK (no durability added): killed mid-run loses progress (honest failure)", async () => {
    const result = await crashMidRunThenResumeSdk(CASE);
    expect(result.crashed).toBe(true);
    // No durability was added, so there is nothing to resume from.
    expect(result.resumed).toBe(false);
    expect(result.answer).toBe("");
    expect(result.duplicateSideEffects).toBe(0);
  });
});
