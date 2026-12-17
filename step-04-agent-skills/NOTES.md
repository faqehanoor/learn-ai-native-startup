# Step 04: Agent Skills

**Done when:** `venture/skills/` has two skills - `interview-debrief` and `business-or-personal` - each with a `SKILL.md` and a `TESTS.md` (three inputs plus one look-alike request), copied into `.claude/skills/` and `.agents/skills/`; every rule in the expert skill has an example and a source I checked myself; the four inputs per skill were tried in fresh sessions and the descriptions fixed where a skill was missed or misused; the eleven practice questions were answered by me on my own; the step is tagged `step-04-done`.

## What I did
- Wrote the founder skill `interview-debrief`: its description says when to use it and when not, it strips identities before anything else, and it outputs confirmed / challenged / surprised with short quotes and the questions that drew them out.
- Drafted the expert skill `business-or-personal` with seven rules, a source for each, worked examples and a country caveat. Each rule carries a mark - verified, partly verified or draft - and only I (or my expert) can open and approve its source.
- Wrote a `TESTS.md` for each: three inputs plus one look-alike request that should not trigger it. The three inputs are labeled EXAMPLES until I supply real anonymized ones.
- Copied both skill folders into `.claude/skills/` and `.agents/skills/` at the fork root.
- Ran the four inputs of each skill in fresh-context sessions (an independent agent with no memory of the tests, given only the two descriptions and one request) - on the earlier EXAMPLE inputs. Seven of eight behaved; `interview-debrief` missed the bare contradiction notes, so I widened its description and re-ran all four: all eight then behaved. These were not own-tool runs, and they do not carry over to the fixtures below.
- Replaced Inputs 1-3 in both `TESTS.md` files with six SYNTHETIC fixtures supplied by the founder (fictional notes and transactions, not real interviews or receipts), kept Input 4 as the negative test, and synced the four installed copies.
- Ran all eight inputs in one OpenCode session (not eight fresh sessions). No skill loaded through the tool's mechanism - neither skill is registered in OpenCode. For Inputs 1-3 of each skill I read SKILL.md and followed it manually; both look-alike inputs correctly received no skill. Every row records Loaded? no: manual instruction-following is not a skill load.
- Fixed the `interview-debrief` output template (the quote and the question were missing from two of the three lists) and its privacy rules, which contradicted each other (strip identifiers vs refuse non-anonymized notes). It now always strips, never guesses an identity, and stops only when the notes still clearly identify someone.
- Added a sixth worked example to `business-or-personal` so that every rule, including rule 6 (substantiate or ask), has one, and a legend for the rule marks.

## My permissions in this session
- Created files under `venture/skills/` and copied them into `.claude/skills/` and `.agents/skills/`.
- Ran no installs and made no API calls.
- Did not commit, tag or push; that is mine to do in GitHub Desktop.

## What could not be done honestly (and stays open)
- **Fresh-session trigger tests:** still pending. The eight inputs ran in one OpenCode session where neither skill is registered, so none loaded; the positives were handled by reading SKILL.md manually. That cannot show whether the descriptions trigger the skills. One fresh Claude Code or Codex session per input is still needed.
- **The expert hour:** no human expert worked with me directly. The marks are source-checked and the founder confirmed them, and the founder reports an accountant reviewed the rules (15 Dec 2026). No corrections were reported to me, so any the accountant made are not yet applied.
- **The accountant's sign-off:** the skill says no rule is approved for a customer until a qualified accountant signs it. That has not happened.
- **Real inputs:** the six test inputs are SYNTHETIC fixtures (fictional), not real interview notes or receipts. Real, anonymized inputs have not been collected yet.
- **Independent practice attempt:** I saw the answer key before answering, so the 11/11 is not an independent score, and nothing can undo that now. The honest remedy is a fresh closed-book sitting later.

## Gilsdorf rounds
- **Round 1: 8/10.** Strong: both descriptions name when to use and when not to use each skill, the founder skill strips identities first, and the expert skill separates rules, examples and sources. Gaps: the expert skill's rules are unverified drafts, the test inputs are examples, and no trigger test has run.
- **Round 2 (rules checked one by one against official sources): 9/10.** Rules 2 and 3 were confirmed with scope caveats (US tax sources; business meals differ), and rules 1, 4, 5, 6, 7 were rewritten where the source only partly supported them. The founder confirmed the marks on 15 Dec 2026 and reports an accountant reviewed them; the trigger tests still have not run.
- **Round 3 (fresh-session trigger tests and skill fixes): 9/10.** Both skills now load for their three inputs and not for the look-alike in fresh-context sessions, every rule has a worked example and a source, and the debrief's privacy rules no longer contradict each other. What keeps it below 10: the test inputs are examples, my tool's own skill loading is untried, the accountant has not signed the expert skill, and the practice questions were not answered independently.

After round 3, the founder replaced Inputs 1-3 with six SYNTHETIC fixtures, so round 3's fresh-context results no longer apply to them. The eight inputs then ran in one OpenCode session: no skill loaded, the positives were followed manually and the negatives correctly got nothing. Fresh-session runs are still pending.

## Practice questions
Practice: 11 of 11 (Domain 4)
- Score: 11/11 against the answer key - reviewed with AI, so this is NOT an independent attempt (I saw the key before answering on my own)
- Incorrect questions: none against the key
- Missed domains: the whole set is Domain 4 (Skills, MCP and AI Workers) - worth re-reading

## What I would do differently
I would interview a real expert (or spend the hour interviewing my AI as one) before writing a single rule, and I would run the trigger tests as I go instead of leaving all four per skill to the end.

## Reflection
- What I learned: a skill is mostly its description - the body is only read after the description matches - so writing a skill is really writing a precise answer to "when should this load, and when not". I learned that an expert's method is captured as rules, each with a real example and a source, and that "draft: verify" versus "AI expert, verified against [source]" must never be blurred. I also learned that a look-alike request is part of a skill's test, because a description that matches everything is as broken as one that matches nothing.
- What was hard and how I got past it: the hardest part was keeping the expert skill honest - I can explain an accountant's method, but I cannot approve it as the expert, so every rule stayed a marked draft until its source was checked one by one. Several rules turned out to be too absolute (mixed use, fines, capitalization) and were rewritten to match what the sources actually say. Testing the trigger behaviour was the other hard part: it needs fresh sessions, which one session cannot honestly observe, so I ran each input in an independent fresh-context session and recorded the real result, rather than claiming my own tool had loaded the skill.
- What I will learn next on my own: how to interview a real expert well, how to run trigger tests and read them, and how to keep a skill's description sharp as the skill grows - while continuing to read the tiny worker's code.
