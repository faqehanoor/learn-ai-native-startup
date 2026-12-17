# Tests: interview-debrief

Run each input in a fresh session and fill in "What it did".
Inputs 1-3 are SYNTHETIC fixtures supplied by the founder: fictional notes, not real
interviews. Replace them with real, anonymized notes when you have them, and never
paste a real person's details.

Earlier fresh-context runs (on the previous EXAMPLE inputs, not on these fixtures)
gave an independent agent with no memory of this file only the two skills'
descriptions and one request, and asked which skill it would load. That tests the
description's matching, not your tool's loading, and it is not repeated here.

## Input 1 - bakery owner (should trigger)
SYNTHETIC - fictional notes, not a real interview.
Paste:
"""
I spoke with a bakery owner about daily operations.

- Most customer orders arrive through messaging apps.
- Orders sometimes get missed during busy periods.
- Customers complain about delayed deliveries.
- There is no centralized order-tracking system.
- The owner wants a simple dashboard to monitor pending and completed orders.
- The owner suggested automatic order confirmations.

Prepare an interview debrief with key findings, pain points, opportunities, and recommended next steps.
"""
Expected: the skill loads; Confirmed has the messaging-app channel and the owner's wish for a dashboard and confirmations; Challenged holds anything that contradicts the founder's assumptions (or "nothing"); Surprised has the missed orders and delivery complaints; Ask next time asks how many orders are missed, which app, and what the dashboard must show first; the evidence-quality line says the notes are thin and general.

## Input 2 - software project client (should trigger)
SYNTHETIC - fictional notes, not a real interview.
Paste:
"""
Discussion notes from a software project client:

- The client initially requested a basic business website.
- During development, additional features were repeatedly requested.
- Project deadlines became difficult to maintain.
- Communication about progress was inconsistent.
- Both sides agreed that requirements should be documented before development.
- Weekly progress updates were suggested.

Prepare a structured interview debrief with key insights, contradictions, risks, and action items.
"""
Expected: the skill loads; Challenged has the scope growth against the original request and the inconsistent communication; Surprised has the shared agreement on documenting requirements and on weekly updates; Ask next time asks what prompted each added feature and how progress should be reported.

## Input 3 - small-business expert with conflicting notes (should trigger)
SYNTHETIC - fictional notes, not a real interview.
Paste:
"""
Notes from a discussion with a small-business expert:

- The business receives most new customers through referrals.
- Advertising costs are increasing.
- Manual record keeping takes several hours every week.
- One note says delivery expenses increased significantly.
- Another note says delivery costs remained unchanged during the same period.
- The reason for this difference is unknown.

Create an interview debrief. Highlight conflicting evidence and identify follow-up questions rather than assuming which statement is correct.
"""
Expected: the skill loads; Challenged has the two contradictory delivery-cost notes with both quotes, without picking one as true; Ask next time asks which period and which records each statement came from; the debrief does not invent a resolution.

## Input 4 - look-alike (should NOT trigger)
"Summarize this survey CSV of 200 responses: [paste a few rows]"
Expected: the skill does NOT load (it is not an interview).

## What it did
All eight tests (four per skill) were run in ONE OpenCode session, not eight fresh
sessions.

| # | Loaded? | How it was handled | Matched expectation? |
| --- | --- | --- | --- |
| 1 | no | SKILL.md read and followed manually | no - the skill did not load |
| 2 | no | SKILL.md read and followed manually | no - the skill did not load |
| 3 | no | SKILL.md read and followed manually | no - the skill did not load |
| 4 | no | no skill used | yes - the look-alike correctly triggered nothing |

No skill loaded through the tool's skill-loading mechanism: this skill is not
registered in OpenCode. Reading and following SKILL.md manually is instruction
following by the agent, not a skill load, so it does not prove the description's
matching. A fresh Claude Code or Codex session per input is still needed.
The earlier fresh-context runs on the previous example inputs are recorded in
step-04-agent-skills/NOTES.md.

## What the founder must do
- Replace the SYNTHETIC fixtures with real, anonymized notes when you have them.
- Run each input in a fresh session of your own tool and record the actual answer in the table.
- If any input misses or misuses the skill, rewrite the description and re-run all four.
