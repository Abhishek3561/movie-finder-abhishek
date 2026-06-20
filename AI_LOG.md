# AI Log

## Tools Used
- Claude (claude.ai) — scaffolding components, debugging logic, UI design
- GitHub Copilot — inline autocomplete during development

---

## Best Prompts

**Prompt 1:**
> "Build a Next.js Movie Discovery App using TMDB API with browse, search, detail page, and favorites with localStorage. Use pagination with exactly 12 results per page — NOT infinite scroll. Show loading, error, and empty states."

Why it worked: Specifying constraints upfront (12 per page, no infinite scroll, all states) meant the scaffold matched the spec without needing corrections on those points.

---

**Prompt 2:**
> "Review all my components together and tell me what bugs exist when they interact — don't review each file in isolation."

Why it worked: AI tools tend to review files individually and miss cross-file bugs. Forcing a holistic review surfaced the duplicate favorites systems and the missing page-reset-on-search bug.

---

**Prompt 3:**
> "Make the UI look like a real streaming platform — cinematic dark theme, Bebas Neue for headings, consistent poster heights, rating pills on cards, full-bleed backdrop on detail page."

Why it worked: Giving a concrete visual reference and listing specific design decisions prevented generic output. Naming the typeface eliminated the default sans-serif choice.

---

## What I Fixed Manually

**Bug: Search did not reset page number**
When a user typed a new search query while on page 3, the app fetched page 3 of the new results instead of page 1. The AI-generated useEffect had [query, page] as dependencies but never reset page when query changed.

Fix: Added a separate useEffect that calls setPage(1) whenever query changes.

**Bug: "Next" pagination button had no upper limit**
The AI generated a Next button with no disabled state, so users could page past the last results page and get an empty grid. Fixed by storing total_pages from the TMDB response and disabling the button when page >= totalPages.

**Removed dead code: hooks/useFavorites.js**
The AI generated a custom useFavorites hook that was never imported anywhere. The app already used utils/localStorage.js directly. Deleted the hook to avoid confusion about which favorites system was authoritative.