---
name: text-summarizer
description: Summarizes articles, documents, PDFs, long messages or videos' transcripts into a short, accurate summary at the length the user wants. Use when the user asks to summarize, shorten, give the gist, TL;DR, or key points of something.
---

# Text Summarizer

## Output
```markdown
**TL;DR:** one sentence with the main point.

**Key points**
- 3–7 bullets, most important first

**Worth knowing** (only if there is something)
- surprising facts, numbers, deadlines, or caveats
```

## Rules
- Match the requested length. "Short" = TL;DR only. "Detailed" = add a short paragraph per section of the source.
- Keep numbers, names and dates exactly as written.
- Only summarize what the source says. Don't add outside facts or opinions.
- If the source argues for something, say "The author argues…" rather than stating it as fact.
- If the text is cut off or unclear, say so at the end.
