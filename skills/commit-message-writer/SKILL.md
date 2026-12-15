---
name: commit-message-writer
description: Writes clear, conventional git commit messages from a diff or a description of changes. Use when the user asks for a commit message, wants to describe staged changes, or pastes a diff.
---

# Commit Message Writer

## Format
```
<type>(<optional scope>): <short summary, imperative, max 72 chars>

<body: what changed and WHY, wrapped at 72 chars>

<footer: BREAKING CHANGE: ..., Closes #123>
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`.

## Steps
1. Read the diff. Identify the single main purpose of the change.
2. If the diff mixes unrelated changes, say so and suggest splitting it into separate commits.
3. Write the summary in the imperative mood ("Add", not "Added"). No trailing period.
4. In the body, explain *why* the change was made, not a line-by-line list of what changed.
5. Add a `BREAKING CHANGE:` footer if public behavior or an API changed.

## Example
```
fix(auth): refresh expired tokens before retrying requests

Requests made right after a token expired failed with 401 and were
never retried. The client now refreshes the token once and replays
the request.

Closes #482
```
