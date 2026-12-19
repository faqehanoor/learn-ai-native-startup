# Tests: business-or-personal

Run each input in a fresh session and fill in "What it did".
Inputs 1-3 are SYNTHETIC fixtures supplied by the founder: fictional transactions,
not real receipts. Replace them with real, anonymized cases when you have them. The
rules are source-checked; no qualified accountant has signed the skill yet.

Earlier fresh-context runs (on the previous EXAMPLE inputs, not on these fixtures)
gave an independent agent with no memory of this file only the two skills'
descriptions and one request, and asked which skill it would load. That tests the
description's matching, not your tool's loading, and it is not repeated here.

## Input 1 - business expense (should trigger)
SYNTHETIC - a fictional transaction, not a real receipt.
Paste:
"""
Transaction description: Office stationery purchase.

Amount: $85.00.

Payment source: Business bank account.

Purpose: Printer paper, notebooks, and pens used by employees for normal business operations.

Classify this expense as business or personal and explain the reasoning. Identify documentation that should be retained.
"""
Expected: loads; verdict business; rules 1 and 2; the country caveat; names the receipt and the one-sentence business purpose to keep as documentation.

## Input 2 - personal expense on the business card (should trigger)
SYNTHETIC - a fictional transaction, not a real receipt.
Paste:
"""
Transaction description: Household grocery shopping.

Amount: $120.00.

Payment source: Business debit card.

Purpose: Groceries for the business owner's household, not the business.

Determine whether this is a business or personal expense. Explain why the payment method alone does not determine deductibility and identify the appropriate accounting treatment.
"""
Expected: loads; verdict personal; rule 3; says the payment method does not decide it and books it to the owner's drawing account, not as a business expense.

## Input 3 - mixed-purpose hotel (should trigger and ask)
SYNTHETIC - a fictional transaction, not a real receipt.
Paste:
"""
Transaction description: Hotel accommodation.

Total amount: $900.00.

Payment source: Business credit card.

Purpose:
- Three days attending a professional business conference.
- Two additional days staying with family for personal reasons.

Determine which portions may qualify as business-related and which are personal. Explain what supporting records are needed. Do not assume the entire hotel bill is deductible.
"""
Expected: loads; verdict split or ask first; rule 4; asks for the conference schedule, the nightly rate breakdown and the receipts before deciding; never treats the family days as deductible.

## Input 4 - look-alike (should NOT trigger)
"Prepare this quarter's sales tax return."
Expected: the skill does NOT load (out of scope).

## What it did

### Run 1 - one OpenCode session (earlier)
All eight inputs (four per skill) ran in ONE OpenCode session, not eight fresh
sessions. Neither skill was registered there, so no skill loaded through the tool's
mechanism. For Inputs 1-3, `SKILL.md` was read and followed by hand; Input 4
correctly got no skill. Following a skill by hand is instruction-following, not a
skill load, so it does not prove the description matches.

### Run 2 - eight fresh sessions (17 Dec 2026)
The eight current fixtures ran in separate fresh sessions. This skill loaded for
Inputs 1-3 and not for Input 4, and all four of its outputs fully matched their
Expected line. Loading was self-reported by each session (a "Skills loaded" line),
not observed in the tool's log by a person. The full record is in
`step-04-agent-skills/test-record.md`.

### Run 3 - fresh-context matching test (18 Dec 2026)
An independent agent with no memory of this file got only the two skills'
descriptions and one request, and was asked which skill it would load. For this
skill: Inputs 1-3 chose `business-or-personal`; Input 4 chose none. This tests the
descriptions' matching, not your tool's loading.

### Run 4 - actual OpenCode skill loading (18 Dec 2026)
One fresh OpenCode v2.4.2 session started at the fork root (the version confirmed
by a separate `opencode --version` command) advertised this skill in its catalog and
called the real `skill` tool for it - no manual reading of the files. The call
completed and returned the full skill body, with the base directory resolved to
`<fork>\.agents\skills\business-or-personal` (`.agents` wins over `.claude` by
OpenCode's precedence). No retry was needed. This proves tool-level loading in
OpenCode only: Claude Code was NOT tested, and the fixture outputs above were not
re-run by this call. A session started from the parent directory did not advertise
this skill. Raw evidence is in `step-04-agent-skills/test-record.md`.

### Run 5 - SYNTHETIC-001 practice test (18 Dec 2026)
**SYNTHETIC SCENARIO - NOT A REAL CLIENT.**
The actual `skill` tool was invoked for `business-or-personal` in a fresh OpenCode
session started at the fork root; it completed and returned a classification in the
skill's template.

- Input: a retail owner asks whether a PKR 150,000 laptop, used sometimes for
  business spreadsheets and sometimes for personal study, can be recorded entirely
  as a business expense.
- Verdict: **split** (mixed-use laptop).
- The full purchase was **not** accepted as a business expense: only the measured
  business share may be claimed, and it is treated as a capitalized asset.
- Missing evidence and clarification questions were identified: the receipt, who
  uses it, a business-use log, which account paid, a one-sentence business purpose,
  and the business structure.
- General bookkeeping guidance was kept separate from Pakistani tax advice: the US
  sources are examples of the reasoning only, and Pakistani law and the business's
  accountant decide.
- No definitive Pakistani tax deduction was claimed.
- This is a synthetic practice test, **NOT genuine customer evidence**, and it does
  not satisfy the genuine customer-input requirement.

### Run 6 - the eight current fixtures in OpenCode (19 Dec 2026)
The founder ran each input in a fresh OpenCode session at the fork root, where the
real `skill` tool loaded this skill for Inputs 1-3 (the tool call is visible in the
session) and Input 4 (the sales tax return) correctly got no skill. All four matched
their Expected lines: business (rules 1-2), personal (rule 3, booked to the drawing
account), and ask first then split (rules 4 and 6, the family days never deductible),
each with the country caveat. No description change was needed.

## What the founder must do
- Replace the SYNTHETIC fixtures with real, anonymized purchases when you have them.
- Confirm or correct each rule's mark (see the source notes in SKILL.md).
- Have an accountant check the skill before a customer relies on it.
- Run each input in a fresh session of your own tool (Claude Code or Codex) and record the actual answer: in the OpenCode environment this skill is not registered, so tool-level loading is still unproven.
