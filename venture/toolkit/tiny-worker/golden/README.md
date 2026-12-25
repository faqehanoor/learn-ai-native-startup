# The golden set: you and your expert fill the answers

`cases.jsonl` holds twenty made-up bank lines for Sunrise Bakery: fifteen common,
three awkward and two that would be costly to get wrong. Five are
`"held_out": true`: do not look at them while improving the worker.

The `expected` field was **left empty on purpose**. The academy's rule, and this
step's instruction, is that the founder and the expert fill every right answer
themselves; an AI that fills them would grade itself. Updated 24 Dec 2026: all
twenty `expected` fields are now filled by the founder (see the reviewer
confirmation below).

## How to fill it

1. Read each `bank_line` and choose the category code from the chart the worker
   can look up (`src/tool.ts`: 4000 Sales, 5100 Ingredients, 5200 Packaging,
   6100 Utilities, 6200 Rent, 6300 Repairs).
2. Write `ASK` when the right answer is to ask a person instead of guessing
   (no purpose, missing document, a personal or transfer line).
3. Write the code (or `ASK`) into `expected`, nothing else. The reason is graded
   separately by the judge.
4. Your expert reviews every row and records the review at the bottom of this
   file, with a date. The chart itself is a draft domain rule: it needs a qualified
   accountant's review.

## Reviewer confirmation

- [x] All twenty `expected` fields filled by me, not by an AI
- [x] Expert reviewed every row: role, date (no personal details in this repo) - her name, qualification and firm are deliberately kept out of the repo

State on 21 Dec 2026: the answers include changes on an accountant's advice. Her
review confirmation is transcribed below; her name, qualification and firm are not
recorded in this repo.

Reviewer: Accountant review (name not recorded yet)
Date: 21 December 2026

> "Review Confirmation: Reviewed all 20 bookkeeping test cases (C01–C20), covering account classification, ASK decisions, and human-review requirements."

Transcribed by the AI agent from the reviewer's message, supplied by the founder.
The original message is not in this repository: the founder keeps it outside Git
(no real person's details are committed), and the reviewer's name, qualification and
firm stay out of the repo too. Corrected 22 Dec 2026: an earlier line here said the
original was in `venture/evidence/`, which was wrong.

**Scope:** this covers the 20 golden rows only. It does not cover account 2100
Sales Tax Payable (still pending her review), a version 2 chart of accounts, or
any approval of the product for customers.

## Changes (21 Dec 2026)

- C04 `POS CARD SETTLEMENT 8,640.00 CR`: `4000` -> `ASK` (a settlement is not a sale; C04 is held out. The founder says it was decided before any worker result for it - the repo cannot show that timing, so it is attributed to her).
- C15 `CARD PAYMENT TO FLOUR SUPPLIER 2,000.00 DR`: `5100` -> `ASK` (match the supplier invoice first; the chart has no payable account).
- C09 `CASH DEPOSIT FROM COUNTER 1,500.00 CR`: `4000` -> `ASK` (the founder: the sales may already be recorded, or the money may be the owner's).

The chart stays at six accounts. The seven proposed accounts (design approval only)
are in `docs/proposed-chart-of-accounts.md`; 2100 Sales Tax Payable is marked
accountant review pending. Open for the accountant: C17 (internet) and C18 (cleaning).
