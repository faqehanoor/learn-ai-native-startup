import { defineInternalWorker } from "./worker.js";

// Step 46: internal tenant (our own company) + two worker definitions.
// DRAFT contracts - founder must confirm in venture/product/docs/internal-workers.md.

export const internalTenant = {
  tenantId: "ledger-desk-internal",
  name: "Ledger Desk (internal)",
} as const;

export const supportTriageWorker = defineInternalWorker({
  id: "support-triage",
  name: "Support triage worker",
  job: "Answer routine support questions from approved help content and first-sort bugs by triage rules; escalate anything outside rules.",
  mayDoAlone: ["answer-from-approved-help", "label-triage"],
  mustEscalate: ["over-limit", "personal-data", "legal", "unclear", "needs-person", "out-of-scope"],
  escalation: {
    steps: [
      { role: "founder (on-call)", channel: "approval-link", respondWithinMinutes: 60 },
      { role: "founder backup", channel: "email", respondWithinMinutes: 240 },
    ],
  },
});

export const weeklyMetricsBriefWorker = defineInternalWorker({
  id: "weekly-metrics-brief",
  name: "Weekly metrics brief worker",
  job: "Prepare and deliver the weekly metrics brief from approved aggregate sources on schedule; escalate missing/broken sources or decisions.",
  mayDoAlone: ["prepare-weekly-brief", "send-weekly-brief"],
  mustEscalate: ["out-of-scope", "personal-data", "unclear", "needs-person"],
  escalation: {
    steps: [
      { role: "founder (ops owner)", channel: "approval-link", respondWithinMinutes: 120 },
      { role: "founder backup", channel: "email", respondWithinMinutes: 480 },
    ],
  },
});

export const internalWorkers = [supportTriageWorker, weeklyMetricsBriefWorker] as const;
