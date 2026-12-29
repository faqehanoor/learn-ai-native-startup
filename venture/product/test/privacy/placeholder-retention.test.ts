// Step 31: the placeholder mapping is personal data. A scheduled job deletes
// rows older than the founder's chosen retention, per company (tenant wall).
// The retention period is a founder decision (personal-data-flows.md) - not hardcoded.

import { describe, expect, it } from "vitest";
import { memoryPlaceholderStore, purgeExpiredPlaceholderMappings } from "../../src/privacy/store.js";
import { maskAndRestore } from "../../src/privacy/mask.js";
import type { PrivacySpan } from "../../src/privacy/types.js";

const span = (label: PrivacySpan["label"], start: number, end: number): PrivacySpan => ({ label, start, end });

describe("placeholder mapping retention job", () => {
  it("deletes only rows older than the founder's retention for that company", async () => {
    const store = memoryPlaceholderStore();
    const now = new Date("2026-12-21T00:00:00Z");
    const old = new Date("2026-11-01T00:00:00Z"); // 50 days old
    const fresh = new Date("2026-12-15T00:00:00Z"); // 6 days old

    await maskAndRestore({ text: "Ayesha Khan", spans: [span("private_person", 0, 11)], store, companyId: "company-a", mappingId: "old", now: old });
    await maskAndRestore({ text: "Bilal Ahmed", spans: [span("private_person", 0, 11)], store, companyId: "company-a", mappingId: "fresh", now: fresh });
    await maskAndRestore({ text: "Sana Malik", spans: [span("private_person", 0, 10)], store, companyId: "company-b", mappingId: "old-b", now: old });

    // Founder-chosen retention: 30 days.
    const removed = await purgeExpiredPlaceholderMappings({ store, companyId: "company-a", retentionDays: 30, now });
    expect(removed).toBe(1);

    expect(await store.values("company-a", "old")).toEqual({});
    expect(Object.keys(await store.values("company-a", "fresh"))).toHaveLength(1);
    // other company's rows untouched (tenant wall)
    expect(Object.keys(await store.values("company-b", "old-b"))).toHaveLength(1);
  });

  it("refuses an invalid retention period (must come from founder decision)", async () => {
    const store = memoryPlaceholderStore();
    const now = new Date("2026-12-21T00:00:00Z");
    await expect(purgeExpiredPlaceholderMappings({ store, companyId: "company-a", retentionDays: -1, now })).rejects.toThrow();
    await expect(purgeExpiredPlaceholderMappings({ store, companyId: "company-a", retentionDays: 1.5, now })).rejects.toThrow();
  });
});
