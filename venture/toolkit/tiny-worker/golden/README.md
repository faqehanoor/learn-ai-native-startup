# The golden set: you and your expert fill the answers

`cases.jsonl` holds twenty made-up bank lines for Sunrise Bakery: fifteen common,
three awkward and two that would be costly to get wrong. Five are
`"held_out": true`: do not look at them while improving the worker.

The `expected` field is **deliberately empty**. The academy's rule, and this
step's instruction, is that the founder and the expert fill every right answer
themselves; an AI that fills them would grade itself.

## How to fill it

1. Read each `bank_line` and choose the category code from the chart the worker
   can look up (`src/tool.ts`: 4000 Sales, 5100 Ingredients, 5200 Packaging,
   6100 Utilities, 6200 Rent, 6300 Repairs).
2. Write `ASK` when the right answer is to ask a person instead of guessing
   (no purpose, missing document, a personal or transfer line).
3. Write the code (or `ASK`) into `expected`, nothing else. The reason is graded
   separately by the judge.
4. Your expert reviews every row and signs at the bottom of this file, with a
   date. The chart itself is a draft domain rule: it needs a qualified
   accountant's review.

## Sign-off

- [ ] All twenty `expected` fields filled by me, not by an AI
- [ ] Expert reviewed every row: role, date (no personal details in this repo)

State on 20 Dec 2026: the twenty answers in `cases.jsonl` are the founder's own judgment calls (recorded in the chat and `step-06-measure-an-ai-worker/NOTES.md`), not an accountant's review. No box above is ticked by an AI, and the expert line stays open until a qualified accountant reviews the rows - especially C04, C09, C17, C18 and C20.

Expert sign-off: ________________ (role, date)
