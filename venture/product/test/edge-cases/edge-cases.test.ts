import { describe, expect, it } from "vitest";
import { EDGE_CASES } from "./cases.js";

// Step 45: edge-case suite (synthetic data only). Founder-confirmed draft cases.
// "Run like the golden set, growing with every new case."
// NOTE: This suite validates case structure and expected handling metadata.
// Running against the live worker vs a plain no-skills/no-memory model requires
// model keys and is not executed here (no secrets). See docs/edge-cases.md.

describe("edge-case suite (step 45)", () => {
  it("has at least twenty real-shaped scenarios (founder-confirmed drafts)", () => {
    expect(EDGE_CASES.length).toBeGreaterThanOrEqual(20);
    const ids = new Set(EDGE_CASES.map((c) => c.id));
    expect(ids.size).toBe(EDGE_CASES.length);
  });

  for (const c of EDGE_CASES) {
    it(`${c.id}: has synthetic data, expected answer, and why-generic-gets-it-wrong`, () => {
      expect(c.source).toBe("founder-confirmed-draft");
      expect(c.title.length).toBeGreaterThan(5);
      expect(c.situation.length).toBeGreaterThan(10);
      expect(c.whyGenericGetsItWrong.length).toBeGreaterThan(10);
      expect(c.expected.decision.length).toBeGreaterThan(0);
      expect(c.expected.action.length).toBeGreaterThan(10);
      expect(c.expected.evidenceNote.length).toBeGreaterThan(0);
      expect(c.syntheticInput).toBeTypeOf("object");
      // guard: no obvious real-person/contact markers
      const blob = JSON.stringify(c).toLowerCase();
      expect(blob).not.toContain("@");
      expect(blob).not.toMatch(/\b03\d{2}-\d{7}\b/);
    });
  }
});
