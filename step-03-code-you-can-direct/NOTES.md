# Step 03: Code You Can Direct

**Done when (draft - rewrite in your own words):** `venture/toolkit/match-bank-line/` has a `SPEC.md` with at least six cases, a hand-written failing test per case, a `match.ts` that passes every test without any test being changed, and a `REVIEW.md` that names a real mistake the review caught; the ten practice questions are answered by me and scored; the step is tagged `step-03-done`.

## What I did
- Read the step README and the TypeScript it asks me to be able to read.
- Wrote `SPEC.md` for `matchBankLine`: 10 cases, including a split payment, a refund, a foreign currency, ambiguity and bad input.
- Wrote `match.test.ts` by hand **before any code** and saw it fail: `Cannot find module './match.js'`.
- My AI wrote `match.ts` until the 11 original tests passed. I reviewed it, found one real gap (transaction dates were not validated), added a failing test, fixed the code, and all 12 tests pass.
- Set up the folder as its own small project (`package.json`, `tsconfig.json`). `node_modules` is a local junction to tiny-worker's, so nothing was installed.

## My permissions in this session
- Ran `npm test` and `npm run typecheck` in `match-bank-line`.
- Created files under `venture/toolkit/match-bank-line/` only.
- Did not commit, tag or push; that is mine to do in GitHub Desktop.

## TypeScript ideas I can now read
- `type` aliases and unions (`MatchResult`), object shapes, and optional fields (`reference?: string`).
- Functions with typed parameters and return types; `async`/`await` (not needed here - the function is synchronous).
- Imports and exports, and how a Vitest test imports the module under test and fails loudly.

## Gilsdorf rounds
- **Round 1 (self-review, at the founder's request): 9/10.** Strong: the rules are one readable filter chain, uncertain cases are reported instead of guessed, and input is validated with clear errors. Gap: transaction dates were not validated; fixed and covered by a new test.

## Practice questions
- Score: 10/10
- Incorrect questions: none
- Missed domains: none

## What I would do differently
I would write the invalid-input tests for both sides - the line and the transaction - from the start, not only for the line.

## Reflection
- What I learned: I learned to read enough TypeScript to judge code I did not write - object shapes, unions, optional fields and typed functions - and that the spec and failing tests, not the code, are what say whether the work is right. The awkward cases taught me the most: a refund has the opposite sign, a split payment is several transactions for one line, and two equal candidates must be reported, never guessed. I also learned that a review with a checklist catches what passing tests cannot.
- What was hard and how I got past it: writing the awkward cases precisely was hard, because each one forced a rule to become exact; writing them as tests first made the code's job small. Setting the folder up to run tests was fiddly until I linked the existing dependencies instead of installing anything. The hardest moment was the review: my code passed every test, and the gap - transaction dates were never validated - was only visible by reading it against the spec. I added the failing test, fixed it, and the suite went from 11 to 12 green.
- What I will learn next on my own: I will keep reading the tiny worker's loop and adapters until I can explain every line, and I will carry the spec-then-tests habit into the next step.
