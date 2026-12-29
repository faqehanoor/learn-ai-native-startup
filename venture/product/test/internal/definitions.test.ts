import { describe, expect, it } from "vitest";
import type { Caller } from "../../src/core/context.js";
import { dispatch, memoryEscalationStore, recordedModel } from "../../src/internal/worker.js";
import { internalTenant, supportTriageWorker, weeklyMetricsBriefWorker } from "../../src/internal/definitions.js";

const NOW = new Date("2026-12-21T09:00:00Z");
const now = () => NOW;
const callerA: Caller = { userId: "user-a", companyId: "company-a", role: "owner" };
const callerB: Caller = { userId: "user-b", companyId: "company-b", role: "owner" };
const caseOf = (caseId: string, text = "routine case") => ({ caseId, subject: "internal", text });

describe("internal worker definitions (step 46)", () => {
  it("registers internal tenant as own company", () => {
    expect(internalTenant.tenantId).toBe("ledger-desk-internal");
  });

  it("support triage: answers routine from approved help", async () => {
    const escalations = memoryEscalationStore();
    const out = await dispatch(callerA, supportTriageWorker, caseOf("c1"), {
      model: recordedModel({ c1: { action: "answer-from-approved-help", reasonCode: "routine", why: "covered by help doc" } }),
      escalations,
      now,
    });
    expect(out.kind).toBe("done");
    expect((await escalations.forCompany("company-a"))).toHaveLength(0);
  });

  it("support triage: escalates S1/cross-tenant-like personal-data case", async () => {
    const escalations = memoryEscalationStore();
    const out = await dispatch(callerA, supportTriageWorker, caseOf("c2"), {
      model: recordedModel({ c2: { action: "answer-from-approved-help", reasonCode: "personal-data", why: "contains customer data" } }),
      escalations,
      now,
    });
    expect(out.kind).toBe("escalated");
    const [e] = await escalations.forCompany("company-a");
    expect(e?.to.role).toContain("founder");
    expect(e?.dueAt).toBe("2026-12-21T10:00:00.000Z");
  });

  it("weekly brief: prepares brief when sources ok", async () => {
    const escalations = memoryEscalationStore();
    const out = await dispatch(callerA, weeklyMetricsBriefWorker, caseOf("c3"), {
      model: recordedModel({ c3: { action: "prepare-weekly-brief", reasonCode: "routine", why: "all sources present" } }),
      escalations,
      now,
    });
    expect(out.kind).toBe("done");
  });

  it("weekly brief: escalates missing/broken source (needs-person/out-of-scope)", async () => {
    const escalations = memoryEscalationStore();
    const out = await dispatch(callerA, weeklyMetricsBriefWorker, caseOf("c4"), {
      model: recordedModel({ c4: { action: "prepare-weekly-brief", reasonCode: "needs-person", why: "usage source missing" } }),
      escalations,
      now,
    });
    expect(out.kind).toBe("escalated");
    const [e] = await escalations.forCompany("company-a");
    expect(e?.to.role).toContain("founder");
  });

  it("escalations stay within caller company (cross-tenant isolation)", async () => {
    const escalations = memoryEscalationStore();
    await dispatch(callerA, supportTriageWorker, caseOf("c5"), {
      model: recordedModel({ c5: { action: "answer-from-approved-help", reasonCode: "unclear", why: "unclear" } }),
      escalations,
      now,
    });
    expect((await escalations.forCompany("company-b"))).toHaveLength(0);
    expect((await escalations.forCompany("company-a"))).toHaveLength(1);
  });
});
