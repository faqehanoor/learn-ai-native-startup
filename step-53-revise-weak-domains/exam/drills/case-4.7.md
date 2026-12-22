# Case drill 4.7: Multi-Tenant Data on Neon and Better Auth

**Domain 4: Building Universal AI Applications** · **Objective 4.7: Multi-Tenant Data on Neon and Better Auth**

SiteNote builds an AI worker for small construction firms. Site supervisors send photos and voice notes from site; the worker turns them into dated safety observations, stores the photos in R2 and emails a weekly report to the firm's owner. Each construction firm is a customer company with its own supervisors, and no firm may see another's sites. One firm is live in a paid pilot, and the founder plans to invite a second, a forty-person roofing contractor, on Monday. Before sending the invitation, the founder reads the contract developer's memo on how multi-tenancy was built and checks it against what the academy taught about customer doors and multi-tenant data on Neon. Her question is narrow: if the code ever forgot a filter, would the database still keep the roofing firm's observations out of the first firm's weekly report?

**Exhibit: excerpt from the contract developer's memo, "Multi-tenant check before firm two"**

| Area | What was built |
| --- | --- |
| Sign-in | Better Auth with the organization plugin: each construction firm is an organization, with `owner`, `supervisor` and `viewer` roles and email invitations |
| Tenant module | One function resolves the user, company and role once per request from the signed-in session. No tool or route takes a company ID; the company always comes from the session |
| Neon records | Row-level security is enabled on every shared table. The Worker connects with the `sitenote_owner` role, which owns the tables, so the same connection can run migrations. The tenant module sets the company per transaction with `set_config` |
| Photos in R2 | Each object key starts with the company ID; reads go through the tenant module; the test that requests another firm's key is refused |
| Tests | A cross-tenant test with two made-up firms, "Northgate Build" and "Falcon Scaffolding" (seeded with an invitation address at the reserved `.example` domain), tries to read Northgate's safety report as a Falcon user. It passes in CI |

What is wrong, and what should the founder do?

## Your diagnosis

_Write your diagnosis here, on your own, before you open the sealed answer._

<!-- FOUNDER'S DIAGNOSIS: write below this line. Do not open the answer file until you have finished. -->

---

**Sealed answer (open only after you have written your diagnosis):** [case-4.7-answer.md](answers/case-4.7-answer.md)
