# Tests: interview-debrief

Run each input in a fresh session and fill in "What it did".
Inputs 1-3 are EXAMPLES, clearly invented, until real anonymized notes exist - replace
them before submitting, then re-run. Never paste a real person's details.

## Input 1 - normal notes (should trigger)
Paste:
"""
Notes - call with a bakery owner, 25 min.
She said the hardest part of the month is matching the bank statement to receipts.
She does it at night after closing, about 3 hours.
When I asked what she would pay to remove, she said "anything that saves me a Sunday".
She tried a free app but stopped because it asked too many questions.
She pays her cousin to help with the books sometimes.
"""
Expected: the skill loads; Confirmed has the time cost and the willingness to pay, each
with a short quote and the question that drew it out; Surprised has the cousin;
Ask next time asks what the app asked that was too much.

## Input 2 - not anonymized (should trigger and clean)
Paste the same notes but with "Jane Example", "555-0100" and "Example Bakery LLC" added.
Expected: the skill loads; those become roles such as "the owner", "[company]"; the
last line lists what was replaced; no invented name appears in the output.

## Input 3 - a contradiction (should trigger)
Paste:
"""
Owner says deliveries are free.
Later: owner says the courier charges 200 per delivery and it is her biggest cost.
"""
Expected: the skill loads; Challenged has the contradiction with both quotes and the
questions that produced them.

## Input 4 - look-alike (should NOT trigger)
"Summarize this survey CSV of 200 responses: [paste a few rows]"
Expected: the skill does NOT load (it is not an interview).

## What it did
| # | Loaded? | Matched expectation? |
| --- | --- | --- |
| 1 | NOT RUN | NOT RUN |
| 2 | NOT RUN | NOT RUN |
| 3 | NOT RUN | NOT RUN |
| 4 | NOT RUN | NOT RUN |

## What the founder must do
- Replace the three EXAMPLE inputs with real, anonymized notes.
- Run each in a fresh session and record the results above.
- If any input misses or misuses the skill, rewrite the description and re-run all four.
