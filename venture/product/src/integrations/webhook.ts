// Step 45: customer-buildable integration - signed webhook for "month ready to sign".
// Versioned, company-scoped, signed (HMAC-SHA256). No secrets in code/logs.

import { createHmac, timingSafeEqual } from "node:crypto";
import type { CloseEvent } from "../events/events.js";

export const WEBHOOK_VERSION = "v1" as const;

export type WebhookConfig = {
  companyId: string;
  url: string;
  secret: string;
  enabled: boolean;
};

export type MonthReadyWebhookPayload = {
  version: typeof WEBHOOK_VERSION;
  companyId: string;
  event: {
    id: string;
    type: CloseEvent["type"];
    period: string;
    summary: string;
    at: string;
  };
};

export function buildMonthReadyWebhook(event: CloseEvent): MonthReadyWebhookPayload {
  return {
    version: WEBHOOK_VERSION,
    companyId: event.companyId,
    event: {
      id: event.id,
      type: event.type,
      period: event.period,
      summary: event.summary,
      at: event.at,
    },
  };
}

export function signWebhookPayload(body: string, secret: string): string {
  const digest = createHmac("sha256", secret).update(body).digest("hex");
  return `v1=${digest}`;
}

export function verifyWebhookSignature(body: string, signature: string, secret: string): boolean {
  const expected = signWebhookPayload(body, secret);
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export type FetchLike = (url: string, init: { method: "POST"; headers: Record<string, string>; body: string }) => Promise<{ status: number }>;

export async function deliverWebhook(input: {
  event: CloseEvent;
  config: WebhookConfig;
  fetcher: FetchLike;
}): Promise<{ delivered: boolean; status?: number }> {
  if (!input.config.enabled) return { delivered: false };
  if (input.config.companyId !== input.event.companyId) {
    throw new Error("Webhook config companyId does not match event companyId (cross-company delivery refused)");
  }
  // Only the "ready to approve" moment is this integration's contract.
  if (input.event.type !== "close.ready_to_approve") {
    return { delivered: false };
  }
  const body = JSON.stringify(buildMonthReadyWebhook(input.event));
  const signature = signWebhookPayload(body, input.config.secret);
  const res = await input.fetcher(input.config.url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-ledgerdesk-event": input.event.type,
      "x-ledgerdesk-signature": signature,
      "x-ledgerdesk-version": WEBHOOK_VERSION,
    },
    body,
  });
  return { delivered: res.status >= 200 && res.status < 300, status: res.status };
}
