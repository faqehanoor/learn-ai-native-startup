# Founder time audit (2 weeks)

**Period:** 2 weeks (Day 1–Day 14)  
**Source:** founder-confirmed anonymized log (confirmed in chat, 2026-12-29). No real names, contact details, or customer data.  
**Note:** Founder confirmed/updated the Day 7, 8, 10, 12, and 13 entries on 2026-12-29 (anonymized).

## Raw log (as confirmed)

| Day | What I handled | Approx time | Notes (anonymized) |
|---|---|---:|---|
| Day 1 | Reviewed step-41 channel evidence and confirmed channel choice (outbound DMs, provisional) | 1.0 hr | Decision/log review only |
| Day 1 | Drafted/confirmed 3 outreach experiment plans (hypotheses, success numbers, timing) | 1.5 hr | `experiment-01..03` plans |
| Day 2 | Set up outreach templates, max-2 follow-up cadence, and approval rule | 1.0 hr | No messages sent |
| Day 2 | Set up Git-safe tracker (IDs/segment/status only) and schedule option (cron draft) | 1.0 hr | Contact details kept outside repo |
| Day 3 | Prepared/approved outreach batch draft process (no sending) | 0.5 hr | Approval gate |
| Day 3 | Ran outreach experiment 01 tracking (founder-reported summary recorded) | 1.0 hr | 20 sent / 10 replies / 5 meaningful conversations / 1 demo interest; no pilot commitment (per your record) |
| Day 4 | Updated funnel/CAC inputs and wrote funnel summary | 0.5 hr | 3 hrs total outreach time; PKR 3,560/hr; PKR 0 spend |
| Day 5 | Answered step-41 practice questions and wrote NOTES/reflection | 0.5 hr | |
| Day 6 | Reviewed product/venture docs for next-step planning (unit economics, decision log) | 0.5 hr | |
| Day 7 | Checked outreach tracker and reviewed reply statuses | 0.5 hr | IDs only; no personal details |
| Day 8 | Reviewed interested-prospect responses and prepared follow-up messages | 1.0 hr | No personal details in repo; no messages sent automatically |
| Day 9 | Reviewed weekly numbers manually (funnel/usage/cost docs) | 0.5 hr | Manual |
| Day 10 | Reviewed a customer/support question and drafted a response | 0.5 hr | No personal details in repo |
| Day 11 | Step-42 planning: read step requirements and gathered needed inputs | 0.5 hr | |
| Day 12 | Reviewed a reported product issue and considered a fix | 0.5 hr | |
| Day 13 | Reviewed proposed monthly pricing and offer structure | 0.5 hr | |
| Day 14 | Founder admin/planning (next actions) | 0.5 hr | |

**Total:** 12.5 hours (approx).

## Sort: automate / delegate / founder-only

| Log item | Sort | Reason | What to do / how |
|---|---|---|---|
| Day 1 — Reviewed channel evidence and confirmed channel choice | Founder-only | Channel is a strategic bet with real cost/risk; evidence is thin and the decision changes acquisition. | Keep founder-owned. Rule: record choice + evidence + date in `venture/docs/decision-log.md` before scaling outreach. |
| Day 1 — Drafted/confirmed 3 outreach experiment plans | Automate (draft) + Founder-only (confirm) | Drafting structure is repeatable; hypotheses/success numbers are founder decisions. | **Automate:** a scheduled Claude task/worker drafts experiment plan templates from the chosen channel and prior results (rule: include hypothesis, action, confirm/refute number, time). Founder confirms before run. |
| Day 2 — Set up outreach templates, follow-up cadence, approval rule | Automate (enforce) + Founder-only (approve wording) | Cadence/limits are rules; wording affects trust/compliance. | **Automate:** rule in outreach config/code: max 2 follow-ups, Day 0/3/7, auto-stop on “stop/no”. Templates versioned in repo; founder approves template changes. |
| Day 2 — Set up Git-safe tracker and schedule option | Automate | Tracker format and draft schedule are mechanical. | **Automate:** Cron Trigger (or scheduled task) drafts next batch from `tracker.csv` (IDs/segment/status/date only). Rule: no contact details in Git; no auto-send. |
| Day 3 — Prepared/approved outreach batch draft process | Founder-only (approval) / Automate (draft) | Sending/contacting people carries compliance and reputation risk. | **Automate:** batch draft generation by schedule (`venture/product` cron draft). **Founder-only:** approve each batch before anything is sent (hard rule). |
| Day 3 — Ran outreach experiment 01 tracking (summary recorded) | Automate (capture) + Founder-only (interpretation) | Status counts can be computed; meaning/next decision needs judgment. | **Automate:** a small script/worker reads tracker CSV and computes counts by stage (rule: IDs only). Schedule weekly. Founder reviews and decides next experiment. |
| Day 4 — Updated funnel/CAC inputs and wrote funnel summary | Automate | Funnel math is deterministic from tracker + cost inputs. | **Automate:** weekly metrics brief job (Cron Trigger) reads tracker/usage/contribution inputs and writes/ships a summary; rule: no customer names, tenant-isolated reads. Founder supplies hours/rate/spend. |
| Day 5 — Answered practice questions and wrote NOTES/reflection | Founder-only | Learning/reflection is the founder’s evidence of judgment. | Keep founder-only. (Optional: practice-questions skill can quiz, but answers/reflection remain yours.) |
| Day 6 — Reviewed product/venture docs for next-step planning | Delegate (prep) + Founder-only (decision) | Gathering/summarizing is delegable; priorities are founder choices. | **Delegate/automate prep:** co-founder/worker produces a weekly “what changed + decisions needed” brief. Founder decides. |
| Day 7 - Checked outreach tracker and reviewed reply statuses | Automate (remind) / Delegate (update) | Routine status updates follow rules but need careful handling of contact data. | **Automate:** schedule reminder to review replies (Cron/scheduled task). **Delegate:** assistant/worker updates tracker statuses by ID using a written status rule; personal contact details stay outside repo. |
| Day 8 - Reviewed interested-prospect responses and prepared follow-up messages | Delegate (scheduling/drafting) + Founder-only (first fit call/commitments) | Drafting/scheduling is routine; qualification/commitments need founder judgment. | **Delegate:** scheduling and draft replies with approved templates/calendar rules. **Automate:** response templates + max-follow-up rule. Founder handles first meaningful fit/demo call and any commitment until a written qualification rule exists. |
| Day 9 — Reviewed weekly numbers manually | Automate | Manual number-pull is exactly what a scheduled brief replaces. | **Automate:** weekly metrics brief by Cron Trigger (Monday) from usage rows/contribution/funnel; threshold flags; delivered without founder starting it. |
| Day 10 - Reviewed a customer/support question and drafted a response | Automate (routine) + Delegate (edge cases) | Known questions can be answered from approved help content; novel/high-stakes cases need a person. | **Automate:** worker answers routine "how to" from approved help content; escalates unknowns (rule). **Delegate:** support queue owner for non-routine cases with escalation rules. |
| Day 11 — Step-42 planning/readiness | Founder-only (this pass) / Automate (checklist) | Direction matters, but checklist can be standardized. | **Automate:** a step-readiness checklist/script (work-checker style) that gathers required files/status. Founder confirms priorities. |
| Day 12 - Reviewed a reported product issue and considered a fix | Automate (triage) + Founder-only (severity/accept-risk) | Triage rules are writable; cross-tenant/security risk decisions need founder accountability. | **Automate:** bug-triage decision tree (severity/owner/SLA) as a rule; auto-label top severity for any cross-tenant leak. Founder decides accept-risk/ship-blocking calls. |
| Day 13 - Reviewed proposed monthly pricing and offer structure | Founder-only | Pricing/offer affects revenue, positioning, and promises. | Keep founder-only. Rule: any price/offer change requires a decision-log row with evidence and what would change it. |
| Day 14 — Founder admin/planning | Delegate (prep) + Founder-only (priorities) | Admin prep is repeatable; choosing what matters is not. | **Automate/delegate:** weekly agenda/brief generated from tracker + metrics + open decisions. Founder sets priorities. |

## Challenge to “founder-only” items (could a written rule handle it?)

| Item marked founder-only | Challenge | Written rule that could handle part of it | What must stay founder-only |
|---|---|---|---|
| Channel choice (Day 1) | The *comparison* can be rule-driven even if the choice isn’t. | Rule: do not scale a channel unless >=3 experiments run, funnel recorded, and CAC (cash + founder time at stated rate) is known; compare against contribution/LTV. | The final bet/priority when evidence is mixed. |
| Batch approval (Day 3) | Approval is a safety rule, but the “approve/no-go” checklist can be mechanical. | Rule: batch can be approved only if IDs are in tracker, template matches approved version, follow-up count <=2, no “stopped” contacts, and unsolicited-message check confirmed. | The actual send approval and any exception. |
| First fit/demo call & prospect replies (Day 8) | Not every reply needs the founder. | Rule: use approved templates for scheduling/FAQ; escalate to founder only if prospect asks for price commitment, custom scope, data handling promises, or pilot terms. | Commitments, pricing, scope promises, pilot terms. |
| Bug/issue triage (Day 12) | The first sort should not wait for the founder. | Rule: apply `bug-triage.md` tree; any cross-tenant/data leak = top severity, stop/contain first, founder notified. | Accept-risk decisions and customer-impacting trade-offs. |
| Pricing/offer review (Day 13) | The review trigger can be automatic. | Rule: review price only when evidence threshold met (X pilots/payments or CAC/payback known) and log options. | The pricing decision itself. |
| Practice/reflection (Day 5) | Could be skipped, but shouldn’t be delegated. | Rule: every step ends with reflection + decision-log entry before tag. | The reflection/judgment. |

## What I will do about each (next actions)

- **Automate now (step 42):** weekly metrics brief (Cron/schedule) from made-up/tested data sources; outreach batch draft remains draft-only with approval gate.
- **Automate next:** tracker-status count script; scheduled reply-review reminder; routine support answers from approved help content.
- **Delegate later (written rule first):** scheduling, tracker status updates, routine support triage.
- **Founder-only (keep):** channel bet, batch send approval, pricing/offer, pilot terms/commitments, Launch gate decision, cross-tenant risk accept/contain decisions.

## Evidence / honesty note

This audit is based on a founder-confirmed anonymized log (Day 7, 8, 10, 12, 13 confirmed/updated by founder on 2026-12-29). It contains no real names, contact details, or customer data.
