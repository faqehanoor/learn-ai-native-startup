# Privacy filter evaluation

Draft, 20 Dec 2026. Updated 29 Dec 2026 with a real local model run (founder permission). How well the personal-data filter finds what it should, measured on our own field's text before we trust it. **The filter is a measured layer, never anonymization and never a guarantee.**

## Method

- **Corpus:** `src/privacy/eval.ts` generates 100 labelled cases, 20 each of the field's shapes: an owner's WhatsApp-style message, receipt text, a bank line, an invoice, and clean text with no personal data. Every personal value is made up and inserted by the generator, so its exact position is known. It includes Latin and Urdu-script person names, initials, business names that look like people's names (not personal data), Pakistani phone and national-id formats, IBANs, card-like groups, `example.invalid` emails and test-range secrets. Exported as `evals/privacy/corpus.jsonl` (100 cases).
- **Target customer/region formats reflected:** Pakistani names (Latin + Urdu script), PK mobile formats (`0300-0000001`, `+92 300 0000002`), PK IBAN (`PK00TEST...`), local account/card-like groupings, mixed Urdu/English messages.
- **Matching:** one-to-one, same label, and the detected span must cover at least half of the expected span. Misses are grouped by kind; every extra mark is listed.
- **Compared:** (A) fixed-format rules only, (B) OpenAI Privacy Filter model only (`openai/privacy-filter`, local CPU, `dtype: "q8"`, operating point **balanced / threshold 0.5**), (C) both merged (rules + model, union).
- **Run:** 29 Dec 2026, local Node 24/CPU (cached model). Runner: `privacy-filter/_run_eval_full.ts` (uses `src/privacy/eval.ts` scorer). Real model smoke test also passed (`privacy-filter/test/model.smoke.test.ts`, `MODEL=1`).

## Results (100 cases, 240 expected spans)

### A. Rules only (baseline)

140 detected.

| label | tp | false | missed | precision | recall |
| --- | ---: | ---: | ---: | ---: | ---: |
| private_person | 0 | 0 | 100 | - | 0 |
| private_email | 40 | 0 | 0 | 100 | 100 |
| private_phone | 40 | 0 | 0 | 100 | 100 |
| account_number | 40 | 0 | 0 | 100 | 100 |
| secret | 20 | 0 | 0 | 100 | 100 |

Misses by kind: person-latin 60, person-initials 20, person-urdu 20.

### B. OpenAI Privacy Filter model only (balanced, 0.5)

241 detected.

| label | tp | false | missed | precision | recall |
| --- | ---: | ---: | ---: | ---: | ---: |
| private_person | 74 | 22 | 26 | 77.1 | 74.0 |
| private_email | 39 | 7 | 1 | 84.8 | 97.5 |
| private_phone | 27 | 1 | 13 | 96.4 | 67.5 |
| private_date | 0 | 20 | 0 | 0 | - |
| account_number | 21 | 30 | 19 | 41.2 | 52.5 |
| secret | 0 | 0 | 20 | - | 0 |

Misses by kind: person-initials 20, secret 20, account 19, phone 13, person-urdu 4, person-latin 2, email 1.

### C. Rules + model merged (recommended baseline for wiring)

262 detected.

| label | tp | false | missed | precision | recall |
| --- | ---: | ---: | ---: | ---: | ---: |
| private_person | 74 | 22 | 26 | 77.1 | 74.0 |
| private_email | 40 | 6 | 0 | 87.0 | 100 |
| private_phone | 40 | 0 | 0 | 100 | 100 |
| private_date | 0 | 20 | 0 | 0 | - |
| account_number | 40 | 0 | 0 | 100 | 100 |
| secret | 20 | 0 | 0 | 100 | 100 |

Misses by kind: person-initials 20, person-urdu 4, person-latin 2.

## Every false mark (observed)

Model-only false marks (80): 20x `private_date` ("October" in messages), 22x `private_person` (business names like "Sana Pharmacy", "Hina Textiles", "Ayesha Fabrics" and "Bill/Bill to" tokens), 7x `private_email` ("Email" label / partial ".invalid"), 30x `account_number` (phone/secret fragments mislabeled as account numbers), 1x `private_phone`.

Both-merged false marks (48): keeps 20x `private_date` ("October") and 22x `private_person` business-name/Bill false marks, plus 6x `private_email` label-fragment marks; rules eliminate phone/account/secret false positives by covering fixed formats.

Full per-case list: `evals/privacy/report-balanced.md`. Raw JSON: `evals/privacy/results-balanced.json`.

## What this means (trade-off, no operating point chosen)

- **Rules are required for fixed formats.** On this corpus they give 100% precision/recall for email, phone, account number, and secret. The model alone missed secrets completely (0/20) and missed/mislabeled many phone/account values.
- **Model adds name recall but is imperfect.** Merged result finds 74/100 person-name spans (74% recall) but misses all initials (20/20) and some Urdu-script/Latin names (6). It also over-marks business names that look like people (22 false person marks) — the expected over-masking risk.
- **Over-masking risk is real:** "October" was repeatedly marked as `private_date`; some business names were marked as `private_person`. Masking dates/business names can hurt bookkeeping context unless preserved by flow policy.
- **Miss risk remains for names:** initials and some regional-script names are still missed at balanced (0.5). Lower threshold (broad) may catch more names but likely increases false marks; higher threshold (precise) may miss more. **No operating point was chosen.**
- **Operating point decision (founder must choose, per flow):** evaluate `precise` 0.7 / `balanced` 0.5 (measured) / `broad` 0.3 on this corpus before locking. Choose per flow based on miss-vs-over-mask cost (founder decision recorded 2026-12-29).

## Limits / not measured yet

- Only **balanced (0.5)** measured on the real model. Precise/broad not yet run.
- No staging Cloudflare Container measurement (Workers free plan). No measured container memory/cold-start/time-per-1,000-chars/cost-per-1,000-messages.
- Local CPU run; per-message latency/cost not benchmarked.
- Corpus is synthetic/made-up (100 cases). Real field text may differ.
- The filter is **not** anonymization/compliance. Rules+model reduce exposure but do not guarantee all personal data is found.

## Evidence files

- `evals/privacy/corpus.jsonl` — 100 synthetic labelled cases
- `evals/privacy/results-balanced.json` — raw measured results
- `evals/privacy/report-balanced.md` — generated report
- `src/privacy/eval.ts` — corpus generator + scorer
- `privacy-filter/src/filter.ts` — model loader/detect (span-offset fix applied 29 Dec 2026)
