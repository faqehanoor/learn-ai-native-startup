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

### Run 1 - one OpenCode session (earlier)
All eight inputs (four per skill) ran in ONE OpenCode session, not eight fresh
sessions. Neither skill was registered there, so no skill loaded through the tool's
mechanism. For Inputs 1-3, `SKILL.md` was read and followed by hand; Input 4
correctly got no skill. Following a skill by hand is instruction-following, not a
skill load, so it does not prove the description matches.

### The one miss recorded, and the description change
In an earlier fresh-context run on the previous EXAMPLE inputs, this skill was
missed for notes pasted with no explicit request. The description was widened to add
"and also when the user pastes notes from a customer conversation without saying
what they want", and all four inputs then matched. The full history is in
`step-04-agent-skills/NOTES.md`.

### Run 2 - eight fresh sessions (17 Dec 2026)
The eight current fixtures ran in separate fresh sessions. This skill loaded for
Inputs 1-3 and not for Input 4; 3 of its 4 outputs fully matched their Expected
line, and Input 1 partly: the owner's wish for a dashboard and automatic
confirmations landed under Challenged/Opportunities instead of Confirmed, the
follow-ups did not ask which messaging app is used or what the dashboard must show
first, and sections beyond the template were added. Loading was self-reported by
each session (a "Skills loaded" line), not observed in the tool's log by a person.
The full record is in `step-04-agent-skills/test-record.md`.

### Run 3 - fresh-context matching test (18 Dec 2026)
An independent agent with no memory of this file got only the two skills'
descriptions and one request, and was asked which skill it would load. For this
skill: Inputs 1-3 chose `interview-debrief`; Input 4 chose none. This tests the
descriptions' matching, not your tool's loading.

### Run 4 - actual OpenCode skill loading (18 Dec 2026)
One fresh OpenCode v2.4.2 session started at the fork root (the version confirmed
by a separate `opencode --version` command) advertised this skill in its catalog and
called the real `skill` tool for it - no manual reading of the files. The call
completed and returned the full skill body, with the base directory resolved to
`<fork>\.agents\skills\interview-debrief` (`.agents` wins over `.claude` by
OpenCode's precedence). No retry was needed. This proves tool-level loading in
OpenCode only: Claude Code was NOT tested, and the fixture outputs above were not
re-run by this call. A session started from the parent directory did not advertise
this skill. Raw evidence is in `step-04-agent-skills/test-record.md`.

### Run 5 - SYNTHETIC-001 practice test (18 Dec 2026)
Test ID: SYNTHETIC-001 (a synthetic business interview: retail owner, 2-10
employees). The actual `skill` tool was invoked for `interview-debrief` in a fresh
OpenCode session started at the fork root; it completed and returned a debrief in
the skill's template.

- The synthetic input was clearly identified, and the output keeps the SYNTHETIC
  classification.
- Evidence and assumptions were separated: the two quotes were treated as the only
  participant-backed evidence, the notes' "Opportunities" list as ideas, and
  unsupported items (duplicate entries, a several-day close, outstanding payments,
  wanting software at all) as assumptions.
- Both supplied quotes were preserved: "I spend too much time checking inventory
  manually." and "At month-end, finding all the invoices becomes difficult."
- Missing questions, measurements and independent verification were identified
  (no questions were recorded, no numbers, no verification - so each quote says
  "question: unclear").
- No unsupported demand claim was made: the debrief says the notes are not proof of
  demand.
- Minor feedback: the opening overstates replacement intent (the notes never say
  the owner wants to replace anything), and "fully manual" should be "manual and
  split across tools".
- This is a synthetic practice test, **NOT genuine customer evidence**.

### Run 6 - the eight current fixtures in OpenCode (19 Dec 2026)
The founder ran each input in a fresh OpenCode session at the fork root, where the
real `skill` tool loaded this skill for Inputs 1-3 (the tool call is visible in the
session). Input 4 (the survey CSV) correctly got no skill. Inputs 2 and 3 matched
their Expected lines fully. Input 1 matched except one gap: the follow-ups did not
ask what the dashboard must show first. No description change was needed.

## What the founder must do
- Replace the SYNTHETIC fixtures with real, anonymized notes when you have them.
- Run each input in a fresh session of your own tool (Claude Code or Codex) and record the actual answer: tool-level loading is proven in OpenCode (Runs 4-6 above), but Claude Code and Codex have not been tested.
- If any input misses or misuses the skill, rewrite the description and re-run all four.
