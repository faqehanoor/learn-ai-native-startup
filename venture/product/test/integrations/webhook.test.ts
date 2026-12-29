import { describe, expect, it } from "vitest";
import { signWebhookPayload, verifyWebhookSignature, buildMonthReadyWebhook, deliverWebhook } from "../../src/integrations/webhook.js";
import type { CloseEvent } from "../../src/events/events.js";

const event: CloseEvent = {
  id: "evt_1",
  companyId: "company-a",
  type: "close.ready_to_approve",
  period: "2026-12",
  summary: "The close is ready for review.",
  at: "2026-12-29T10:00:00.000Z",
};

describe("month-ready webhook integration (step 45)", () => {
  it("builds a versioned, company-scoped payload", () => {
    const payload = buildMonthReadyWebhook(event);
    expect(payload.version).toBe("v1");
    expect(payload.companyId).toBe("company-a");
    expect(payload.event.type).toBe("close.ready_to_approve");
    expect(payload.event.period).toBe("2026-12");
  });

  it("signs and verifies payload (HMAC-SHA256)", () => {
    const body = JSON.stringify(buildMonthReadyWebhook(event));
    const sig = signWebhookPayload(body, "secret-test-key");
    expect(sig.startsWith("v1=")).toBe(true);
    expect(verifyWebhookSignature(body, sig, "secret-test-key")).toBe(true);
    expect(verifyWebhookSignature(body, sig, "wrong-key")).toBe(false);
    expect(verifyWebhookSignature(body + "x", sig, "secret-test-key")).toBe(false);
  });

  it("delivers only to the configured company endpoint and includes signature", async () => {
    const calls: Array<{ url: string; headers: Record<string, string>; body: string }> = [];
    const fetcher = async (url: string, init: { headers: Record<string, string>; body: string }) => {
      calls.push({ url, headers: init.headers, body: init.body });
      return { status: 200 };
    };
    const result = await deliverWebhook({
      event,
      config: { companyId: "company-a", url: "https://example.invalid/webhook", secret: "s1", enabled: true },
      fetcher,
    });
    expect(result.delivered).toBe(true);
    expect(calls).toHaveLength(1);
    expect(calls[0].url).toBe("https://example.invalid/webhook");
    expect(calls[0].headers["x-ledgerdesk-signature"]).toMatch(/^v1=/);
    expect(calls[0].headers["x-ledgerdesk-event"]).toBe("close.ready_to_approve");
    const parsed = JSON.parse(calls[0].body);
    expect(parsed.companyId).toBe("company-a");
  });

  it("refuses cross-company delivery config", async () => {
    const fetcher = async () => ({ status: 200 });
    await expect(
      deliverWebhook({
        event,
        config: { companyId: "company-b", url: "https://example.invalid/webhook", secret: "s1", enabled: true },
        fetcher,
      }),
    ).rejects.toThrow(/company/i);
  });
});
