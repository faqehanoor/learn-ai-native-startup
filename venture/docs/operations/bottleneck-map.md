# Bottleneck map

**Drafted:** 2026-12-29 from `venture/docs/operations/founder-audit.md`, `cadence.md`, `bug-triage.md`, and decision log.  
**Status:** DRAFT for founder confirmation. Frequencies/costs are rough estimates from the confirmed 2-week log; items marked TO CONFIRM need founder confirmation. No customer/personal data.

This map lists what still waits for the founder and what a week without the founder would stall.

## The map (ranked by cost of a week's stall)

| # | What waits for you | How often (est.) | What it blocks | What a week away would stall | Cost of a week's stall (rank reason) | Hand to a worker? (draft) |
|---|---|---:|---|---|---|---|
| 1 | **Send approval for outreach batches / any external message** | Per batch (1-2x/week) | Outreach experiments, follow-ups, new conversations | No outreach goes out; experiment 02/03 never progress; channel evidence stalls | **High** — blocks learning on the only active channel (0 pilots/paying). Safety rule requires founder approval. | Partly: worker drafts/checks batch; founder approves send (keep approval). |
| 2 | **Bug/issue triage and accept-risk decision (S1/S2)** | Unclear / as happens (`[CONFIRM/EDIT]` in log) | Fixes, containment, customer trust | A real S1 (cross-tenant/data leak) or blocking bug could sit unresolved; wrong action risks harm | **High** — cross-tenant leak is top severity; delay can cause harm. First-sort can be rule-driven. | Yes for first-sort: triage worker applies bug-triage tree; escalates S1/S2 to named role immediately. |
| 3 | **Replies to interested prospects / demo scheduling / commitments** | As replies arrive (~1 hr in log) | Pilot/demo progress, conversion | Interested prospects wait; momentum lost; Call->Pilot stays 0 | **High** — directly blocks conversion (current biggest funnel drop). | Partly: worker schedules/answers routine FAQs by template; founder handles commitments/pilot terms. |
| 4 | **Weekly metrics/funnel review and number-pull** | Weekly (~0.5 hr) | Visibility into channel/cost/ops; decisions delayed | Numbers not reviewed; threshold breaches unnoticed; planning uses stale info | **Medium** — slows decisions but brief can be automated. | **Yes (candidate 1):** weekly metrics brief worker runs on schedule and delivers summary; founder reads exceptions. |
| 5 | **Routine support/how-to questions** | Unclear (`[CONFIRM/EDIT]`) | Customer/user progress | Questions queue up; pilot/user stalls | **Medium** — depends on volume (currently low/unknown). | **Yes (candidate 2):** support-triage worker answers from approved help content; escalates unknowns/high-stakes to founder. |
| 6 | **Tracker status updates / reply-review reminders** | Few times/week (~0.5 hr) | Follow-up timing, funnel accuracy | Follow-ups missed or mistimed; data becomes stale | **Medium/Low** — hurts experiment quality. | Yes: reminder/draft worker + rule; founder confirms sensitive cases. |
| 7 | **Pricing/offer decision** | Occasional (~0.5 hr) | Offers, pilot terms | New commitments paused; but no active paying pipeline now | **Medium (latent)** — becomes high once prospects ask for paid pilot. | No: founder-only. Rule: review only when evidence threshold met. |
| 8 | **Channel/experiment strategy decision** | Weekly/biweekly | Which experiment runs next | Experiments drift without decision; evidence stays thin | **Medium** — but can wait a week if plan exists. | No for decision; yes for drafting comparison. |
| 9 | **Step/product planning and doc review** | Few times/week (~0.5-1 hr) | Next build step | Progress slows, but no customer harm | **Low/Medium** — internal. | Partly: co-founder drafts; founder decides. |
| 10 | **Practice/reflection/learning** | Per step | Submission quality | No customer impact; only founder progress | **Low** — internal. | No. |

## Two operations to hand over first (recommendation)

- **Operation 1: Weekly metrics brief / numbers reporting.** Frequent (weekly), documented, clear inputs/outputs, low risk, reversible. Already built in code (`src/operations/weekly-brief.ts`) with tests; needs configured delivery. Frees founder from manual number-pull.
- **Operation 2: Support triage + routine question/bug first-sort.** Frequent when active, clear rules exist (`bug-triage.md`, approved help content rule), escalation path definable. Cross-tenant/S1 always escalates immediately to founder (named role). Frees founder from first-response bottleneck.

**Why not the others first:** Outreach send approval and pricing/pilot commitments are high-risk founder decisions (must keep human approval). Prospect demo/commitment calls need founder trust until a written qualification rule exists. Tracker updates are easy but lower impact than the weekly brief and triage.

## Automation ladder (draft)

| Item | Ladder level | Person at judgement/irreversible step? |
|---|---|---|
| Weekly metrics brief | AI does it alone on schedule (with escalation on missing/broken source) | Yes — founder acts on exceptions |
| Support/bug first-sort | AI does work + routes; person reviews/decides S1/S2/commitments | Yes — S1/cross-tenant/refunds/commitments escalate |
| Outreach batch draft | AI drafts, person approves send | Yes — founder approves every batch |
| Pricing/pilot terms | Manual / founder-only | Yes |

## Notes / TO CONFIRM (founder)
- Frequencies are rough from one confirmed 2-week log; confirm with real records.
- “Support question handling” and “bug/issue triage” were `[CONFIRM/EDIT]` rows in the audit — confirm actual frequency/impact.
- Renewal tracking has no real data yet (no customers/renewals) — not included as an active bottleneck.
- No customer or personal data included.

## Done when (self-check)
- [x] Items from founder-audit mapped (draft)
- [x] Each row says what a week away would stall
- [x] Ranked by cost of a week's stall
- [x] Two operations chosen with reason
- [ ] Founder confirms/edits every row and the two choices
