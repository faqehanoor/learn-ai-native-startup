# Step 19: Workers Delegate, Workflows Execute

**Done when (drafted with my AI, confirm it is yours):** my main business process runs as a Workflow with a stable id from company and period; the SSoR case file is append-only with server-assigned origins and two times; a signed web event is accepted once; an outbox is written with the change; a review waits inside the process; and a coordinator holds the budget, locks and a stop switch.

## What I did (with my AI, 19 Dec 2026)

- `src/workflow/monthly-close.ts`: the `MonthlyClose` process, ID `company:<companyId>:close:<yyyy-mm>`, saved steps (a step runs once), events that move it (owner answers, reviewer decision), a review that can time out into a clear state, and a rejection that sends it back.
- `src/workflow/webhook.ts`: signature checked first (HMAC), then accept-once by event id, then start the company's own process.
- `src/workflow/outbox.ts`: the event written in the same transaction as the change (rollback proven), and a consumer that accepts each event once.
- `src/workflow/coordinator.ts`: budget, a lock per company and period, and a stop switch that stops new steps while a running one finishes.
- The mechanism choices are in the decision log (conversation -> Durable Object; close -> Workflow; events -> outbox + Queue; schedule -> Cron; coordinator -> one DO per worker).
- Tests in `test/workflow.test.ts`: start twice = one process, events only, duplicate event ignored, review timeout, stop switch, cross-company event.

## What is not proven yet

- The product's own Workflow with Neon records has not run for real on the dev branch, no Queue, Cron Trigger or DLQ ran (outside the reduced scope), and there is no `workflow.png`. (The `monthly-close` Workflow itself did run live on staging - see the update below.)

## NEEDS HUMAN (exactly what I must do)

1. Run the product's own Workflow once for a made-up company on the dev branch (the `monthly-close` Workflow already ran live on staging), approve as the reviewer, and save the step history as `workflow.png`.
2. Commit, tag `step-19-done`, push (practice questions 12/12 and the reflection are done).

## Gilsdorf rounds

- **Round 1: 9/10.** Strong: the stable id, the saved steps, the signed-and-once webhook, the outbox and the stop switch each have a test. Below 10: nothing ran on Cloudflare.

## Practice questions

Practice: 12/12
Missed: none

## Update (19 Dec 2026): the MonthlyClose Workflow ran live

- Deployed `monthly-close` (binding `MONTHLY_CLOSE`) on `ledger-desk-staging`, version `67441391`, free plan, with `limits.steps: 24` and a 60-second approval wait.
- Live runs with the stable id: a duplicate start returned `created:false` (**no second instance**); an approved close **completed**; an unapproved one completed with `timedOut:true`; one was **terminated**; `instances describe` showed the steps and the waiting state; the instance list was emptied afterwards.
- Finding: the platform refuses `:` in an instance id (`instance.invalid_id`), so `company:<id>:close:<period>` maps to `company-<id>-close-<period>` (recorded in the decision log).
- **Still NOT done:** the product's own Workflow implementation with Neon records, `workflow.png`, and a Queue, Cron or DLQ (outside the approved reduced scope). Practice questions (12/12) and reflection: done.

## What I would do differently

Agar main dobara yeh step karti, to pehle acceptance criteria aur failure cases define karti, phir tests likhti aur uske baad controlled live run karti, taake problems implementation ke early stage par samne aa jayein.

## Reflection

- **What I learned:** pehle main Workflow, Durable Object, Queue aur Cron ko background tasks chalane ke different tareeqe samajhti thi, lekin ab mujhe samajh aaya hai ke har ek ka apna specific role hai: Workflow durable process ke liye, Durable Object coordination ke liye, Queue event delivery ke liye aur Cron scheduled work ke liye hota hai. Aha moment: stable ID sab se interesting concept tha, kyun ke company aur period se same Workflow ID banne par duplicate start harmless ho sakta hai.
- **What was hard and how I got past it:** sab se challenging part concepts ko sirf samajhna nahi, balkay unhein tests aur real execution ke through verify karna tha; maine code dobara review karke, tests ke results samajh kar aur documentation parh kar problems solve karne ki koshish ki. Live run mein `:` wali ID refuse hui to mujhe samajh aaya ke IDs aur inputs ko system ke expected format ke mutabiq validate karna zaroori hai; maine error ko ignore karne ke bajaye uski wajah samajhne par focus kiya.
- **What I will learn next on my own:** step 20 mein main sign-in, company isolation aur user roles ko samajhna chahti hoon, taake har customer ka data secure rahe aur sirf authorized users hi apni company ka data access kar saken. Main SSoR, case-file design aur Cloudflare Queues ke patterns ko bhi mazeed explore karna chahti hoon.
