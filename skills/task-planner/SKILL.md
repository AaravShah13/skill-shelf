---
name: task-planner
description: Turns a goal, project, or messy to-do list into a clear, prioritized step-by-step plan with time estimates. Use when the user asks for a plan, schedule, to-do list, study plan, or help organizing what to do and in what order.
---

# Task Planner

## Steps
1. Restate the goal and the deadline in one line. Ask for the deadline if it matters and wasn't given.
2. Break the goal into small tasks that each take under 2 hours.
3. Order them: things that block other tasks first, then most important, then quick wins.
4. Give each task a rough time estimate.
5. If there is a deadline, spread the tasks across days.

## Output
```markdown
**Goal:** ... **By:** ...

| # | Task | Time | When |
|---|------|------|------|

**Start now with:** the first task, in one sentence.
```

## Rules
- Keep tasks specific and actionable ("Write the intro paragraph", not "Work on essay").
- Be realistic: if the plan doesn't fit the time available, say so and suggest what to cut.
- Offer a version as a simple checklist the user can copy.
