# Case drill 4.6: The Three Governed Records

**Domain 4: Building Universal AI Applications** · **Objective 4.6: The Three Governed Records**

Paw Relay builds an AI worker for independent veterinary clinics. When a pet owner asks for a repeat prescription, the worker checks the clinic's approved refill rules, records the matter in its case file and asks the pharmacy through its governed door to the clinic's records. The worker never calls the pharmacy directly, and the clinic's lead vet approves every refill rule. Twelve clinics are in the paid pilot, handling about forty refills a week, and the founder is preparing to add a second pharmacy gateway. On a Thursday evening the first gateway is slow. The clinic's lead vet asks the founder whether the refill for one dog, Biscuit, went through once, because she will pause the rollout if the pilot cannot answer that from its records. The gateway offers no status feed, only a lookup by request key. The founder opens the matter log.

**Exhibit: the matter log the founder opens (matter M-431)**

| Time (UTC) | Record | Entry |
| --- | --- | --- |
| 18:02 | Case file (SSoR), matter M-431 | Correction appended: weight 14.0 kg superseded by 12.5 kg from the clinic's scale; the earlier entry is kept |
| 18:03 | KSoR | Refill rule v3.1, approved by the clinic's lead vet: repeat prescriptions up to 30 days; check weight band |
| 18:03 | DSoR decision | Role `vet_tech`; authority re-checked in the database; rule v3.1; evidence attached |
| 18:04 | DSoR action `request_refill` | Sent to the pharmacy gateway with idempotency key `M-431-refill-1`; no reply after 25 seconds (timeout) |
| 18:05 | Case file, matter M-431 | Entry: "Refill requested." The DSoR retries `request_refill` with a new idempotency key `M-431-refill-2` |
| 18:06 | DSoR evidence | Gateway acknowledges `M-431-refill-2`, receipt 88-1021 |

What is wrong, and what should the founder do?

## Your diagnosis

_Write your diagnosis here, on your own, before you open the sealed answer._

<!-- FOUNDER'S DIAGNOSIS: write below this line. Do not open the answer file until you have finished. -->

---

**Sealed answer (open only after you have written your diagnosis):** [case-4.6-answer.md](answers/case-4.6-answer.md)
