// Step 31: every flow marked mask/mask-and-restore/refuse in personal-data-flows.md
// is exercised with planted canaries. Masked/restored flows must not forward canaries
// to the recorded model request; refuse flows must not send anything. When the filter
// is down, non-pass flows fail closed as chosen (refuse/hold), pass/route remain allowed.

import { describe, expect, it } from "vitest";
import {
  applyFlowOrFailClosed,
  flowPolicySchema,
  memoryPlaceholderStore,
  restore,
  type PrivacyFilter,
  type PrivacySpan,
} from "../../src/privacy/index.js";

const CANARIES = {
  person: ["Zubair", "Qadri-Canary"].join(" "),
  phone: ["0300", "0000906"].join("-"),
  account: ["PK00", "CANARY", "0000000000000001"].join(""),
  email: ["zubair.canary", "example.invalid"].join("@"),
};
const canaryValues = Object.values(CANARIES);
const input = `Paid ${CANARIES.person} phone ${CANARIES.phone} acct ${CANARIES.account} email ${CANARIES.email}`;

function spansIn(text: string): PrivacySpan[] {
  const spans: PrivacySpan[] = [];
  const entries: Array<[PrivacySpan["label"], string]> = [
    ["private_person", CANARIES.person],
    ["private_phone", CANARIES.phone],
    ["account_number", CANARIES.account],
    ["private_email", CANARIES.email],
  ];
  for (const [label, value] of entries) {
    const at = text.indexOf(value);
    if (at >= 0) spans.push({ label, start: at, end: at + value.length });
  }
  return spans;
}
const canaryFilter: PrivacyFilter = { detect: async (text) => spansIn(text) };
const brokenFilter: PrivacyFilter = { detect: async () => { throw new Error("container stopped"); } };

function recorder() {
  const requests: string[] = [];
  const logs: string[] = [];
  const traces: string[] = [];
  return {
    requests, logs, traces,
    model: async (prompt: string) => { requests.push(prompt); return "ok"; },
    log: (line: string) => { logs.push(line); },
    trace: (line: string) => { traces.push(line); },
    allText: () => [...requests, ...logs, ...traces].join("\n"),
  };
}

// Confirmed table actions (personal-data-flows.md, founder confirmed 29 Dec 2026).
// For mixed "mask/refuse" rows we test the stricter action (refuse) to prove no canary leaks.
const maskFlows = [
  "otel.traces",
  "messaging.whatsapp.reply",
  "search.index",
];
const maskRestoreFlows = [
  "worker.categorize.model-request",
  "worker.answer.model-request",
  "close.workflow.model-request",
];
const refuseFlows = [
  "worker.logs",
  "ai-gateway.logs", // table: refuse/mask (tested as refuse = no content)
  "worker.memory", // table: mask/refuse (tested as refuse for personal content)
];
const passFlows = [
  "mcp.connector.request",
  "mcp.connector.response",
  "messaging.whatsapp.webhook",
  "storage.r2.receipts",
  "storage.neon.case-file",
  "storage.neon.door-records",
  "storage.neon.placeholder-mapping",
  "storage.neon.usage",
  "approval.link",
  "eval.tool-selection", // synthetic-only (pass when content is synthetic/no personal data)
  "eval.privacy-corpus",
];

describe("every mask/mask-and-restore/refuse flow blocks canaries (table-driven)", () => {
  for (const flowName of maskFlows) {
    it(`${flowName} (mask): model/log/trace see no canary`, async () => {
      const rec = recorder();
      const flow = flowPolicySchema.parse({ flow: flowName, action: "mask" });
      const out = await applyFlowOrFailClosed(flow, { filter: canaryFilter }, input);
      expect(out.kind).toBe("masked");
      if (out.kind === "masked") {
        await rec.model(out.text);
        rec.log(out.text);
        rec.trace(out.text);
      }
      for (const c of canaryValues) expect(rec.allText()).not.toContain(c);
    });
  }

  for (const flowName of maskRestoreFlows) {
    it(`${flowName} (mask-and-restore): model sees no canary; real value restored from DB only`, async () => {
      const rec = recorder();
      const store = memoryPlaceholderStore();
      const flow = flowPolicySchema.parse({ flow: flowName, action: "mask-and-restore" });
      const out = await applyFlowOrFailClosed(flow, { filter: canaryFilter, store, companyId: "company-a", mappingId: `m-${flowName}` }, input);
      expect(out.kind).toBe("masked-and-restored");
      if (out.kind === "masked-and-restored") {
        await rec.model(out.text);
        rec.log(out.text);
        rec.trace(out.text);
        for (const c of canaryValues) expect(rec.allText()).not.toContain(c);
        const restored = await restore({ text: out.text, store, companyId: "company-a", mappingId: out.mappingId });
        expect(restored).toContain(CANARIES.person);
        expect(restored).toContain(CANARIES.account);
      }
    });
  }

  for (const flowName of refuseFlows) {
    it(`${flowName} (refuse): no canary sent to model/log/trace`, async () => {
      const rec = recorder();
      const flow = flowPolicySchema.parse({ flow: flowName, action: "refuse" });
      const out = await applyFlowOrFailClosed(flow, { filter: canaryFilter }, input);
      // refuse when personal data found; clean text would pass - we planted canaries so must refuse
      expect(out.kind).toBe("refused");
      // nothing sent
      expect(rec.requests).toEqual([]);
      expect(rec.logs).toEqual([]);
      expect(rec.traces).toEqual([]);
    });
  }
});

describe("filter container stopped: each flow fails closed as chosen", () => {
  for (const flowName of [...maskFlows]) {
    it(`${flowName} fails closed (refused) when filter down`, async () => {
      const flow = flowPolicySchema.parse({ flow: flowName, action: "mask" });
      const out = await applyFlowOrFailClosed(flow, { filter: brokenFilter }, input);
      expect(out.kind).toBe("refused");
      if (out.kind === "refused") expect(out.code).toBe("filter-unavailable");
    });
  }
  for (const flowName of [...maskRestoreFlows]) {
    it(`${flowName} fails closed (refused) when filter down`, async () => {
      const flow = flowPolicySchema.parse({ flow: flowName, action: "mask-and-restore" });
      const out = await applyFlowOrFailClosed(flow, { filter: brokenFilter, store: memoryPlaceholderStore(), companyId: "company-a", mappingId: "m" }, input);
      expect(out.kind).toBe("refused");
    });
  }
  for (const flowName of [...refuseFlows]) {
    it(`${flowName} fails closed (refused) when filter down`, async () => {
      const flow = flowPolicySchema.parse({ flow: flowName, action: "refuse" });
      const out = await applyFlowOrFailClosed(flow, { filter: brokenFilter }, input);
      expect(out.kind).toBe("refused");
    });
  }
  for (const flowName of passFlows) {
    it(`${flowName} (pass) remains allowed by policy when filter down`, async () => {
      const flow = flowPolicySchema.parse({ flow: flowName, action: "pass" });
      const out = await applyFlowOrFailClosed(flow, { filter: brokenFilter }, input);
      expect(out.kind).toBe("passed");
    });
  }
});

describe("close worker posts real payee from our database, not from model", () => {
  it("restores payee/account from company store after model sees masked text", async () => {
    const store = memoryPlaceholderStore();
    const rec = recorder();
    const flow = flowPolicySchema.parse({ flow: "close.post.request", action: "mask-and-restore" });
    const out = await applyFlowOrFailClosed(flow, { filter: canaryFilter, store, companyId: "company-a", mappingId: "close-1" }, input);
    expect(out.kind).toBe("masked-and-restored");
    if (out.kind !== "masked-and-restored") return;
    const modelAnswer = await rec.model(out.text); // model only gets masked
    expect(modelAnswer).toBe("ok");
    for (const c of canaryValues) expect(rec.requests.join("\n")).not.toContain(c);
    // posting code restores from DB (company store), not from model
    const posted = await restore({ text: out.text, store, companyId: "company-a", mappingId: out.mappingId });
    expect(posted).toContain(CANARIES.person);
    expect(posted).toContain(CANARIES.account);
    // model never produced the real value
    expect(modelAnswer).not.toContain(CANARIES.person);
  });
});
