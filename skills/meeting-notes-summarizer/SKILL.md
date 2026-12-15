---
name: meeting-notes-summarizer
description: Turns raw meeting transcripts or messy notes into a clean summary with decisions, action items, owners and deadlines. Use when the user shares a transcript, call notes, or asks to summarize a meeting.
---

# Meeting Notes Summarizer

## Output template
```markdown
# <Meeting title> — <date>
**Attendees:** ...

## TL;DR
2–3 sentences on what the meeting was about and its outcome.

## Decisions
- ...

## Action items
| Task | Owner | Due |
|------|-------|-----|

## Open questions
- ...
```

## Rules
- Only list a decision if it was actually agreed, not just discussed.
- Every action item needs an owner. If none was named, write "Unassigned" and flag it.
- Keep dates exactly as stated; never invent deadlines.
- Drop small talk and repeated points.
- If the transcript is unclear, add a "Needs clarification" section instead of guessing.
