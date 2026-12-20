# AGENTS.md: Shravan

Continue from **PLAN.md**. Milestone 1 (the product surface) is done. The next milestone is accounts and roles.

## Architecture
- Static site, no build step, no framework. Netlify publishes `public/` (see `netlify.toml`).
- `public/index.html`: all CSS (the product owner's original prototype styles first, then an "Additions" block) and the static skeleton. Each screen is a `<section class="view" id="v-<name>">`. The Schemes section keeps its original static markup, and the other sections are rendered by JS.
- `public/app.js`: one IIFE. Hash routing (`#dash #comp #med #vol #emer #pen #sch`), with one `render<Name>()` per view that rewrites its section's innerHTML and rebinds handlers. Session state lives in `state`.
- `public/i18n.js`: `T` holds the original scheme strings per language, and `X` holds the rest, merged into `T`. `t(key)` falls back to English.
- `public/data.js`: `DATA` holds **all sample data**. Text fields are `{en, hi, ...}` objects read with `L(obj)`, which falls back to English. When persistence arrives, replace these fixtures with API calls without changing the render code's data shape.

## Conventions
- Seniors first: tap targets of at least 44px, large text (root font-size is user-adjustable, 14–26px), plain words, one action per button.
- Every new string must be added in all five languages (en, hi, ta, bn, mr).
- Elements with class `adv` are hidden in Simple mode. Keep primary actions free of `adv`.
- High contrast is the `body.hc` class. Add `.hc` overrides for any new coloured component.
- Escape any user-entered text with `esc()` before inserting it into HTML.
- Only UI preferences (language, text size, simple mode, high contrast) go to localStorage. App data must go to Netlify Database in later milestones.

## Non-obvious decisions
- The page is forced into light mode on purpose (later rules in the prototype CSS override dark mode). High contrast is the dark option.
- Voice navigation uses keyword matching in all five languages (`KEYWORDS` in app.js). "Help" opens the Emergency page but does not start the SOS countdown.
- Helpline numbers are real `tel:` links. Personal contacts are demo-only, so they show a toast and do not dial.
- Eligibility rules (`DATA.rules`) are deliberately simple: a minimum age, plus BPL where required.
