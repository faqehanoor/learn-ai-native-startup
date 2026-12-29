# Growth loops and platform risk

**Drafted:** 2026-12-29 (from repo evidence only). **Founder guess not found in `step-45-your-moat/NOTES.md` — founder must add/confirm.** No real usage data, no pilots, no paying customers.

## Sources
- `venture/docs/funnel.md`, `venture/docs/channel.md` (exp-01 partial; 0 pilots/paying)
- `venture/docs/integration-audit.md` (no customer-built integrations)
- `venture/docs/unit-economics.md` (no CAC/LTV/payback)
- `venture/docs/outreach.md`, `venture/evidence/channel/*`
- Product code (webhook/events/usage) exists; not deployed/used by real customers.

## Founder guess (TO CONFIRM — write in NOTES.md first)
- **Loop I believe drives growth:** _TO CONFIRM (founder)._ Draft candidate: accountant/referrer sees a review-ready monthly close and refers another shop owner.
- **Platform I would least like to lose:** _TO CONFIRM (founder)._ Draft candidate: WhatsApp (owner communication channel) / Meta messaging access.

---

## Part 1 — Growth loops and network effects

| Loop (claimed?) | Steps | Measure that shows it turning | Value today (from data) | Honest status |
|---|---|---|---|---|
| Referral loop: accountant receives “month ready to sign” webhook and brings other clients | Close delivered -> accountant reviews -> accountant refers another owner -> new pilot | % new customers referred by existing customers/accountants; referred pilots/month | **0** (no customers, no webhook in use, no referrals) | **No loop yet.** Hypothesis only. |
| Correction loop: each correction makes next close better for that customer | Owner/reviewer corrects -> correction recorded as experience -> candidate lesson gated -> better next close | correction rate down over time; verified autonomy up (per company) | **0 measured.** Learning pipeline code exists; no real corrections/experience data. | **No loop yet.** Code exists, no evidence. |
| Directory/distribution loop: usage lifts listing | More users -> better reviews/ranking -> more installs | installs/views/conversions from directory | **0.** No directory listing live. | **No loop yet.** |
| Network effect (cross-customer) | More customers make product more valuable to each customer | retention/conversion improves with cohort size | **0 customers.** | **No network effect.** A learning advantage would count only for data customers allowed (per-company); never pooling one company’s records with another’s. |

**Plain conclusion:** No growth loop or network effect is evidenced today. The only measured acquisition signal is exp-01 replies/conversations (engagement), not conversion.

---

## Part 2 — Platform cut-off test

### Biggest distribution platform (candidate): WhatsApp / Meta messaging (TO CONFIRM)
(Alternative candidate: AI app directory/Claude-ChatGPT host — none live.)

**1. Can the product still run?** Partly in code. Core worker/MCP/close logic exists in repo; WhatsApp is a channel adapter. Direct web/MCP channel could still run if deployed. But no production deployment evidence exists.

**2. Can we legally reach our customers?** **Unknown / not owned.** No customer contact list owned in product; no billing relationship; no pilot customers. Outreach contacts are outside repo (founder-controlled). Platform terms/consent rules for WhatsApp/Meta not verified here (legal check needed).

**3. What share of revenue would survive after 30 and 90 days?** **0% / 0%** (no revenue). Hypothetical future: depends on share of customers acquired/served via that platform — currently unmeasured.

**4. First-week plan if cut off (draft)**
- Stop sending via cut-off platform; notify affected users via owned channel (email/direct) if available.
- Route work to direct channel (MCP/web/manual) for made-up/real affected company.
- Export/capture any permitted contact/consent records from founder-controlled sources (not repo).
- Record incident, customer impact, and next channel experiment.

### Rehearsal (staging) — required by step
**Not executed.** No staging environment/platform switch evidence in repo. To rehearse: switch platform off for one made-up company in staging and run its work end-to-end through direct channel; record what broke. 

**What would likely break (hypothesis, not rehearsal):** WhatsApp intake/notifications unavailable; approval links still work if web channel deployed; owner would need direct/MCP channel; no confirmed fallback contact path.

### Main model provider cut-off (same test)
**Not executed.** Edge-case suite has not been run on a second qualified model (and no model keys configured here). Risk: results may depend on one provider/model.

## Honest bottom line
No loops, no network effect, no revenue-at-risk measurement (because no revenue), and no cut-off rehearsal executed. This document is a baseline to turn into evidence once pilots and staging rehearsals exist.