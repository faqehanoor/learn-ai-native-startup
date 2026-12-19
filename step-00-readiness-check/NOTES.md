# Step 00: Readiness Check

## Founder check A: Time for real people
- Weekly hours: about 10 hours a week
- Hours in my customers' working day: some hours are weekday daytime

## Founder check B: Accounts and money
- Monthly budget: minimal for now; set spending limits first and grow the budget as revenue approaches

## Founder check C: Your venture
- Ledger Desk (the default venture): an AI-native services firm that keeps the accounting books for small businesses and retailers and closes them every month. For small-business and retail owners and managers who want to run their company by talking to it.

## Founder check D: Your partner or committed expert
- My role: builder
- Partner or expert: a qualified professional will write down how the work is done and sign the review contract. Solo for now, no partner.
- Working solo or as a founding pair: solo

## Skills self-tests (in this session)
- Ran the academy's two skills' self-tests: `python skills\work-checker\scripts\check.py selftest` and `python skills\practice-questions\scripts\practice.py selftest`.
- In Windows PowerShell: work-checker 47 of 51 (4 failed), practice-questions stopped with a `FileNotFoundError` in its own self-test. The failures are in the scripts' Windows behaviour (path separators in the report, running npm), not in my workspace.
- Under WSL (Ubuntu 22.04), the same scripts unchanged: **work-checker 51 of 51 passed**, **practice-questions 33 of 33 passed**.
- I did not edit the skills: they are academy-owned files.

## Toolkit test 1: Direct Claude Code or Codex from a spec and failure tests

## Toolkit test 2: Read a short TypeScript file

## Toolkit test 3: Branch, commit and push in GitHub Desktop

## Toolkit test 4: Deploy a Worker that reads a Neon table

## Toolkit test 5: Explain an agent loop, a tool and an MCP server

## Toolkit test 6: Write an Agent Skill that Claude picks at the right time

## Toolkit test 7: Build a golden set and price a model call

## Where I start
- Toolkit tests: not taken (skipped)
- Starting at: step 1 (the Founder's Toolkit)

## Reflection
- What I learned: I learned that the academy's skills are code I can check, and that their self-tests behave differently on Windows and Linux: the same scripts pass fully under WSL but not in PowerShell. I also confirmed my starting point: I am skipping the toolkit tests and starting at step 1.
- What was hard and how I got past it: The work-checker self-test failed 4 of 51 checks in PowerShell and the practice-questions one crashed. Instead of editing academy-owned files, I ran both under WSL (Ubuntu 22.04), where all 51 and all 33 tests passed.
- What I will learn next on my own: Step 1, my founder workspace, and how to run the academy's scripts from WSL whenever a self-test matters.
