---
name: bug-report-writer
description: Turns vague problem descriptions into clear, reproducible bug reports for GitHub, Jira, or Linear. Use when the user describes something broken, pastes an error, or asks to file or write a bug report or issue.
---

# Bug Report Writer

## Template
```markdown
## Summary
One sentence: what is broken and where.

## Steps to reproduce
1. ...
2. ...
3. ...

## Expected behavior
...

## Actual behavior
... (include the exact error message in a code block)

## Environment
- App/version:
- OS / browser:
- Account type or other relevant settings:

## Severity
Blocker | Major | Minor | Cosmetic — with one line explaining why

## Extra context
Screenshots, logs, how often it happens, when it started.
```

## Rules
- The title should name the symptom and location: "Checkout button does nothing on Safari 17", not "Bug!!".
- Steps must be specific enough for a stranger to reproduce.
- If key info is missing (version, exact steps), list the questions to ask instead of guessing.
- Keep one bug per report.
