---
name: business-or-personal
description: Classifies a purchase, receipt or bank line as a business expense, the owner's personal spending, a split, or "ask first", using an accountant's rules with a source for each. Use when a small business's purchase needs a category for the books. Do not use for sales tax, payroll or income-tax return preparation.
---

# Business or personal

A draft method for one decision: is this purchase a business expense or the
owner's personal spending? Every rule is a draft until the founder (or their expert)
verifies its source.

## Country caveat (say it every time)
Tax and accounting rules differ by country. These rules use international concepts and
US sources as examples. The business's own accountant and local law decide.

**Expert review:** the founder reports an accountant reviewed these rules (reported on 15 Dec 2026). No corrections were reported to me; any the accountant made are not yet in this file.

## What to collect before deciding
- What was bought, and the amount.
- Who used it, and for what.
- Which account paid (business or personal).
- A receipt, and the business purpose in one sentence.

## Rules
Each rule: the rule, then its source and its mark. The marks mean:
- **AI expert, verified against [source]**: the founder opened the source and it
  supports the rule.
- **partly verified**: the source supports part of the rule; the rest is a draft.
- **draft: verify**: the source has not been checked yet.

No rule is approved for a customer until a qualified accountant signs the skill.

1. **Entity test.** Record a business transaction from the reporting entity's perspective, whether the owner or the business paid. When the owner pays a business cost personally, record it separately from the owner's personal spending; the contribution or reimbursement treatment still needs a source.
   Source: IFRS Conceptual Framework paragraphs 3.8 and 3.10 - checked 15 Dec 2026, supports the entity perspective. *The founder confirmed this mark, 15 Dec 2026. The contribution/reimbursement treatment: draft - verify with the accountant.*
2. **Ordinary and necessary.** A business expense must be ordinary (common and accepted in the trade) and necessary (helpful and appropriate, not necessarily indispensable) for it to be deductible. These are necessary, not sufficient: capital, personal and other restrictions still apply.
   Source: US IRS Publication 535 (2022), "What Can I Deduct?"; IRC §162(a). *Source checked against both, 15 Dec 2026; the founder confirmed this mark. US tax scope.*
3. **Personal stays personal.** Personal, living and family costs (for example personal food and household costs) are not business deductions merely because the business paid them; genuine business meals may differ. For a sole proprietor, record personal payments from business funds in the owner's drawing account, not as business expenses. Other business structures need different treatment.
   Source: IRC §262(a); IRS Publication 535 (2022); IRS Publication 334 (drawing account for a sole proprietor). *Source checked against all three, 15 Dec 2026; the founder confirmed this mark. US tax sources.*
4. **Mixed use is split, not guessed.** Apportion indirect mixed-use costs by actual business use (mileage log, floor area, business days) and deduct only the business part; a home-office space must be used exclusively for business to qualify at all, while a direct cost of the business part can be fully deductible. Never deduct the personal part.
   Source: IRS Publication 587 (Table 1: direct expenses deductible in full, indirect by business percentage; the exclusive-use test); IRS Publication 463 (business-use percentage for car and travel expenses). *Partly verified against both, 15 Dec 2026; the founder confirmed this mark. An accountant reviewed it (reported by the founder, 15 Dec 2026).*
5. **Capitalize what lasts.** A business purchase expected to provide benefits beyond one year is generally recorded as an asset and its cost allocated over its useful life through depreciation. However, qualifying purchases may be deducted immediately under applicable rules, such as Section 179, bonus depreciation, or the de minimis safe harbor.
   Source: US IRS Publication 946 (How To Depreciate Property) - checked 15 Dec 2026: supports capitalization generally, and the immediate-expense exceptions are real. *Rewritten after checking, 15 Dec 2026; the founder confirmed this mark. An accountant reviewed it (reported by the founder, 15 Dec 2026).*
6. **Substantiate or ask.** If a transaction lacks sufficient evidence or a clear business purpose, do not automatically classify it as a deductible business expense: ask for clarification and supporting documentation first. Apply the specific substantiation requirements of the expense type; IRC §274(d) imposes heightened requirements for travel, gifts and listed property.
   Source: US IRC §274(d); IRS Publication 463 (2025), Recordkeeping - checked 15 Dec 2026. *Rewritten after checking, 15 Dec 2026; the founder confirmed this mark. An accountant reviewed it (reported by the founder, 15 Dec 2026).*
7. **Fines are generally nondeductible.** Fines and penalties imposed by a government for violating a law are generally nondeductible, even when the violation happens during business operations. Record the payment separately as a business-related nondeductible expense where appropriate, not as a deductible operating expense. Check the statutory exceptions for qualifying restitution, remediation and compliance payments.
   Source: US IRC §162(f); IRS explanations - checked 15 Dec 2026. *Rewritten after checking, 15 Dec 2026; the founder confirmed this mark. An accountant reviewed it (reported by the founder, 15 Dec 2026).*

## Worked examples (every rule has one)
| Case | Verdict | Rule(s) | Why |
| --- | --- | --- | --- |
| A bakery buys flour | business | 1, 2 | Ordinary and necessary for the trade, paid by the business |
| The owner's groceries on the business card | personal | 3 | Personal living cost; book an owner draw |
| A laptop for invoicing | business, capitalized | 1, 5 | Lasts beyond the year, so it is an asset |
| A conference flight plus three family days | split | 4 | Travel days are business; the family days are personal |
| A speeding fine paid from the business account | business-related, nondeductible | 7 | A fine is nondeductible even when business-caused |
| A supplier payment with no invoice or stated purpose | ask first | 6 | No evidence or purpose, so do not book it as a business expense |

## Output
```markdown
## Classification
- Verdict: business | personal | split | ask first
- Amount and what it is:
- Rule(s) applied:
- Why:
- What I need from you (if ask first):
- Country caveat:
```

## Ask first, always
- The owner or their family used it.
- Business and personal use are mixed and no log exists.
- There is no receipt or no stated purpose.
- The amount is large or unusual for the trade.
