// Every tool, defined ONCE. The worker (step 18) and the MCP server (step 21)
// both call this registry: a fix or a test lands in both faces.

import { z } from "zod";
import type { Caller } from "../core/context.js";
import { formatMoney, money } from "../core/money.js";
import { can, type Action } from "../core/roles.js";
import type { CaseFile } from "../casefile/case-file.js";
import type { Door } from "../dsor/door.js";
import type { ApprovalService } from "../worker/approvals.js";

export type ToolDeps = { door: Door; caseFile: CaseFile; approvals: ApprovalService; now: () => Date };

export type ToolDefinition = {
  name: string;
  description: string;
  input: z.ZodType;
  output: z.ZodType;
  annotations: { readOnlyHint: boolean; destructiveHint: boolean };
  action: Action;
  handle: (caller: Caller, input: unknown, deps: ToolDeps) => Promise<unknown>;
};

export function defineTool<S extends z.ZodType, O extends z.ZodType>(tool: {
  name: string;
  description: string;
  input: S;
  output: O;
  annotations: { readOnlyHint: boolean; destructiveHint: boolean };
  action: Action;
  handle: (caller: Caller, input: z.infer<S>, deps: ToolDeps) => Promise<z.infer<O>>;
}): ToolDefinition {
  return {
    name: tool.name,
    description: tool.description,
    input: tool.input,
    output: tool.output,
    annotations: tool.annotations,
    action: tool.action,
    handle: (caller, input, deps) => tool.handle(caller, tool.input.parse(input), deps),
  };
}

const period = z.string().regex(/^\d{4}-\d{2}$/, "Use YYYY-MM, for example 2026-11");
const currency = z.enum(["PKR", "USD"]);

const getCloseStatus = defineTool({
  name: "get_close_status",
  description:
    "Read the state of one month's close for the caller's shop: whether it is open, the pending question, and how many records the case file holds. Use it when the user asks where the close stands. It never changes anything.",
  input: z.object({ period }).strict(),
  output: z.object({
    period: z.string(),
    open: z.boolean(),
    pendingQuestion: z.string().nullable(),
    records: z.number(),
  }),
  annotations: { readOnlyHint: true, destructiveHint: false },
  action: "read_books",
  async handle(caller, input, deps) {
    const status = await deps.caseFile.status(caller, input.period);
    return { period: input.period, ...status };
  },
});

const listOpenQuestions = defineTool({
  name: "list_open_questions",
  description:
    "List every question the worker is waiting on, across the caller's shop's matters. Use it before answering questions or when the user asks what is waiting. Each item names its matter so answer_question can use it.",
  input: z.object({}).strict(),
  output: z.array(z.object({ matterId: z.string(), period: z.string(), question: z.string() })),
  annotations: { readOnlyHint: true, destructiveHint: false },
  action: "read_books",
  async handle(caller, _input, deps) {
    return deps.caseFile.openQuestions(caller);
  },
});

const answerQuestion = defineTool({
  name: "answer_question",
  description:
    "Record the shop owner's answer to an open question in the case file. Use it only with the owner's own words, after list_open_questions gave you the matterId. It records the answer as confirmed by a person; it never guesses one.",
  input: z.object({ matterId: z.string().min(1), answer: z.string().min(1).max(2000) }).strict(),
  output: z.object({ recorded: z.string() }),
  annotations: { readOnlyHint: false, destructiveHint: false },
  action: "answer_question",
  async handle(caller, input, deps) {
    const record = await deps.caseFile.record(caller, input.matterId, {
      kind: "claim",
      text: `owner answered: ${input.answer}`,
      channel: "human-confirmed",
      occurredAt: deps.now().toISOString(),
    });
    return { recorded: record.id };
  },
});

const recordExpense = defineTool({
  name: "record_expense",
  description:
    "Record one expense in the shop's books through the governed door, with its receipt hash as evidence. Use it when the owner says a payment happened. The amount is a decimal string with at most two places. It may come back refused (approval needed) or outcome_unknown (never a success).",
  input: z
    .object({
      supplier: z.string().min(1).max(200),
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD"),
      amount: z.string().regex(/^\d{1,12}(\.\d{1,2})?$/, "A decimal amount, for example 4250.00"),
      currency,
      category: z.string().min(1),
      receiptSha256: z.string().regex(/^[a-f0-9]{64}$/, "The SHA-256 of the receipt file"),
    })
    .strict(),
  output: z.object({
    status: z.enum(["committed", "refused", "outcome_unknown"]),
    evidenceId: z.string().optional(),
    code: z.string().optional(),
    message: z.string(),
  }),
  annotations: { readOnlyHint: false, destructiveHint: true },
  action: "record_expense",
  async handle(caller, input, deps) {
    const amount = money(input.amount, input.currency);
    const outcome = await deps.door.execute(
      caller,
      {
        kind: "post_entries",
        entries: [{ date: input.date, description: input.supplier, amountMinor: amount.amountMinor, currency: input.currency, category: input.category }],
      },
      `expense:${input.receiptSha256}`,
    );
    if (outcome.status === "committed") return { status: outcome.status, evidenceId: outcome.evidenceId, message: "Recorded through the door." };
    if (outcome.status === "refused") return { status: outcome.status, code: outcome.code, message: outcome.reason };
    return { status: outcome.status, message: "The outcome is unknown; do not retry blindly. Reconcile first." };
  },
});

const approveClose = defineTool({
  name: "approve_close",
  description:
    "Approve a pending close action by its intent id. Only an owner or a reviewer may call it. In the chat faces this is the reviewer's own signed-in act; the worker never approves for them. It is destructive: it lets a posting proceed.",
  input: z.object({ intentId: z.string().min(1) }).strict(),
  output: z.object({ approved: z.string() }),
  annotations: { readOnlyHint: false, destructiveHint: true },
  action: "approve_close",
  async handle(caller, input, deps) {
    const outcome = await deps.door.execute(caller, { kind: "approve", intentId: input.intentId }, `approve:${input.intentId}`);
    if (outcome.status !== "committed") throw new Error(`The approval did not commit (${outcome.status}).`);
    return { approved: input.intentId };
  },
});

const OWNER_ONLY_CATEGORIES = ["payroll"];

const askBooks = defineTool({
  name: "ask_books",
  description:
    "Answer one financial question from the caller's own books, using one of a fixed set of typed queries. The code computes the totals exactly; the model never does the arithmetic. Every answer names its period, its as-of date and the entries behind it, and abstains rather than guess. A viewer sees totals only, without owner-only lines such as payroll.",
  input: z
    .object({
      query: z.discriminatedUnion("kind", [
        z.object({ kind: z.literal("spend_by_category"), period, category: z.string().min(1) }).strict(),
        z.object({ kind: z.literal("spend_by_supplier"), period, supplier: z.string().min(1) }).strict(),
        z.object({ kind: z.literal("compare_periods"), a: period, b: period }).strict(),
      ]),
    })
    .strict(),
  output: z.object({
    period: z.string(),
    asOf: z.string(),
    total: z.string(),
    entries: z.array(z.object({ id: z.string(), date: z.string(), description: z.string(), amount: z.string() })),
    hiddenOwnerOnlyLines: z.number(),
    abstained: z.boolean(),
    note: z.string(),
  }),
  annotations: { readOnlyHint: true, destructiveHint: false },
  action: "read_books",
  async handle(caller, input, deps) {
    const query = input.query;
    if (query.kind === "compare_periods") {
      const a = await sumPeriod(caller, query.a, deps);
      const b = await sumPeriod(caller, query.b, deps);
      return {
        period: `${query.a} vs ${query.b}`,
        asOf: deps.now().toISOString(),
        total: `${query.a}: ${a.total}; ${query.b}: ${b.total}`,
        entries: [...a.entries, ...b.entries],
        hiddenOwnerOnlyLines: a.hidden + b.hidden,
        abstained: false,
        note: "Two periods compared. Each side is computed in code.",
      };
    }
    const result = await sumPeriod(caller, query.period, deps, (row) =>
      query.kind === "spend_by_category" ? row.description !== "" && rowCategory(row) === query.category : row.description.toLowerCase().includes(query.supplier.toLowerCase()),
    );
    return {
      period: query.period,
      asOf: deps.now().toISOString(),
      total: result.total,
      entries: result.entries,
      hiddenOwnerOnlyLines: result.hidden,
      abstained: result.abstained,
      note: result.note,
    };
  },
});

// The category is carried in the description's suffix in the sample data ("... [5100]"),
// because the port's read row has no category yet. A later step reads the books' own field.
function rowCategory(row: { description: string }): string {
  const match = /\[([^\]]+)\]$/.exec(row.description);
  return match?.[1] ?? "uncategorized";
}

async function sumPeriod(
  caller: Caller,
  period: string,
  deps: ToolDeps,
  filter?: (row: { id: string; date: string; description: string; amountMinor: bigint; currency: string }) => boolean,
): Promise<{ total: string; entries: Array<{ id: string; date: string; description: string; amount: string }>; hidden: number; abstained: boolean; note: string }> {
  const now = deps.now();
  const thisMonth = now.toISOString().slice(0, 7);
  if (period > thisMonth) {
    return { total: "PKR 0.00", entries: [], hidden: 0, abstained: true, note: `${period} has not happened yet: nothing to answer from.` };
  }
  const rows = await deps.door.readTransactions(caller, period);
  let hidden = 0;
  const entries: Array<{ id: string; date: string; description: string; amount: string }> = [];
  let totalMinor = 0n;
  for (const row of rows) {
    if (!filter || filter(row)) {
      // A viewer never sees owner-only lines (payroll); the owner does.
      if (caller.role !== "owner" && OWNER_ONLY_CATEGORIES.includes(rowCategory(row))) {
        hidden += 1;
        continue;
      }
      totalMinor += row.amountMinor;
      entries.push({ id: row.id, date: row.date, description: row.description, amount: formatMoney({ amountMinor: row.amountMinor, currency: row.currency === "USD" ? "USD" : "PKR" }) });
    }
  }
  const total = formatMoney({ amountMinor: totalMinor, currency: "PKR" });
  return {
    total,
    entries,
    hidden,
    abstained: false,
    note: hidden > 0 ? `${hidden} owner-only line(s) hidden from a non-owner; the total leaves them out too.` : rows.length === 0 ? "No entries in this period." : "Computed in code from the entries listed.",
  };
}

export const TOOLS: ToolDefinition[] = [getCloseStatus, listOpenQuestions, answerQuestion, recordExpense, approveClose, askBooks];

export function toolByName(name: string): ToolDefinition | undefined {
  return TOOLS.find((tool) => tool.name === name);
}

export type ToolResult =
  | { ok: true; data: unknown }
  | { ok: false; error: { code: string; message: string; next: string } };

/** The one place tools are called: role check from the one table, input validation, output validation. */
export async function callTool(name: string, caller: Caller, rawInput: unknown, deps: ToolDeps): Promise<ToolResult> {
  const tool = toolByName(name);
  if (!tool) {
    return { ok: false, error: { code: "unknown-tool", message: `No tool named ${name}.`, next: `Use one of: ${TOOLS.map((t) => t.name).join(", ")}.` } };
  }
  if (!can(caller.role, tool.action)) {
    return { ok: false, error: { code: "forbidden", message: `The ${caller.role} role may not ${tool.action}.`, next: "Ask an owner for a role that may." } };
  }
  const input = tool.input.safeParse(rawInput);
  if (!input.success) {
    return {
      ok: false,
      error: { code: "invalid-input", message: input.error.issues.map((i) => `${i.path.join(".") || "input"}: ${i.message}`).join("; "), next: "Fix the fields named and call it again." },
    };
  }
  const data = await tool.handle(caller, input.data, deps);
  return { ok: true, data: tool.output.parse(data) };
}
