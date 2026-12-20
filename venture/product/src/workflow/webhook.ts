import { createHmac, timingSafeEqual } from "node:crypto";

/** The bank signs the body; anyone else's signature is refused. */
export function verifyWebhookSignature(secret: string, body: string, signature: string): boolean {
  const expected = createHmac("sha256", secret).update(body).digest("hex");
  const given = Buffer.from(signature);
  const want = Buffer.from(expected);
  return given.length === want.length && timingSafeEqual(given, want);
}

export type WebEvent = { id: string; companyId: string; period: string; type?: string };

/**
 * The signed web-event endpoint. Signature first, then accept once (by event id),
 * then start the company's own process. Never a company from anywhere but the event
 * it was signed for, and the process id carries that company.
 */
export async function handleWebEvent(
  request: { headers: Record<string, string>; body: string },
  deps: { secret: string; acceptOnce: (eventId: string) => Promise<boolean>; start: (companyId: string, period: string) => Promise<void> },
): Promise<{ status: number; body: unknown }> {
  const signature = request.headers["x-signature"] ?? "";
  if (!verifyWebhookSignature(deps.secret, request.body, signature)) {
    return { status: 401, body: { error: "bad-signature" } };
  }
  const event = JSON.parse(request.body) as WebEvent;
  const first = await deps.acceptOnce(event.id);
  if (!first) return { status: 200, body: { accepted: false, duplicate: true } };
  await deps.start(event.companyId, event.period);
  return { status: 200, body: { accepted: true } };
}
