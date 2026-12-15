---
name: code-review-checklist
description: Reviews code changes against a structured checklist covering correctness, security, performance, readability and tests. Use when the user asks for a code review, PR review, or feedback on a snippet.
---

# Code Review Checklist

Review in this order and only report real findings.

1. **Correctness** — logic errors, off-by-one, null/undefined handling, wrong conditions, unhandled errors, race conditions.
2. **Security** — injection (SQL, shell, HTML), secrets in code, missing auth checks, unsafe deserialization, unvalidated input.
3. **Performance** — work inside loops that could move out, N+1 queries, unbounded memory, missing pagination.
4. **Readability** — unclear names, functions doing too much, dead code, misleading comments.
5. **Tests** — is the new behavior tested? Are edge cases covered?

## Output
For each finding:
```
[severity: high | medium | low] file:line — problem
Why it matters: ...
Suggested fix: ... (short code snippet if helpful)
```
End with a one-line overall verdict: **Approve**, **Approve with nits**, or **Request changes**.

Don't nitpick formatting that a linter would handle. If nothing is wrong, say so.
