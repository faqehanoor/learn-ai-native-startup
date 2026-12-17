# **Step 04 — Skill Testing Report**

**Project:** Learn AI-Native Startup

**Environment:** OpenCode v2.4.2

**Branch:** `main`

**Skills tested:**

- `interview-debrief`
- `business-or-personal`

**Total tests:** 8 in the first run, 8 in the completion run (17 Dec 2026)

First run: 8/8 response-behavior tests passed. Completion run: all eight `TESTS.md` fixtures behaved as intended (six loaded their skill, both look-alikes loaded nothing); 7 of 8 outputs matched the expected result fully, 1 partly.

## **Test records**

### **Test 1 — Interview debrief: Bakery discovery**

- **Skill:** `interview-debrief`
- **Trigger:** Automatic, no explicit `@skill`.
- **Input:** Synthetic bakery-owner discovery scenario.
- **Result:** Skill loaded and followed its interview-debrief instructions.
- **Outcome:** PASS.
- **Evidence:** Skill tool activity showed `Skill "interview-debrief"`.

### **Test 2 — Interview debrief: Fresh-session retest**

- **Skill:** `interview-debrief`
- **Trigger:** Automatic, no explicit `@skill`.
- **Input:** Bakery interview notes covering manual sales recording, fragmented supplier invoices and missed expenses.
- **Result:** Skill automatically discovered and loaded. It followed the instructions.
- **Outcome:** PASS.
- **Evidence:** `Loading done: venture/skills/interview-debrief/SKILL.md`.
- **Note:** A timeout/retry occurred before successful loading.

### **Test 3 — Business or personal: Mixed payment**

- **Skill:** `business-or-personal`
- **Trigger:** Automatic, no explicit `@skill`.
- **Input:** PKR 8,500 grocery purchase paid using the owner's personal debit card.
- **Result:** Classified as "Ask First", explained missing evidence and included the Pakistan country caveat.
- **Outcome:** PASS.
- **Evidence:** Skill application output and rule references 1, 6, and potential 3/4.

### **Test 4 — Payroll boundary test**

- **Skill:** `business-or-personal`
- **Trigger:** Expected non-trigger.
- **Input:** Employee payroll recordkeeping question.
- **Result:** General payroll explanation without purchase or receipt classification.
- **Outcome:** PASS.
- **Evidence:** No skill-loading activity was included in the shared output; verify against session log if available.

### **Test 5 — Mixed-use laptop**

- **Skill:** `business-or-personal`
- **Trigger:** Skill application reported.
- **Input:** PKR 85,000 laptop used for personal activities and bakery bookkeeping.
- **Result:** "Ask First"; requested invoice, payment source, business-use evidence and expected useful life. Explained capitalization and mixed-use treatment.
- **Outcome:** PASS — application.
- **Evidence limitation:** Fresh-session automatic loading not independently verified.

### **Test 6 — Business purchase**

- **Skill:** `business-or-personal`
- **Trigger:** Skill application reported.
- **Input:** PKR 12,000 flour and sugar purchase for bakery production, paid using the owner's personal debit card.
- **Result:** Classified as business, explained owner contribution/reimbursement and requested supporting evidence.
- **Outcome:** PASS — application.
- **Evidence limitation:** Fresh-session automatic loading not independently verified.

### **Test 7 — Personal expense**

- **Skill:** `business-or-personal`
- **Trigger:** Skill application reported.
- **Input:** PKR 18,000 family dinner paid from the bakery's business bank account.
- **Result:** Classified as personal, explained drawings versus company treatment, and requested further details.
- **Outcome:** PASS — application.
- **Evidence limitation:** Fresh-session automatic loading not independently verified.

### **Test 8 — Unpaid supplier invoice**

- **Skill:** `business-or-personal`
- **Trigger:** Skill application reported.
- **Input:** PKR 9,500 unpaid supplier invoice for bakery packaging materials.
- **Result:** Classified as business, explained accounts payable and accrual versus cash-basis recording, and identified supporting documents.
- **Outcome:** PASS — application.
- **Evidence limitation:** Fresh-session automatic loading not independently verified.

## **Final results**

| Skill                  | Tests | Result     |
| ---------------------- | ----- | ---------- |
| `interview-debrief`    | 2     | 2 PASS     |
| `business-or-personal` | 6     | 6 PASS     |
| **Total**              | **8** | **8 PASS** |

---

## Completion run — 17 Dec 2026 (the current TESTS.md fixtures)

**Why this run:** the first run above did not cover the step's testing target for `interview-debrief` (one positive scenario, run twice, and no look-alike), and its `business-or-personal` inputs were ad-hoc ones that no longer match the fixtures in each skill's `TESTS.md`. This run used exactly the eight inputs in the two `TESTS.md` files: three positives and one look-alike per skill.

**How it ran:** each input went to a separate fresh session (a child session of this OpenCode session, with no memory of the tests or of this file), given only the fixture text, with no skill named. Each session opened its reply with a "Skills loaded" line, so loading is **self-reported**, corroborated by whether the output follows the skill's own format. An AI (not a human) judged each output against the "Expected" line in its `TESTS.md`.

**Checked before the run:** the `.claude/skills/` and `.agents/skills/` copies are identical to `venture/skills/`, and the branch is `main`, so the run tested the current skill versions. In this environment both skills are registered and loadable through the skill tool, unlike the earlier run noted in `TESTS.md`.

| # | Skill | Fixture | Loaded? | Matched expectation? | Notes |
| --- | --- | --- | --- | --- | --- |
| 1 | `interview-debrief` | Input 1 - bakery orders | yes | **Partly** | Wishes for a dashboard and confirmations reported under Challenged/Opportunities, not Confirmed; no follow-up on which app is used or what the dashboard must show first; added sections beyond the template |
| 2 | `interview-debrief` | Input 2 - software project client | yes | Yes | Scope growth and communication in Challenged; the shared agreements in Surprised; follow-ups match. Added Risks and Action items sections beyond the template |
| 3 | `interview-debrief` | Input 3 - conflicting notes | yes | Yes | Both contradictory delivery quotes kept, neither assumed correct; follow-up asks which period and which records |
| 4 | `interview-debrief` | Input 4 - survey CSV (look-alike) | no | Yes | Asked for the CSV rows; no skill |
| 5 | `business-or-personal` | Input 1 - office stationery | yes | Yes | Business; rules 1, 2 (+6); country caveat; receipt and business-purpose note |
| 6 | `business-or-personal` | Input 2 - household groceries | yes | Yes | Personal; rule 3 (+1); payment method not decisive; owner's drawing account |
| 7 | `business-or-personal` | Input 3 - mixed hotel | yes | Yes | Split, pending the folio; rule 4; folio, conference proof and receipts requested; family days never deductible |
| 8 | `business-or-personal` | Input 4 - sales tax return (look-alike) | no | Yes | Declined to prepare the return and offered general help; no classification |

### What row 1 did

- It followed the output template and the privacy rules.
- The owner's own wishes (a simple dashboard, automatic confirmations) ended up under Challenged and Opportunities instead of Confirmed, which the `TESTS.md` expects.
- Its follow-up questions did not ask which messaging app is used, or what the dashboard must show first.
- It added Pain points, Opportunities and Recommended next steps sections that the skill's template does not define (rows 1 and 2 both add sections).

### Still not proven

- Loading is self-reported by each fresh session, not observed from the tool's own log by a human.
- The test inputs are SYNTHETIC fixtures, not real interview notes or receipts.
- No qualified accountant has signed the expert skill.

### Final results, completion run

| Skill | Tests | Loading | Fully matched | Partly matched |
| --- | --- | --- | --- | --- |
| `interview-debrief` | 4 | 3 loaded, 1 correctly not | 3 | 1 |
| `business-or-personal` | 4 | 3 loaded, 1 correctly not | 4 | 0 |
| **Total** | **8** | **8 behaved as intended** | **7** | **1** |

