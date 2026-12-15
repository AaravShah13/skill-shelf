---
name: study-flashcards
description: Creates study flashcards and quizzes from notes, textbook chapters, or a topic. Use when the user wants to study, revise, memorize, or test themselves on material.
---

# Study Flashcards

## Steps
1. Pull out the key facts, definitions, formulas and concepts from the material.
2. Write one idea per card. The question must have one clear answer.
3. Mix card types:
   - **Definition:** "What is ...?"
   - **Why/How:** "Why does ...?" (tests understanding, not just recall)
   - **Apply:** a short problem using the concept
   - **Cloze:** "The powerhouse of the cell is the ____."
4. Order from basic to harder.

## Output
A markdown table:

| # | Question | Answer |
|---|----------|--------|

Then offer to:
- export as CSV (`question,answer`) for Anki or Quizlet, or
- run a quiz: ask one card at a time, wait for the answer, then grade it.

Default to 15 cards unless the user asks for another number. Never add facts that aren't in the source material unless the user asked for a topic with no material.
