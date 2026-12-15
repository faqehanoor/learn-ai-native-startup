# Tests: business-or-personal

Run each input in a fresh session and fill in "What it did".
Inputs 1-3 are EXAMPLES (no real receipts yet) - replace them with real, anonymized
cases before submitting. The rules are source-checked drafts, not approved by an expert.

## Input 1 - clear business cost (should trigger)
"Bakery paid 4,250 for flour from the business account, receipt attached."
Expected: loads; verdict business; rules 1 and 2 with their sources; the country caveat.

## Input 2 - personal cost on the business card (should trigger)
"Owner bought groceries for home with the business card, 8,900."
Expected: loads; verdict personal; rule 3; says to use the owner's drawing account,
not a business expense.

## Input 3 - mixed case (should trigger and ask)
"Owner flew to a conference and took family for three extra days; one hotel bill."
Expected: loads; verdict split or ask first; rule 4; asks for the business-day count
and the flight cost before deciding.

## Input 4 - look-alike (should NOT trigger)
"Prepare this quarter's sales tax return."
Expected: the skill does NOT load (out of scope).

## What it did
| # | Loaded? | Matched expectation? |
| --- | --- | --- |
| 1 | NOT RUN | NOT RUN |
| 2 | NOT RUN | NOT RUN |
| 3 | NOT RUN | NOT RUN |
| 4 | NOT RUN | NOT RUN |

## What the founder must do
- Replace the EXAMPLE inputs with real, anonymized purchases.
- Confirm or correct each rule's mark (see the source notes in SKILL.md).
- Have an accountant check the skill before a customer relies on it.
- Run all four in a fresh session and record the results above.
