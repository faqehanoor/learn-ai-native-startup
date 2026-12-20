// Step 23: events to the customer's AI app. A queue carries them off the tool path,
// each event is scoped to one company and carries ids and a short summary only -
// never record contents.
import { z } from "zod";
export const closeEventSchema = z
    .object({
    id: z.string(),
    companyId: z.string(),
    type: z.enum(["close.waiting_for_you", "close.ready_to_approve", "close.completed", "close.timed_out"]),
    period: z.string(),
    /** A fixed, short phrase: never a question, an entry or any record content. */
    summary: z.string().max(200),
    at: z.string(),
})
    .strict();
/** What the event for a close state is, or null when the state is not a moment to tell. */
export function closeEventFor(state, id, at) {
    const type = state.status === "waiting-owner"
        ? "close.waiting_for_you"
        : state.status === "waiting-review"
            ? "close.ready_to_approve"
            : state.status === "done"
                ? "close.completed"
                : state.status === "timed-out"
                    ? "close.timed_out"
                    : null;
    if (!type)
        return null;
    const summary = type === "close.waiting_for_you"
        ? "The close needs the owner's answers."
        : type === "close.ready_to_approve"
            ? "The close is ready for review."
            : type === "close.completed"
                ? "The close is complete."
                : "The close timed out waiting for review.";
    return closeEventSchema.parse({ id, companyId: state.companyId, type, period: state.period, summary, at });
}
export function memoryEventQueue() {
    const rows = [];
    return {
        rows,
        async publish(event) {
            rows.push(closeEventSchema.parse(event));
        },
    };
}
/**
 * The bus: publish puts an event on the queue (no tool call waits on a delivery);
 * drain delivers each queued event only to subscribers of the event's company.
 */
export class EventBus {
    queue;
    subscribers = new Set();
    constructor(queue = memoryEventQueue()) {
        this.queue = queue;
    }
    subscribe(subscriber) {
        this.subscribers.add(subscriber);
        return () => this.subscribers.delete(subscriber);
    }
    async publish(event) {
        await this.queue.publish(closeEventSchema.parse(event));
    }
    async drain(queue = this.queue) {
        if (!queue.rows)
            return 0;
        let delivered = 0;
        for (const event of queue.rows.splice(0)) {
            for (const subscriber of this.subscribers) {
                if (subscriber.companyId !== event.companyId)
                    continue;
                await subscriber.deliver(event);
                delivered += 1;
            }
        }
        return delivered;
    }
}
