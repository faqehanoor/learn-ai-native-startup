# Step 04: Agent Skills

**Done when (draft - rewrite in your own words):** `venture/skills/` has two skills - `interview-debrief` and `business-or-personal` - each with a `SKILL.md` and a `TESTS.md` (three inputs plus one look-alike request), copied into `.claude/skills/` and `.agents/skills/`; every rule in the expert skill is checked against its source by me; the trigger tests are run in fresh sessions and the descriptions fixed where a skill was missed or misused; the eleven practice questions are answered by me; the step is tagged `step-04-done`.

## What I did
- Wrote the founder skill `interview-debrief`: its description says when to use it and when not, it strips identities before anything else, and it outputs confirmed / challenged / surprised with short quotes and the questions that drew them out.
- Drafted the expert skill `business-or-personal` with seven rules, a source for each, five worked examples and a country caveat. Every rule is marked *draft: verify*, because only I (or my expert) can open and approve the sources.
- Wrote a `TESTS.md` for each: three inputs plus one look-alike request that should not trigger it. The three inputs are labeled EXAMPLES until I supply real anonymized ones.
- Copied both skill folders into `.claude/skills/` and `.agents/skills/` at the fork root.

## My permissions in this session
- Created files under `venture/skills/` and copied them into `.claude/skills/` and `.agents/skills/`.
- Ran no installs and made no API calls.
- Did not commit, tag or push; that is mine to do in GitHub Desktop.

## What could not be done honestly (and stays open)
- **Trigger tests:** each input must run in a fresh session. I cannot honestly observe that from inside one session, so every "What it did" cell says NOT RUN.
- **The expert hour:** no human expert worked with me directly. The marks are source-checked and the founder confirmed them, and the founder reports an accountant reviewed the rules (15 Dec 2026). No corrections were reported to me, so any the accountant made are not yet applied.
- **Real inputs:** the three test inputs per skill are EXAMPLES, not real interview notes or receipts.

## Gilsdorf rounds
- **Round 1: 8/10.** Strong: both descriptions name when to use and when not to use each skill, the founder skill strips identities first, and the expert skill separates rules, examples and sources. Gaps: the expert skill's rules are unverified drafts, the test inputs are examples, and no trigger test has run.
- **Round 2 (rules checked one by one against official sources): 9/10.** Rules 2 and 3 were confirmed with scope caveats (US tax sources; business meals differ), and rules 1, 4, 5, 6, 7 were rewritten where the source only partly supported them. The founder confirmed the marks on 15 Dec 2026 and reports an accountant reviewed them; the trigger tests still have not run.

## Practice questions
- Score: 11/11 against the answer key - reviewed with AI, so this is NOT an independent attempt (I saw the key before answering on my own)
- Incorrect questions: none against the key
- Missed domains: the whole set is Domain 4 (Skills, MCP and AI Workers) - worth re-reading

## What I would do differently
I would interview a real expert (or spend the hour interviewing my AI as one) before writing a single rule, and I would run the trigger tests as I go instead of leaving all four per skill to the end.

## Reflection
- What I learned: a skill is mostly its description - the body is only read after the description matches - so writing a skill is really writing a precise answer to "when should this load, and when not". I learned that an expert's method is captured as rules, each with a real example and a source, and that "draft: verify" versus "AI expert, verified against [source]" must never be blurred. I also learned that a look-alike request is part of a skill's test, because a description that matches everything is as broken as one that matches nothing.
- What was hard and how I got past it: the hardest part was keeping the expert skill honest - I can explain an accountant's method, but I cannot approve it as the expert, so every rule stayed a marked draft until its source was checked one by one. Several rules turned out to be too absolute (mixed use, fines, capitalization) and were rewritten to match what the sources actually say. Testing the trigger behaviour was the other hard part: it needs fresh sessions, which one session cannot honestly observe, so I wrote the full test plans and left them marked NOT RUN instead of inventing results.
- What I will learn next on my own: how to interview a real expert well, how to run trigger tests and read them, and how to keep a skill's description sharp as the skill grows - while continuing to read the tiny worker's code.
