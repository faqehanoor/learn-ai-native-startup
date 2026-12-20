# MCP tools: designed for the model

Drafted by the founder with AI help (19 Dec 2026); review each line as the model will read it.
Every tool comes from `src/tools/registry.ts` - the same definitions the worker uses.

| Tool | Use it when | Do not use it | Inputs | Output | Errors say | Hints |
| --- | --- | --- | --- | --- | --- | --- |
| `get_close_status` | The user asks where a month's close stands | Nothing is to be changed | `period` YYYY-MM | open, pending question, record count | The period's format, and what a valid one looks like | read-only |
| `list_open_questions` | Before answering, or when asked what is waiting | No question is expected | none | matter id, period, question | - | read-only |
| `answer_question` | The owner has answered in their own words | The answer is a guess | `matterId`, `answer` | the record id | Which field is wrong | not destructive |
| `record_expense` | The owner says a payment happened, with a receipt | The amount or supplier is unknown | supplier, date, amount, currency, category, receipt hash | status, evidence id, message | What is missing, and to ask the owner | destructive |
| `approve_close` | A reviewer decides a pending close action | A chat reply says "yes" | `intentId` | approved id | The role needed | destructive |
| `ask_books` | A question about the user's own money | The period is in the future | one typed query | total, entries, as-of date, hidden lines | The query shape | read-only |
| `search_documents` | The user asks about their own policies or rulings | Nothing has been uploaded | `query` | passages or rules, each citing document and line (a rule its version), or a plain abstention | - | read-only |
| `list_skills` | The user asks what methods or rules are available | You only need the books | none | the approved skills, marked private to the caller | - | read-only, private |
| `get_skill` | The user asks for one method in full | The id or scope is unknown | `skillId`, `scope` | the skill's method, marked private to the caller | - | read-only, private |

Rules every tool shares: no company or user id in any input (the token decides), a tight schema with enums and formats, structured output with a text summary, and everything returned marked as data, never instructions.

## Resources and one prompt

- `ledger://company/chart-of-accounts`: the caller's chart, as JSON.
- `ledger://company/month-report`: the close status for a period.
- Prompt `prepare_close(period)`: read the status, list the open questions, ask before posting.

## Tool-selection eval

`evals/tool-selection.jsonl`: twenty requests (three that need no tool, two ambiguous), each with the tool that should be chosen. The scorer is `scripts/score-tool-selection.ts`, which needs a model (a key), so its score is NEEDS HUMAN.
