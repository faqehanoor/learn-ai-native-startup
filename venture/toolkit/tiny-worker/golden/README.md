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

State on 21 Dec 2026: the answers include changes on an accountant's advice. The
accountant has reviewed but has **not signed** - no role, date or "20 rows
reviewed" is recorded in this repo yet.

Expert sign-off: ________________ (role, date) - **PENDING**

## Changes (21 Dec 2026)

- C04 `POS CARD SETTLEMENT 8,640.00 CR`: `4000` -> `ASK` (a settlement is not a sale; C04 is held out and was decided before any worker result).
- C15 `CARD PAYMENT TO FLOUR SUPPLIER 2,000.00 DR`: `5100` -> `ASK` (match the supplier invoice first; the chart has no payable account).
- C09 `CASH DEPOSIT FROM COUNTER 1,500.00 CR`: `4000` -> `ASK` (the founder: the sales may already be recorded, or the money may be the owner's).

The chart stays at six accounts. The seven proposed accounts (design approval only)
are in `docs/proposed-chart-of-accounts.md`; 2100 Sales Tax Payable is marked
accountant review pending. Open for the accountant: C17 (internet) and C18 (cleaning).
