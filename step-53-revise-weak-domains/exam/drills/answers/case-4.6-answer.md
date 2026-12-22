# Sealed answer: case drill 4.6

**Objective 4.6: The Three Governed Records** · **Domain 4: Building Universal AI Applications**

## The flaw

When the first `request_refill` call timed out, the worker treated an unknown outcome as if the refill had been sent. It recorded "Refill requested" and retried the outside call under a new idempotency key (`M-431-refill-2`) instead of reusing `M-431-refill-1`. The first request may well have reached the pharmacy; the log cannot say that it did not. An unknown outcome was guessed, and the retry was not replay-safe.

## Why it matters

A timeout means the outcome is unknown, not that the call failed. With a new key, the pharmacy gateway can accept both requests as separate, so Biscuit's owner could receive two refill requests for the same prescription. The case file now says the refill was requested as a fact, so the clinic's lead vet, a later worker or a reviewer reading the matter later would trust a record that is not true. The pilot cannot honestly answer the vet's question from its records. This is the rule that an unknown outcome is reconciled, never guessed, and that side effects are replay-safe: the key is saved before the outside call and reused on every retry.

## The fix

1. Stop any further automatic retries for this matter and tell the clinic what happened.
2. Report the first attempt as unknown (`OUTCOME_UNKNOWN`), not success or failure, and reconcile it with the pharmacy using `M-431-refill-1`: the gateway offers a lookup by request key. If the first request went through, make sure the second is cancelled and no duplicate refill is dispensed.
3. Append a correction to the SSoR case file that supersedes the "Refill requested" entry; never edit or delete the entry.
4. In the governed door, save the idempotency key with `api.memo()` before the outside call and reuse that same key when retrying, so the gateway recognises a repeat. An outcome that still cannot be known stays unknown until reconciliation settles it, never the model's or the code's guess.
5. Add a test that makes the adapter time out after the side effect has happened, then checks that a retry sends the same idempotency key and that the outcome stays unknown until reconciled.

## The harmless detail

The weight correction at 18:02 looks like suspiciously conflicting data: two weights for one dog. It is the case file working as designed. The SSoR is append-only, so a correction is a new record that supersedes the earlier one, and both entries are kept so the history still shows how the matter got there. One weight, 12.5 kg from the clinic's scale, is current. This is not the flaw.

## Key concepts it rests on

- [Step 18: Build the Durable Worker](../../../../step-18-build-the-durable-worker/README.md#key-concepts) — **Idempotency key** ("saved with `api.memo()` before an outside call, so a repeated call is recognized"), **Replay-safe**, **Governed door (DSoR)**. Its build section says the door reports `OUTCOME_UNKNOWN`, never success or failure, when the outcome can't be known.
- [Step 19: Workers Delegate, Workflows Execute](../../../../step-19-workers-delegate-workflows-execute/README.md#key-concepts) — **Case file (SSoR)** (append-only; corrections supersede) and **Origin** (assigned by the server).
- [Step 17: Architecture, Scope and CLAUDE.md](../../../../step-17-architecture-scope-and-claude-md/README.md#key-concepts) — **KSoR, SSoR and DSoR**, **Governed door (DSoR)**.
