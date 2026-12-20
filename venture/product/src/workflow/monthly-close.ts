// The monthly close as a durable process: steps saved as they run, a stable id
// from company and period, events that move it, and a review that can time out.

import type { Coordinator } from "./coordinator.js";

export type CloseStep = { name: string; status: "pending" | "done"; attempts: number; result?: unknown };

export type CloseState = {
  processId: string;
  companyId: string;
  period: string;
  status: "running" | "waiting-owner" | "waiting-review" | "done" | "timed-out";
  reason?: string;
  steps: CloseStep[];
  events: Array<{ type: string; payload: unknown; at: string }>;
  startedAt: string;
  updatedAt: string;
};

export interface WorkflowStore {
  load(processId: string): Promise<CloseState | null>;
  save(processId: string, state: CloseState): Promise<void>;
}

export function memoryWorkflowStore(): WorkflowStore {
  const rows = new Map<string, CloseState>();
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

export type CloseSteps = {
  reconcile: (state: CloseState) => Promise<unknown>;
  postMatches: (state: CloseState) => Promise<unknown>;
  collectExceptions: (state: CloseState) => Promise<unknown>;
  deliverReports: (state: CloseState) => Promise<unknown>;
};

export class MonthlyClose {
  constructor(
    private readonly deps: {
      store: WorkflowStore;
      now: () => Date;
      coordinator?: Coordinator;
      reviewTimeoutMs?: number;
      steps: CloseSteps;
    },
  ) {}

  processId(companyId: string, period: string): string {
    return `company:${companyId}:close:${period}`;
  }

  async inspect(companyId: string, period: string): Promise<CloseState | null> {
    return this.deps.store.load(this.processId(companyId, period));
  }

  async start(companyId: string, period: string): Promise<CloseState> {
    const processId = this.processId(companyId, period);
    let state = await this.deps.store.load(processId);
    if (!state) {
      const at = this.deps.now().toISOString();
      state = { processId, companyId, period, status: "running", steps: [], events: [], startedAt: at, updatedAt: at };
      await this.deps.store.save(processId, state);
    }
    if (state.status !== "running") return state;
    if (await this.stopped(companyId)) return state;

    await this.runStep(state, "reconcile", () => this.deps.steps.reconcile(state));
    if (await this.stopped(companyId)) return state;
    await this.runStep(state, "post_matches", () => this.deps.steps.postMatches(state));
    if (await this.stopped(companyId)) return state;
    await this.runStep(state, "collect_exceptions", () => this.deps.steps.collectExceptions(state));

    state.status = "waiting-owner";
    state.updatedAt = this.deps.now().toISOString();
    await this.deps.store.save(processId, state);
    return state;
  }

  /** The owner's answers move it on. Only from waiting-owner: a repeat changes nothing. */
  async ownerAnswered(companyId: string, period: string, answer: string): Promise<CloseState | null> {
    const state = await this.deps.store.load(this.processId(companyId, period));
    if (!state || state.status !== "waiting-owner") return state;
    state.events.push({ type: "owner_answered", payload: answer, at: this.deps.now().toISOString() });
    state.status = "waiting-review";
    state.updatedAt = this.deps.now().toISOString();
    await this.deps.store.save(state.processId, state);
    return state;
  }

  /** The reviewer's decision. Approved delivers the reports; rejected goes back for answers. */
  async reviewed(companyId: string, period: string, decision: "approved" | "rejected"): Promise<CloseState | null> {
    const state = await this.deps.store.load(this.processId(companyId, period));
    if (!state || state.status !== "waiting-review") return state;
    state.events.push({ type: "close_reviewed", payload: decision, at: this.deps.now().toISOString() });
    if (decision === "rejected") {
      state.status = "waiting-owner";
      state.reason = "The reviewer rejected the close; more answers are needed.";
    } else {
      await this.runStep(state, "deliver_reports", () => this.deps.steps.deliverReports(state));
      state.status = "done";
      delete state.reason;
    }
    state.updatedAt = this.deps.now().toISOString();
    await this.deps.store.save(state.processId, state);
    return state;
  }

  /** A review that never comes ends the process with a clear state, not a stuck one. */
  async expireReview(companyId: string, period: string): Promise<CloseState | null> {
    const state = await this.deps.store.load(this.processId(companyId, period));
    if (!state || state.status !== "waiting-review") return state;
    const waited = this.deps.now().getTime() - new Date(state.updatedAt).getTime();
    if (waited < (this.deps.reviewTimeoutMs ?? 0)) return state;
    state.status = "timed-out";
    state.reason = `The reviewer did not answer within ${Math.round((this.deps.reviewTimeoutMs ?? 0) / 60000)} minute(s); the close is not delivered.`;
    state.updatedAt = this.deps.now().toISOString();
    await this.deps.store.save(state.processId, state);
    return state;
  }

  private async stopped(companyId: string): Promise<boolean> {
    return this.deps.coordinator ? this.deps.coordinator.isStopped(companyId) : false;
  }

  private async runStep(state: CloseState, name: string, run: () => Promise<unknown>): Promise<void> {
    let step = state.steps.find((s) => s.name === name);
    if (!step) {
      step = { name, status: "pending", attempts: 0 };
      state.steps.push(step);
    }
    if (step.status === "done") return; // a saved step never runs twice
    step.attempts += 1;
    step.result = await run();
    step.status = "done";
    state.updatedAt = this.deps.now().toISOString();
    await this.deps.store.save(state.processId, state);
  }
}
