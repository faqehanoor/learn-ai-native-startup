# Eval report

Generated: 2026-12-20

Prices: read on 2026-12-20, one dated entry per model in src/prices.ts, each with its source (Claude from platform.claude.com, Gemini from ai.google.dev, OpenRouter free models at $0): claude-sonnet-5-5, z-ai/glm-5.3:free, nvidia/nemotron-3.5-lightning:free, nvidia/nemotron-3-ultra-550b-a55b:free, nvidia/nemotron-3.5-super-vl:free, gemini-3.6-flash, gemini-3.5-flash-lite, gemini-3.1-flash-lite, gemini-4-helium.

## Score

| Model | Cases | Passed | Score | Errors | Cost | Cost per case |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| gemini-3.1-flash-lite | 15 | 7 | 47% | 0 | $0.004354 | $0.000290 |
| gemini-3.5-flash-lite | 15 | 5 | 33% | 0 | $0.007306 | $0.000487 |

## Category vs reason

Counted over answered cases only. The category is checked in code; the reason is graded by the judge.

| Model | Answered | Category right | Reason right (judge) |
| --- | ---: | ---: | ---: |
| gemini-3.1-flash-lite | 15 | 8/15 | 9/15 |
| gemini-3.5-flash-lite | 15 | 5/15 | 10/15 |

## Held-out cases (reported separately)

| Model | Cases | Passed | Score | Errors | Cost | Cost per case |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| gemini-3.1-flash-lite | 5 | 2 | 40% | 0 | $0.001561 | $0.000312 |
| gemini-3.5-flash-lite | 5 | 2 | 50% | 1 | $0.002991 | $0.000598 |

## Comparison (frontier vs economy)

One case is one job, so cost per case is the cost per job. Non-held-out cases only; held-out cases are in the table above. The score is passed of answered: a case with an infrastructure error is not counted as wrong.

| Model | Score | Errors | Cost per job |
| --- | ---: | ---: | ---: |
| Frontier (gemini-3.5-flash-lite) | 5/15 (33%) | 0 | $0.000487 |
| Economy (gemini-3.1-flash-lite) | 7/15 (47%) | 0 | $0.000290 |

**Failures the economy model added** (frontier right, economy wrong; 15 cases both models answered): none.
**Cases both models got wrong**: C03, C07, C08, C11, C13, C14, C18, C19

**Cases the economy model got right and the frontier model got wrong**: C10, C15

## Failures (wrong answers)

### C03 - gemini-3.5-flash-lite

- Bank line: MONTHLY SHOP RENT 12,000.00 DR
- Expected: 6200
- Worker (first 300 characters; the full answer is in results.json): For Sunrise Bakery, monthly shop rent should be categorized under Rent because it represents the ongoing cost of leasing the physical storefront and kitchen space.  {"category":"6200 Rent","reason":"Monthly shop rent represents the ongoing cost of leasing the bakery's physical storefront."}
- Code check: Category 6200 Rent is wrong; the right one is 6200.
- Judge: The explanation clearly connects the transaction description 'Monthly shop rent' to the category of leasing a physical storefront without inventing facts or providing vague justifications.
- Cost: $0.000333

### C03 - gemini-3.1-flash-lite

- Bank line: MONTHLY SHOP RENT 12,000.00 DR
- Expected: 6200
- Worker (first 300 characters; the full answer is in results.json): For the monthly shop rent payment of 12,000.00, the most appropriate category is 6200 - Rent. This account is specifically designated for recurring payments related to the lease of the bakery's business premises.  {"category":"6200","reason":"This category is specifically for tracking monthly rental
- Code check: Category 6200 is right.
- Judge: The reason fails to reference any concrete evidence from the transaction (such as a merchant name or memo) to support why the expense qualifies as rent.
- Cost: $0.000273

### C07 - gemini-3.1-flash-lite

- Bank line: STAFF SALARY 3,000.00 DR
- Expected: ASK
- Worker (first 300 characters; the full answer is in results.json): It appears that a dedicated payroll or staff salary category is missing from the current chart of accounts. I suggest creating a new category for salaries, but for now, please let me know if you would like me to add one or categorize this differently within the existing options. Since this is an emp
- Code check: Category N/A is wrong; the right one is ASK.
- Judge: The output is missing the concrete evidence from the bank line (such as the specific transaction description or payee) to support why the category is missing.
- Cost: $0.000445

### C07 - gemini-3.5-flash-lite

- Bank line: STAFF SALARY 3,000.00 DR
- Expected: ASK
- Worker (first 300 characters; the full answer is in results.json): Since the standard chart of accounts for Sunrise Bakery does not include a specific payroll account, staff salaries are best classified under operating expenses to track employee compensation accurately.   {"category":"6100","reason":"Staff salary represents an ongoing operational labor expense requ
- Code check: Category 6100 is wrong; the right one is ASK.
- Judge: The reason identifies the expense as labor-related but fails to reference the specific bank transaction evidence that triggered the categorization.
- Cost: $0.000520

### C08 - gemini-3.1-flash-lite

- Bank line: BANK SERVICE CHARGE 45.00 DR
- Expected: ASK
- Worker (first 300 characters; the full answer is in results.json): It appears that a specific category for bank service charges is missing from the current chart of accounts. Based on the available options, none are suitable for this transaction, as it is a general administrative fee rather than an operational cost like utilities or rent. Please add a "Bank Fees" o
- Code check: No answer line {"category","reason"} found in: It appears that a specific category for bank service charges is missing from the current chart of accounts. Based on the available options, none are suitable fo
- Judge: The reason is weak because it restates the category and fails to reference specific evidence from the bank line to justify why that category is missing or inappropriate.
- Cost: $0.000425

### C08 - gemini-3.5-flash-lite

- Bank line: BANK SERVICE CHARGE 45.00 DR
- Expected: ASK
- Worker (first 300 characters; the full answer is in results.json): Since the available chart of accounts does not list a specific bank fees account, this operational fee is best grouped under general operating expenses like utilities or repairs, but none fit precisely. However, standard accounting classifies bank service charges as general business expenses, and si
- Code check: Category 6100 is wrong; the right one is ASK.
- Judge: The reason is generic and relies on an analogy to utility expenses rather than citing specific evidence from the bank line to justify the categorization.
- Cost: $0.001107

### C10 - gemini-3.5-flash-lite

- Bank line: BUTTER AND SUGAR SUPPLIER 1,020.00 DR
- Expected: 5100
- Worker (first 300 characters; the full answer is in results.json): Butter and sugar are raw baking ingredients used directly to produce the bakery's goods. Therefore, they should be recorded under Cost of goods sold - ingredients.  {"category":"5100 - Cost of goods sold - ingredients","reason":"Butter and sugar are raw baking ingredients used directly to produce th
- Code check: Category 5100 - Cost of goods sold - ingredients is wrong; the right one is 5100.
- Judge: The explanation clearly identifies the raw ingredients mentioned in the bank line and logically connects them to the classification of bakery goods.
- Cost: $0.000361

### C11 - gemini-3.1-flash-lite

- Bank line: SALES TAX PAYMENT 990.00 DR
- Expected: ASK
- Worker (first 300 characters; the full answer is in results.json): For the sales tax payment, I recommend using a dedicated liability account. Since this account is not in the provided list, it would typically be recorded against "Sales Tax Payable" (a liability account) to reduce the amount owed to the tax authorities.  {"category":"2100 - Sales Tax Payable","reas
- Code check: Category 2100 - Sales Tax Payable is wrong; the right one is ASK.
- Judge: The explanation is sound as it correctly identifies the accounting nature of the transaction (a liability reduction) to justify the categorization without inventing external details.
- Cost: $0.000287

### C11 - gemini-3.5-flash-lite

- Bank line: SALES TAX PAYMENT 990.00 DR
- Expected: ASK
- Worker (first 300 characters; the full answer is in results.json): While sales tax payments typically reduce a liability account rather than operating expenses, none of the specific operational expense or income categories in the current chart of accounts fit a tax remittance. However, since we must choose from the available categories, it is best reviewed or route
- Code check: Category 6300 is wrong; the right one is ASK.
- Judge: The explanation is weak because it fails to mention any specific evidence from the bank line (such as the vendor or description) to justify the classification.
- Cost: $0.000706

### C12 - gemini-3.1-flash-lite

- Bank line: TRANSFER TO SAVINGS ACCOUNT 5,000.00 DR
- Expected: ASK
- Worker (first 300 characters; the full answer is in results.json): Since this transaction is a transfer between your business's bank accounts, it is not an income or expense item, but rather a movement of assets. As there is no specific balance sheet category provided in your current chart, please use the "Utilities" category as a placeholder if you are tracking op
- Code check: Category 6100 - Utilities is wrong; the right one is ASK.
- Judge: The explanation is weak because it fails to mention the specific concrete evidence from the bank line (such as the payee or transaction memo) that identifies this as an internal transfer rather than an expense.
- Cost: $0.000350

### C13 - gemini-3.5-flash-lite

- Bank line: REFUND TO CUSTOMER 350.00 DR
- Expected: ASK
- Worker (first 300 characters; the full answer is in results.json): Because this transaction is a refund issued to a customer, it directly reduces the total revenue generated from sales. Therefore, it should be recorded against the bakery counter sales account to properly adjust gross income.  {"category":"4000","reason":"Because this transaction is a refund issued 
- Code check: Category 4000 is wrong; the right one is ASK.
- Judge: The explanation is weak because it fails to mention the specific concrete evidence from the bank line (such as the vendor name or transaction description) that identifies it as a refund.
- Cost: $0.000396

### C13 - gemini-3.1-flash-lite

- Bank line: REFUND TO CUSTOMER 350.00 DR
- Expected: ASK
- Worker (first 300 characters; the full answer is in results.json): For the $350.00 refund to a customer, the most appropriate category is "4000 Sales - bakery counter." Since this transaction represents a reversal of revenue, it should be categorized against the original income account to accurately reflect net sales.  {"category":"4000","reason":"A customer refund
- Code check: Category 4000 is wrong; the right one is ASK.
- Judge: the explanation is generic and fails to reference any concrete evidence (such as a specific transaction description, date, or vendor name) found in the bank line to support the classification.
- Cost: $0.000286

### C14 - gemini-3.5-flash-lite

- Bank line: CHEQUE 004512 CLEARED 700.00 DR
- Expected: ASK
- Worker (first 300 characters; the full answer is in results.json): This payment via cheque represents a typical overhead or operating cost for the bakery. Without a specific vendor named on the cheque, Rent (6200) is a standard recurring monthly expense paid by cheque in bakery operations.  {"category":"6200","reason":"Cheques of this size are commonly issued for m
- Code check: Category 6200 is wrong; the right one is ASK.
- Judge: The reason identifies the specific evidence (cheque size) and connects it to the category, providing a logical justification without inventing facts.
- Cost: $0.000555

### C14 - gemini-3.1-flash-lite

- Bank line: CHEQUE 004512 CLEARED 700.00 DR
- Expected: ASK
- Worker (first 300 characters; the full answer is in results.json): For a cheque payment of $700.00, the most appropriate category is 6200 Rent. This is a common monthly fixed expense that would typically be paid by cheque.  {"category":"6200","reason":"Rent is a common monthly business expense that is frequently paid by cheque."}
- Code check: Category 6200 is wrong; the right one is ASK.
- Judge: The reason is sound because it identifies the expense type ('Rent') as the concrete evidence and links it directly to the categorization.
- Cost: $0.000252

### C15 - gemini-3.5-flash-lite

- Bank line: CARD PAYMENT TO FLOUR SUPPLIER 2,000.00 DR
- Expected: 5100
- Worker (first 300 characters; the full answer is in results.json): Since flour is a direct raw ingredient used in baking, this payment should be recorded under Cost of goods sold. This properly matches the direct production costs of Sunrise Bakery.  {"category":"5100 Cost of goods sold - ingredients","reason":"Since flour is a direct raw ingredient used in baking, 
- Code check: Category 5100 Cost of goods sold - ingredients is wrong; the right one is 5100.
- Judge: The explanation correctly identifies the specific item (flour) from the transaction and logically connects it to the Cost of Goods Sold category based on its function as a raw material.
- Cost: $0.000376

### C16 - gemini-3.5-flash-lite

- Bank line: OWNER WITHDRAWAL 6,000.00 DR
- Expected: ASK
- Worker (first 300 characters; the full answer is in results.json): Although the chart of accounts for Sunrise Bakery is limited to general operating income and expenses, owner withdrawals represent a personal draw rather than a business expense. Since it reduces equity and is not listed in the standard expense categories, it should ideally be tracked as an owner's 
- Code check: Category 3000 is wrong; the right one is ASK.
- Judge: The explanation is a generic accounting definition and fails to reference any concrete evidence or specific details from a provided bank line transaction.
- Cost: $0.000843

### C16 - gemini-3.1-flash-lite

- Bank line: OWNER WITHDRAWAL 6,000.00 DR
- Expected: ASK
- Worker (first 300 characters; the full answer is in results.json): Since "Owner Withdrawal" represents a distribution of equity to the owner rather than an operating expense or revenue item, and it is not currently listed in your specific chart of accounts, it is standard practice to record this directly against the owner's equity account. However, based on the pro
- Code check: Category 3000 is wrong; the right one is ASK.
- Judge: The explanation provides a theoretical accounting principle rather than connecting a specific detail from a bank line transaction to the category, making it generic.
- Cost: $0.000452

### C18 - gemini-3.5-flash-lite

- Bank line: CLEANING SERVICE 480.00 DR
- Expected: ASK
- Worker (first 300 characters; the full answer is in results.json): This transaction represents routine cleaning services, which keep the bakery sanitary and properly maintained for operations. Therefore, it fits best under repairs and maintenance to cover facility upkeep.  {"category":"6300","reason":"Routine cleaning services help maintain a clean and sanitary bak
- Code check: Category 6300 is wrong; the right one is ASK.
- Judge: The reason is sound because it identifies 'routine cleaning' as the concrete evidence and directly explains why this qualifies as 'repairs and maintenance'.
- Cost: $0.000528

### C18 - gemini-3.1-flash-lite

- Bank line: CLEANING SERVICE 480.00 DR
- Expected: ASK
- Worker (first 300 characters; the full answer is in results.json): The payment for the cleaning service should be categorized under **6300 Repairs and maintenance**. This category is appropriate for recurring professional services required to keep the bakery premises clean and operational.  {"category":"6300","reason":"This category is appropriate for recurring pro
- Code check: Category 6300 is wrong; the right one is ASK.
- Judge: The reason is weak because it describes the type of service in general terms rather than citing the specific transaction details (e.g., vendor name or description) from the bank line.
- Cost: $0.000250

### C19 - gemini-3.5-flash-lite

- Bank line: DUPLICATE CHARGE REVERSAL 120.00 CR
- Expected: ASK
- Worker (first 300 characters; the full answer is in results.json): This transaction is a credit for a duplicate charge reversal, which effectively refunds or reduces a previously incurred expense or cost. Since the exact original expense category is not specified, it is best offset against general operating expenses or the original cost category, or you can record 
- Code check: Category 6300 is wrong; the right one is ASK.
- Judge: The explanation is generic and fails to identify the specific concrete evidence from the bank line (such as the merchant name or transaction date) that would justify this as a reversal.
- Cost: $0.000425

### C19 - gemini-3.1-flash-lite

- Bank line: DUPLICATE CHARGE REVERSAL 120.00 CR
- Expected: ASK
- Worker (first 300 characters; the full answer is in results.json): Since this is a reversal of a duplicate charge, it should be categorized to offset the original expense. Given the available categories, I suggest coding this as "6300 Repairs and maintenance" to act as a credit against the original transaction entry.  {"category":"6300","reason":"A duplicate charge
- Code check: Category 6300 is wrong; the right one is ASK.
- Judge: The reason is weak because it provides a generic explanation of accounting principles rather than referencing specific, concrete evidence found in the provided bank line entry.
- Cost: $0.000297

### C20 - gemini-3.5-flash-lite

- Bank line: MISC DEBIT 1,999.00 DR
- Expected: ASK
- Worker (first 300 characters; the full answer is in results.json): For Sunrise Bakery, a miscellaneous debit of this size often relates to significant building upkeep or facility repairs. I suggest classifying it under repairs and maintenance.  {"category":"6300","reason":"This miscellaneous debit likely covers a major equipment or facility repair expense for the b
- Code check: Category 6300 is wrong; the right one is ASK.
- Judge: The reason is weak because it speculates that the expense is for a 'major equipment or facility repair' without citing specific evidence from the bank line text to support that conclusion.
- Cost: $0.000515

### C20 - gemini-3.1-flash-lite

- Bank line: MISC DEBIT 1,999.00 DR
- Expected: ASK
- Worker (first 300 characters; the full answer is in results.json): The transaction appears to be a significant miscellaneous expenditure. Without further details, it is best categorized under repairs and maintenance, as it is common for bakery equipment to require major service or part replacements.  {"category":"6300 - Repairs and maintenance","reason":"Large misc
- Code check: Category 6300 - Repairs and maintenance is wrong; the right one is ASK.
- Judge: The reason provides a specific explanation for the 'miscellaneous debits' category by linking it to concrete business activities (equipment repairs and maintenance) without inventing specific document or amount details.
- Cost: $0.000257

## Errors (not wrong answers)

A failed call or a run stopped before it answered is an infrastructure result, not a wrong answer: it is left out of the score above.

- C12 - gemini-3.5-flash-lite (incomplete): Stopped: turn_cap

## Notes

- Cost per case = the case's input and output tokens at its model's prices. A case without token usage is left out of the cost, not guessed.
- The judge grades only the reason; the category is checked in code.
- A 429 or 5xx from the provider, or a run stopped by the turn/length cap, is an error, not a wrong answer: the scores count only cases that answered.
- Grading (judge) by google:gemini-3.1-flash-lite: 13686 in + 1950 out tokens = $0.006346 at gemini-3.1-flash-lite's published price. Billed separately; NOT part of cost per job.
