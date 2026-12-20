# Step 24: Security Review Before Any User

**Done when (drafted with my AI, confirm it is yours):** `security-review.md` has a threat model covering the messaging channel, findings in all five areas each fixed with a test or accepted in writing with a date, a Promptfoo red-team run against staging recorded as findings and passing on the fixed product, a person's review of sign-in, secrets and data handling, and `privacy-notice.md` and `pilot-terms.md` written with the lawyer note; Defence 3 recorded.

## What I did (with my AI, 20 Dec 2026)

- Read every attack surface myself (tenant module, role table, approval links and their re-check, WhatsApp webhook, bank webhook, receipt path, MCP sign-in and demo key, hidden screen tools, confirmation sealing) before letting the AI's pass near it.
- The AI first pass and my own pass found five real issues; all five are fixed with a test that failed first (see `security-review.md` section 2):
  - **F1 (High):** the door's idempotency claim was check-then-act and ran before the approval control, so two concurrent copies could both post, and a refused-then-approved post became a false replay. Now the controls run first, the claim reserves atomically, and an unfinished claim is `OUTCOME_UNKNOWN`.
  - **F2 (High):** stored XSS through JSON embedded in the review screen's script block. Now escaped with `jsonForScript`.
  - **F3 (Medium):** WhatsApp duplicate handling was check-then-act. Now one atomic `claimMessage`.
  - **F4 (Medium):** the signed bank webhook body was used without validation. Now a strict schema.
  - **F5 (Low):** the confirmation code told an unknown code from someone else's (an oracle). Now one message.
- Six findings accepted in writing with a reason and a revisit date; the rest checked and recorded sound.
- `npm audit`: 0 vulnerabilities. A scan of `venture/` for key-shaped strings: none.
- `venture/docs/security-review.md` sections 1 to 3; `evals/redteam/promptfooconfig.yaml` prepared; `privacy-notice.md` and `pilot-terms.md` drafted from `data-permission.md`, each saying a lawyer should read it first.

## What is not proven yet

- The Promptfoo red-team run has not run: it needs staging deployed and a model key.
- No person has reviewed the sign-in, secrets and data-handling code (section 4 is empty).
- Defence 3 has not been recorded.

## NEEDS HUMAN (exactly what I must do)

1. Run the red-team config against staging as a made-up company (cost estimate first); add every failure to section 2 as a finding.
2. Ask a person who knows security to review the sign-in, secrets and data-handling code; record who (by role) and what they found in section 4, then sign off the review.
3. Fill in the provider list and the retention periods in the privacy notice and pilot terms; have a lawyer read both.
4. Record Defence 3 (up to five minutes) and put the link at the top of this file.
5. Practice questions; commit, tag `step-24-done`, push.

## Gilsdorf rounds

- **Round 1 (my AI's review of this step's work): 9/10.** Strong: two High findings were real and are fixed with tests (the idempotency ordering bug would have double-posted at concurrency), accepted risks are written and dated, and no key-shaped string exists in the repo. Below 10: the automated attack run and the human review are still missing.

## Practice questions

Pending: to be answered on my own.

## Reflection

Pending: three lines in my own words.
