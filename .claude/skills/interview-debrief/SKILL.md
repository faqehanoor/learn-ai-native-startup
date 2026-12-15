---
name: interview-debrief
description: Turns anonymized customer-interview notes (pasted text or a file) into a debrief with three lists - confirmed, challenged and surprised - each point with a short quote and the question that drew it out, plus what to ask next time. Use when the user shares interview notes, call transcripts or discovery notes and asks for a debrief, findings or a summary. Do not use for surveys with no interview text, for market or pricing research documents, or when the user asks for a verbatim transcript.
---

# Interview debrief

Turn one interview's notes into findings the founder can act on, without ever
carrying a real identity forward.

## Privacy first
- Before anything else, remove names of people and companies, emails, phone numbers,
  addresses and handles. Replace them with roles: "the bakery owner", "[customer]",
  "[company]".
- End the debrief with one line listing what was replaced (or "nothing to remove").
- Never guess a real identity from context. If the notes are not anonymized, say so
  and ask for anonymized notes instead of processing them.

## Read the notes
- Separate what the person said (their words) from what I infer (my reading).
- Ignore small talk, logistics and the interviewer's own opinions.

## Output
```markdown
## Interview debrief
- Context: one line - the person's role and the decision being studied (no names).

### Confirmed
- <point> - "<quote>" - asked: <the question that drew it out>

### Challenged
- <point that contradicts the founder's assumption, or that the person doubted>

### Surprised
- <something new, specific or contrary to the common assumption>

### Ask next time
- <2 to 4 questions, each aimed at a gap in these notes>

### Evidence quality
- <one line: thin notes, leading questions, or strong material>
```

## Rules
- A quote is at most 15 words, verbatim, with an ellipsis if trimmed.
- One point per bullet; never merge two ideas.
- Never invent a quote, a question or a finding. If a list has nothing, write "nothing".
- If it is unclear which question drew out a point, write "question: unclear".
- Keep the vocabulary of the notes and of the founder.
- Findings only: do not advise what the product should be.
