# Rules only (baseline)
100 cases, 240 expected spans, 140 detected

| label | tp | false | missed | precision | recall |
| --- | --- | --- | --- | --- | --- |
| private_person | 0 | 0 | 100 | - | 0 |
| private_address | 0 | 0 | 0 | - | - |
| private_email | 40 | 0 | 0 | 100 | 100 |
| private_phone | 40 | 0 | 0 | 100 | 100 |
| private_url | 0 | 0 | 0 | - | - |
| private_date | 0 | 0 | 0 | - | - |
| account_number | 40 | 0 | 0 | 100 | 100 |
| secret | 20 | 0 | 0 | 100 | 100 |

Misses by kind:
- person-latin: 60
- person-initials: 20
- person-urdu: 20

False marks:

# OpenAI Privacy Filter (balanced 0.5)
100 cases, 240 expected spans, 241 detected

| label | tp | false | missed | precision | recall |
| --- | --- | --- | --- | --- | --- |
| private_person | 74 | 22 | 26 | 77.1 | 74 |
| private_address | 0 | 0 | 0 | - | - |
| private_email | 39 | 7 | 1 | 84.8 | 97.5 |
| private_phone | 27 | 1 | 13 | 96.4 | 67.5 |
| private_url | 0 | 0 | 0 | - | - |
| private_date | 0 | 20 | 0 | 0 | - |
| account_number | 21 | 30 | 19 | 41.2 | 52.5 |
| secret | 0 | 0 | 20 | - | 0 |

Misses by kind:
- person-initials: 20
- secret: 20
- account: 19
- phone: 13
- person-urdu: 4
- person-latin: 2
- email: 1

False marks:
- owner-message-0 private_date: October
- owner-message-0 account_number: 0300-0000001
- invoice-0 private_email: Email
- invoice-0 account_number: sk-test-0000000000000001
- owner-message-1 private_date: October
- owner-message-1 account_number: 1-0000002
- invoice-1 private_person: Sana Pharmacy
- invoice-1 account_number: sk-test-0000000000000002
- owner-message-2 private_date: October
- invoice-2 private_email: .invalid
- invoice-2 account_number: 0000000001
- owner-message-3 private_date: October
- owner-message-3 account_number: 5-0000004
- invoice-3 private_person: Bill
- invoice-3 private_person: Hina Textiles
- invoice-3 account_number: sk-test-0000000000000002
- owner-message-4 private_date: October
- invoice-4 private_person: Bill
- invoice-4 private_person: Ayesha Fabrics
- invoice-4 private_email: Email
- invoice-4 account_number: -0000000000000001
- owner-message-5 private_date: October
- invoice-5 private_person: Bill
- invoice-5 private_person: Bilal Traders
- invoice-5 account_number: sk-test-0000000000000002
- owner-message-6 private_date: October
- owner-message-6 account_number: 0321-0000002
- invoice-6 private_person: Sana Pharmacy
- invoice-6 account_number: sk-test-0000000000000001
- owner-message-7 private_date: October
- invoice-7 account_number: 0000000000000002
- owner-message-8 private_date: October
- owner-message-8 account_number: 5-0000004
- invoice-8 private_person: Hina Textiles
- invoice-8 account_number: sk-test-0000000000000001
- owner-message-9 private_date: October
- owner-message-9 account_number: 0000005
- invoice-9 private_person: Ayesha Fabrics
- invoice-9 private_email: Email
- invoice-9 account_number: sk-test-0000000000000002

# Rules + OpenAI Privacy Filter (merged)
100 cases, 240 expected spans, 262 detected

| label | tp | false | missed | precision | recall |
| --- | --- | --- | --- | --- | --- |
| private_person | 74 | 22 | 26 | 77.1 | 74 |
| private_address | 0 | 0 | 0 | - | - |
| private_email | 40 | 6 | 0 | 87 | 100 |
| private_phone | 40 | 0 | 0 | 100 | 100 |
| private_url | 0 | 0 | 0 | - | - |
| private_date | 0 | 20 | 0 | 0 | - |
| account_number | 40 | 0 | 0 | 100 | 100 |
| secret | 20 | 0 | 0 | 100 | 100 |

Misses by kind:
- person-initials: 20
- person-urdu: 4
- person-latin: 2

False marks:
- owner-message-0 private_date: October
- invoice-0 private_email: Email
- owner-message-1 private_date: October
- invoice-1 private_person: Sana Pharmacy
- owner-message-2 private_date: October
- owner-message-3 private_date: October
- invoice-3 private_person: Bill
- invoice-3 private_person: Hina Textiles
- owner-message-4 private_date: October
- invoice-4 private_person: Bill
- invoice-4 private_person: Ayesha Fabrics
- invoice-4 private_email: Email
- owner-message-5 private_date: October
- invoice-5 private_person: Bill
- invoice-5 private_person: Bilal Traders
- owner-message-6 private_date: October
- invoice-6 private_person: Sana Pharmacy
- owner-message-7 private_date: October
- owner-message-8 private_date: October
- invoice-8 private_person: Hina Textiles
- owner-message-9 private_date: October
- invoice-9 private_person: Ayesha Fabrics
- invoice-9 private_email: Email
- owner-message-10 private_date: October
- invoice-10 private_person: Bilal Traders
- owner-message-11 private_date: October
- invoice-11 private_person: Sana Pharmacy
- owner-message-12 private_date: October
- owner-message-13 private_date: October
- invoice-13 private_person: Bill
- invoice-13 private_person: Hina Textiles
- owner-message-14 private_date: October
- invoice-14 private_person: Bill
- invoice-14 private_person: Ayesha Fabrics
- owner-message-15 private_date: October
- invoice-15 private_person: Bilal Traders
- invoice-15 private_email: Email
- owner-message-16 private_date: October
- invoice-16 private_person: Sana Pharmacy
- owner-message-17 private_date: October