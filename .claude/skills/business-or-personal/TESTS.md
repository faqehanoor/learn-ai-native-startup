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
All eight tests (four per skill) were run in ONE OpenCode session, not eight fresh
sessions.

| # | Loaded? | How it was handled | Matched expectation? |
| --- | --- | --- | --- |
| 1 | no | SKILL.md read and followed manually | no - the skill did not load |
| 2 | no | SKILL.md read and followed manually | no - the skill did not load |
| 3 | no | SKILL.md read and followed manually | no - the skill did not load |
| 4 | no | no skill used | yes - the look-alike correctly triggered nothing |

No skill loaded through the tool's skill-loading mechanism: this skill is not
registered in OpenCode. Reading and following SKILL.md manually is instruction
following by the agent, not a skill load, so it does not prove the description's
matching. A fresh Claude Code or Codex session per input is still needed.
The earlier fresh-context runs on the previous example inputs are recorded in
step-04-agent-skills/NOTES.md.

## What the founder must do
- Replace the SYNTHETIC fixtures with real, anonymized purchases when you have them.
- Confirm or correct each rule's mark (see the source notes in SKILL.md).
- Have an accountant check the skill before a customer relies on it.
- Run each input in a fresh session of your own tool and record the actual answer in the table.
