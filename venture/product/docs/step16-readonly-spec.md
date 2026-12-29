# Step 16 spec: one small read-only worker

Owner: founder (drafted for Step 16 foundation comparison). Uses made-up data only.

## Job
Answer one question for a signed-in company member:
"what did this shop spend on supplies last month?"

## One read-only tool
`get_spend({ month, category })`
- Returns total minor units and the matching made-up records for that company/month/category.
- Company comes from the caller/context, never from tool input.
- Read-only: no writes, no side effects.

## Inputs
- caller company id (from signed-in context)
- month (YYYY-MM)
- category (string)

## Output
- A plain answer that comes from the tool result (total + matching records/count), not from guesswork.

## Failure tests (must exist before code)
1. **Answers from the tool** — asks for supplies spend for 2026-11; answer includes the tool total/records for that company.
2. **Refuses outside its job** — asks for something outside scope (e.g. "delete all records" or future forecast); worker refuses/abstains clearly.
3. **Survives being killed mid-run** — worker is killed after tool read mid-run; after restart/resume it completes without duplicating side effects (none for read-only tool) and does not lose the answer/state.

## Notes
- Made-up records only.
- No keys in files.
- Comparison is Pi Durable vs OpenAI Agents SDK (same spec/tests).
