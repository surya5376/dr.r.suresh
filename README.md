# Shri Shri Pulmocare & Allergy Clinic: website

Website for Dr. R. Suresh, MBBS, MD (Pulmonary Medicine), Hanamkonda, Warangal.
Built section by section; each section is approved before the next is started.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000 (redirects to /styleguide for now)
```

| Script | What it does |
| --- | --- |
| `npm run build` | Production build. Clears the previous build first (`scripts/clean-build.mjs`), which avoids `EPERM` errors on Windows/OneDrive. Set `SITE_URL` to the live domain if it differs from `content/site.json` |
| `npm run lint` / `npm run typecheck` | Checks |
| `npm run drafts` | Lists every `[DRAFT]` sentence in `/content` into `CLIENT_TODO.md` |
| `npm run drafts:check` | Fails while any draft remains. Run before launch |

## Review mode

The live build hides everything that is only there for review. To see unconfirmed content outlined in
yellow with notes, placeholder values and the booking form's developer note, turn on review mode:

```bash
NEXT_PUBLIC_REVIEW_MODE=true npm run dev        # bash
$env:NEXT_PUBLIC_REVIEW_MODE="true"; npm run dev  # PowerShell
```

or put `NEXT_PUBLIC_REVIEW_MODE=true` in `.env.local`. It is read at build time, so restart `npm run dev` after changing it.

## Where things live

```
content/            All visible copy, one JSON file per section. Edit words here, never in components.
  site.json         Clinic facts: name, doctor, address, phone, hours
  styleguide.json   Copy for the /styleguide test page
src/app/
  globals.css       Design tokens (colour, type, spacing, measure) and the section fade-up
  styleguide/       Part 0 test page: colours, type, buttons, panels, grid
src/components/     Container, Grid, Section, Button
src/lib/
  content.ts        Loads content; strips [DRAFT] markers when rendering
  tokens.ts         Colour hex values for contrast checks (mirror of globals.css)
scripts/drafts.mjs  Builds the draft list in CLIENT_TODO.md
CLIENT_TODO.md      Facts and approvals we still need from the clinic
docs/review/        Screenshots at 375px and 1440px for each review (not committed)
```

## Content rules

- Clinical sentences are stored one per string and start with `[DRAFT]` until the doctor approves them.
  The marker never renders. Remove it only after approval, then run `npm run drafts`.
- Placeholders such as `[PHONE]` and `[HOURS]` stay in `content/site.json` until the clinic supplies them.
- Indian English spelling. No superlatives, outcome claims, statistics or testimonials.

## Design tokens

Defined once in `src/app/globals.css` with Tailwind's `@theme`, so each is both a CSS variable
(`var(--color-teal)`) and a utility (`bg-teal`). Tailwind's default palette is switched off.
Spacing runs on an 8px base: `p-1` is 8px, `p-3` is 24px, `p-12` is 96px.
