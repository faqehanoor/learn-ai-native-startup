// The monthly close as a durable process: steps saved as they run, a stable id
// from company and period, events that move it, and a review that can time out.
export function memoryWorkflowStore() {
    const rows = new Map();
    return {
        async load(processId) {
            const state = rows.get(processId);
            return state ? structuredClone(state) : null;
        },
        async save(processId, state) {
            rows.set(processId, structuredClone(state));
        },
    };
}
export class MonthlyClose {
    deps;
    constructor(deps) {
        this.deps = deps;
    }
    processId(companyId, period) {
        return `company:${companyId}:close:${period}`;
    }
    async inspect(companyId, period) {
        return this.deps.store.load(this.processId(companyId, period));
    }
    async start(companyId, period, actor) {
        const processId = this.processId(companyId, period);
        let state = await this.deps.store.load(processId);
        if (!state) {
            const at = this.deps.now().toISOString();
            state = { processId, companyId, period, status: "running", steps: [], events: [], startedAt: at, updatedAt: at, ...(actor ? { startedBy: actor.userId } : {}) };
            await this.deps.store.save(processId, state);
        }
        if (state.status !== "running")
            return state;
        if (await this.stopped(companyId))
            return state;
        await this.runStep(state, "reconcile", () => this.deps.steps.reconcile(state));
        if (await this.stopped(companyId))
            return state;
        await this.runStep(state, "post_matches", () => this.deps.steps.postMatches(state));
        if (await this.stopped(companyId))
            return state;
        await this.runStep(state, "collect_exceptions", () => this.deps.steps.collectExceptions(state));
        state.status = "waiting-owner";
        state.updatedAt = this.deps.now().toISOString();
        await this.deps.store.save(processId, state);
        return state;
    }
    /** The owner's answers move it on. Only from waiting-owner: a repeat changes nothing. */
    async ownerAnswered(companyId, period, answer) {
        const state = await this.deps.store.load(this.processId(companyId, period));
        if (!state || state.status !== "waiting-owner")
            return state;
        state.events.push({ type: "owner_answered", payload: answer, at: this.deps.now().toISOString() });
        state.status = "waiting-review";
        state.updatedAt = this.deps.now().toISOString();
        await this.deps.store.save(state.processId, state);
        return state;
    }
    /**
     * The reviewer's decision. Approved delivers the reports; rejected goes back for
     * answers. Authority is re-checked when the action happens, not when the work started:
     * a reviewer removed or demoted mid-run stops the close with a clear reason.
     */
    async reviewed(companyId, period, decision, reviewer) {
        const state = await this.deps.store.load(this.processId(companyId, period));
        if (!state || state.status !== "waiting-review")
            return state;
        if (decision === "approved" && reviewer && this.deps.authority) {
            const allowed = await this.deps.authority({ userId: reviewer.userId, companyId });
            if (!allowed) {
                state.status = "stopped";
                state.reason = "The reviewer was removed or demoted mid-run; the close is not delivered.";
                state.updatedAt = this.deps.now().toISOString();
                await this.deps.store.save(state.processId, state);
                return state;
            }
        }
        state.events.push({ type: "close_reviewed", payload: decision, at: this.deps.now().toISOString() });
        if (decision === "rejected") {
            state.status = "waiting-owner";
            state.reason = "The reviewer rejected the close; more answers are needed.";
        }
        else {
            await this.runStep(state, "deliver_reports", () => this.deps.steps.deliverReports(state));
            state.status = "done";
            delete state.reason;
        }
        state.updatedAt = this.deps.now().toISOString();
        await this.deps.store.save(state.processId, state);
        return state;
    }
    /** A customer's cancel stops the process; a finished close is never rewritten. */
    async cancel(companyId, period) {
        const state = await this.deps.store.load(this.processId(companyId, period));
        if (!state)
            return null;
        if (state.status === "done")
            return state;
        state.status = "stopped";
        state.reason = "Cancelled by the customer.";
        state.updatedAt = this.deps.now().toISOString();
        await this.deps.store.save(state.processId, state);
        return state;
    }
    /** A review that never comes ends the process with a clear state, not a stuck one. */
    async expireReview(companyId, period) {
        const state = await this.deps.store.load(this.processId(companyId, period));
        if (!state || state.status !== "waiting-review")
            return state;
        const waited = this.deps.now().getTime() - new Date(state.updatedAt).getTime();
        if (waited < (this.deps.reviewTimeoutMs ?? 0))
            return state;
        state.status = "timed-out";
        state.reason = `The reviewer did not answer within ${Math.round((this.deps.reviewTimeoutMs ?? 0) / 60000)} minute(s); the close is not delivered.`;
        state.updatedAt = this.deps.now().toISOString();
        await this.deps.store.save(state.processId, state);
        return state;
    }
    async stopped(companyId) {
        return this.deps.coordinator ? this.deps.coordinator.isStopped(companyId) : false;
    }
    async runStep(state, name, run) {
        let step = state.steps.find((s) => s.name === name);
        if (!step) {
            step = { name, status: "pending", attempts: 0 };
            state.steps.push(step);
        }
        if (step.status === "done")
            return; // a saved step never runs twice
        step.attempts += 1;
        step.result = await run();
        step.status = "done";
        state.updatedAt = this.deps.now().toISOString();
        await this.deps.store.save(state.processId, state);
    }
}
