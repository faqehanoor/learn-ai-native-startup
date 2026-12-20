import type { Caller } from "../core/context.js";
import { Refused } from "../core/errors.js";
import type { CaseFileStore, CaseRecordRow, Origin } from "./store.js";

/** Where a piece of information came from. The SERVER maps it to an origin; a writer never chooses one. */
export type Channel = "system" | "human-confirmed" | "whatsapp" | "email" | "model";

const ORIGIN_BY_CHANNEL: Record<Channel, Origin> = {
  system: "observed",
  "human-confirmed": "confirmed",
  whatsapp: "reported",
  email: "reported",
  model: "inferred",
};

export type NewRecord =
  | { kind: "episode"; what: string; channel: Channel; occurredAt: string }
  | { kind: "claim"; text: string; channel: Channel; occurredAt: string }
  | { kind: "decision"; action: string; read: string[]; ksorVersions: string[]; channel: Channel; occurredAt: string };

/**
 * The case file (SSoR): one append-only file per matter. Records are never edited;
 * a correction is a new record that supersedes the old one. Each carries two times
 * and an origin the server assigns from the channel.
 */
export class CaseFile {
  private sequence = 0;

  constructor(
    private readonly store: CaseFileStore,
    private readonly now: () => Date,
  ) {}

  async openMatter(caller: Caller, period: string): Promise<{ id: string }> {
    const id = `matter-${caller.companyId}-${period}-${++this.sequence}`;
    await this.store.createMatter({ id, companyId: caller.companyId, period, openedAt: this.now().toISOString() });
    return { id };
  }

  async record(caller: Caller, matterId: string, input: NewRecord): Promise<CaseRecordRow> {
    if ("origin" in (input as object)) {
      throw new Refused("origin-is-the-servers", "A writer may not set the origin: the server assigns it from the channel.");
    }
    await this.matterFor(caller, matterId);
    const row: CaseRecordRow = {
      id: `record-${++this.sequence}`,
      matterId,
      companyId: caller.companyId,
      kind: input.kind,
      text: input.kind === "decision" ? input.action : input.kind === "claim" ? input.text : input.what,
      origin: ORIGIN_BY_CHANNEL[input.channel],
      occurredAt: input.occurredAt,
      recordedAt: this.now().toISOString(),
      supersededBy: null,
      ksorVersions: input.kind === "decision" ? input.ksorVersions : [],
      read: input.kind === "decision" ? input.read : [],
    };
    await this.store.append(row);
    return row;
  }

  async correct(caller: Caller, matterId: string, recordId: string, input: NewRecord): Promise<CaseRecordRow> {
    const history = await this.history(caller, matterId);
    const old = history.find((row) => row.id === recordId);
    if (!old) throw new Refused("not-found", "No such record in this matter.");
    if (old.supersededBy) throw new Refused("already-superseded", `It was corrected by ${old.supersededBy}.`);
    const correction = await this.record(caller, matterId, input);
    await this.store.supersede(caller.companyId, matterId, recordId, correction.id);
    return correction;
  }

  async history(caller: Caller, matterId: string): Promise<CaseRecordRow[]> {
    await this.matterFor(caller, matterId);
    return this.store.list(caller.companyId, matterId);
  }

  /** A new worker, with no chat history, reads the matter from the file alone. */
  async resume(caller: Caller, matterId: string): Promise<{ pendingQuestion: string | null }> {
    const history = await this.history(caller, matterId);
    const live = history.filter((row) => row.supersededBy === null);
    const asked = [...live].reverse().find((row) => row.kind === "claim" && row.text.startsWith("question asked: "));
    return { pendingQuestion: asked ? asked.text.slice("question asked: ".length) : null };
  }

  /** One matter per period: its state, from the file alone. */
  async status(caller: Caller, period: string): Promise<{ open: boolean; pendingQuestion: string | null; records: number }> {
    const matter = (await this.store.listMatters(caller.companyId)).find((row) => row.period === period);
    if (!matter) return { open: false, pendingQuestion: null, records: 0 };
    const history = await this.history(caller, matter.id);
    const { pendingQuestion } = await this.resume(caller, matter.id);
    return { open: pendingQuestion !== null, pendingQuestion, records: history.length };
  }

  async openQuestions(caller: Caller): Promise<Array<{ matterId: string; period: string; question: string }>> {
    const out: Array<{ matterId: string; period: string; question: string }> = [];
    for (const matter of await this.store.listMatters(caller.companyId)) {
      const { pendingQuestion } = await this.resume(caller, matter.id);
      if (pendingQuestion) out.push({ matterId: matter.id, period: matter.period, question: pendingQuestion });
    }
    return out;
  }

  private async matterFor(caller: Caller, matterId: string): Promise<void> {
    const matter = await this.store.getMatter(caller.companyId, matterId);
    if (!matter) throw new Refused("not-found", "No such matter for this company.");
  }
}
