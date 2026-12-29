# Subprocessors

Drafted with my AI (29 Dec 2026). Every company that processes customer data for Ledger Desk, what it sees, where, and under what terms. This list is a draft: **no data-processing agreement has been signed yet**, and each row's status says so. Links go to each company's own documentation. Product stores are in `venture/product/docs/stores.md`.

**This is preparation, not a certification.** Ledger Desk holds no certificate; a provider's certifications are theirs, not ours.

A **subprocessor** is a company that processes our customers' data on our behalf. The customer is the controller; Ledger Desk is the processor; these are the next layer down.

## The list

| Company | Service we use | What it sees | Where | Their terms and documentation | Status |
| --- | --- | --- | --- | --- | --- |
| **Cloudflare, Inc.** | Workers, Durable Objects, Workflows, Queues, R2, AI Gateway, and (when deployed) **Container host** used to run the privacy filter | Requests/runtime state, stored conversations/workflow state, receipt files in R2, logs (company/tool/correlation id; no content intended), AI Gateway metadata/bodies if logging enabled (should be off), and privacy-filter input text inside the container when that control runs on Cloudflare infrastructure | Cloudflare global network. Data-localization options exist but are **not configured**; region to confirm. | [Cloudflare Trust Hub](https://www.cloudflare.com/trust-hub/); [compliance resources](https://www.cloudflare.com/trust-hub/compliance-resources/) | **No DPA signed. GAP.** Account/plan settings to confirm. |
| **Neon** (Databricks) | Serverless Postgres (all structured records in `stores.md`) | All structured customer records (books, case/door records, usage, audit, placeholder mappings, search tables etc.); no receipt images (R2) | AWS `ap-southeast-1` (Singapore) per founder decision; confirm still current. | [Neon security and compliance](https://neon.com/security) | **No DPA signed. GAP.** |
| **Google LLC** (Gemini) | Model provider used by worker adapter today (recorded decision) | Prompts/outputs routed to it (customer text needed for the job) | Google infrastructure; region to confirm. | [Google Privacy Policy](https://policies.google.com/privacy); Gemini API terms/data-use settings **to confirm/link** | **No DPA signed. GAP.** Data-use/training/retention settings unconfirmed. |
| **OpenRouter, Inc.** | Model routing used in evaluation/comparison runs | Prompts/outputs of those calls and routed provider | US (per policy) / to confirm. | [OpenRouter privacy policy](https://openrouter.ai/privacy) | **No DPA signed. GAP.** Eval use so far; not intended for customer data. |
| **Anthropic PBC** | Model provider key present for comparison/eval | Prompts/outputs of calls if used | Anthropic infrastructure; region to confirm. | [Anthropic Trust Center](https://trust.anthropic.com/) | **No DPA signed. GAP.** Not used for customer data yet. |
| **OpenAI** | No product API calls. OpenAI Privacy Filter model weights are used, but the filter runs on **our own infrastructure** (local/container). No customer text is sent to OpenAI. | Nothing (no API/data sent). | N/A | [OpenAI Trust Portal](https://trust.openai.com/) | **Not a subprocessor today.** Becomes one only if we call OpenAI APIs. |
| **Meta Platforms, Inc.** (WhatsApp) | Messaging channel (WhatsApp Cloud API) | Message text, phone numbers, media sent/received on WhatsApp | Meta infrastructure; region to confirm. | [WhatsApp Business terms](https://www.whatsapp.com/legal/business-terms/) | **No DPA signed. GAP.** Business verification pending. |
| **Stripe, Inc.** | Payments (planned, not processing yet) | Payment/billing details if enabled; card numbers handled by Stripe | Stripe infrastructure. | [Stripe DPA](https://stripe.com/legal/dpa) | **Planned. GAP until enabled/signed.** |
| **Expert reviewer** (person/firm, if engaged) | Reviews close / signs off | Records needed for review | TBD | N/A | **GAP.** Needs least-privilege access and DPA/contract if firm. |

## Not subprocessors (and why)

- **Claude/ChatGPT as customer hosts:** customer uses their own host account; host processes what customer types and tool returns. Customer-provider relationship, not ours (confirm with counsel).
- **Hugging Face:** model weights download/build-time only; no customer data sent.
- **GitHub:** source code only; no customer data.
- **Panaversity/academy:** no customer data.

## What is not done yet

- No DPA signed with any listed company (**GAP**).
- Provider data-use/retention/logging settings not confirmed/recorded (**GAP**).
- Regions/data-localization not fully confirmed (**GAP**).
- Privacy notice promise to disclose which provider saw a document is not implemented (**GAP**).
- Counsel review of host/subprocessor classification (**GAP**).

## Keeping it current

Updated with each release; deploy checklist (`venture/product/docs/deploy.md`) asks whether a change affects this list, the security page, or the questionnaire.
