// Step 32 joins step 31's canary idea: a document indexed under a masking flow
// never stores the planted personal values, only placeholders.
import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import type { Caller } from "../../src/core/context.js";
import { flowPolicySchema, type PrivacyFilter } from "../../src/privacy/types.js";
import { testEmbedder } from "../../src/search/embedder.js";
import { ingestDocument } from "../../src/search/ingest.js";
import { memorySearchStore } from "../../src/search/store.js";

const CANARY_PERSON = "Zubair Qadri-Canary";
const CANARY_PHONE = "0300-0000906";
const owner: Caller = { userId: "owner-a", companyId: "company-a", role: "owner" };

const canaryFilter: PrivacyFilter = {
  async detect(text) {
    const spans = [];
    const person = text.indexOf(CANARY_PERSON);
    if (person >= 0) spans.push({ label: "private_person" as const, start: person, end: person + CANARY_PERSON.length });
    const phone = text.indexOf(CANARY_PHONE);
    if (phone >= 0) spans.push({ label: "private_phone" as const, start: phone, end: phone + CANARY_PHONE.length });
    return spans;
  },
};

describe("the search index's canary", () => {
  it("stores placeholders, never the planted values", async () => {
    const store = memorySearchStore();
    const lines = ["# Note", `Paid ${CANARY_PERSON} on ${CANARY_PHONE}.`];
    const result = await ingestDocument(
      owner,
      { id: "doc-canary", title: "Canary note", lines, sha256: createHash("sha256").update(lines.join("\n")).digest("hex") },
      {
        store,
        embedder: testEmbedder(),
        privacy: { policy: flowPolicySchema.parse({ flow: "search.index", action: "mask" }), filter: canaryFilter },
        now: () => new Date("2026-12-20T10:00:00Z"),
      },
    );
    expect(result.created).toBe(true);
    expect(result.privacy).toBe("masked");
    const [query] = await testEmbedder().embed(["paid"]);
    const passages = await store.byMeaning(owner.companyId, query!, 10);
    const all = JSON.stringify(passages.map((row) => row.item.text));
    expect(all).not.toContain(CANARY_PERSON);
    expect(all).not.toContain(CANARY_PHONE);
    expect(all).toContain("[PRIVATE_PERSON]");
    expect(all).toContain("[PRIVATE_PHONE]");
  });
});
