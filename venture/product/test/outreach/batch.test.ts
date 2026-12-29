import { describe, expect, it } from "vitest";
import { draftOutreachBatch, parseTrackerCsv } from "../../src/outreach/batch.js";

describe("outreach batch drafting (no sending)", () => {
  it("drafts first messages for new rows and respects max-2 follow-ups by cadence", () => {
    const rows = [
      { id: "OWNER-001", segment: "s", status: "new", date: "", experiment: "exp-02" },
      { id: "OWNER-002", segment: "s", status: "contacted-1", date: "2026-12-20", experiment: "exp-02" }, // 3 days -> due
      { id: "OWNER-003", segment: "s", status: "contacted-1", date: "2026-12-22", experiment: "exp-02" }, // 1 day -> not due
      { id: "OWNER-004", segment: "s", status: "contacted-2", date: "2026-12-18", experiment: "exp-03" }, // 5 days -> final follow-up
      { id: "OWNER-005", segment: "s", status: "replied", date: "2026-12-20", experiment: "exp-02" },
      { id: "OWNER-006", segment: "s", status: "stopped", date: "2026-12-20", experiment: "exp-02" },
    ];
    const batch = draftOutreachBatch(rows, "2026-12-23");
    expect(batch.sendsNothing).toBe(true);
    expect(batch.requiresApproval).toBe(true);
    expect(batch.messages).toEqual([
      { id: "OWNER-001", experiment: "exp-02", action: "first-message", template: "A", reason: "new contact, no message sent yet" },
      { id: "OWNER-002", experiment: "exp-02", action: "follow-up-1", template: "A", reason: "contacted-1 3 days ago (>=3)" },
      { id: "OWNER-004", experiment: "exp-03", action: "follow-up-2", template: "B", reason: "contacted-2 5 days ago (>=4, final follow-up)" },
    ]);
    expect(batch.skipped.find((s) => s.id === "OWNER-003")?.reason).toContain("<3");
    expect(batch.skipped.find((s) => s.id === "OWNER-005")).toBeTruthy();
    expect(batch.skipped.find((s) => s.id === "OWNER-006")).toBeTruthy();
  });

  it("parses the Git-safe tracker CSV (IDs/segments/status only)", () => {
    const csv = "id,segment,status,date,experiment,notes\nOWNER-001,seg,new,,exp-02,\n";
    const rows = parseTrackerCsv(csv);
    expect(rows[0]).toMatchObject({ id: "OWNER-001", segment: "seg", status: "new", experiment: "exp-02" });
  });
});
