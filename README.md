# Shri Shri Pulmocare & Allergy Clinic: website

Website for Dr. R. Suresh, MBBS, MD (Pulmonary Medicine), Hanamkonda, Warangal.
Built section by section; each section is approved before the next is started.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script | What it does |
| --- | --- |
| `npm run build` | Production build. Clears the previous build first (`scripts/clean-build.mjs`), which avoids `EPERM` errors on Windows/OneDrive. Set `SITE_URL` to the live domain if it differs from `content/site.json` |
| `npm run lint` / `npm run typecheck` | Checks |
| `npm run drafts` | Lists every `[DRAFT]` sentence in `/content` into `CLIENT_TODO.md` |
| `npm run drafts:check` | Fails while any draft remains. Run before launch |
| `npm run icons` | Remakes the 512px app icons in `public/icons` from `public/logo.png` (`scripts/app-icons.mjs`) |

## Search engines before launch

`content/site.json` → `SITE_INDEXABLE` decides whether search engines may index the site. While it is `false`,
every page carries `<meta name="robots" content="noindex, nofollow">` and `/sitemap.xml` is a 404. `robots.txt`
stays open, so crawlers can fetch the pages and read the noindex.

**Set `SITE_INDEXABLE` to `true` only after the launch checklist in `CLIENT_TODO.md` is complete**, then rebuild.

## Review mode

The live build hides everything that is only there for review. To see unconfirmed content outlined in
yellow with notes, placeholder values, unpublished blog posts and the booking form's developer note, turn on review mode:

```bash
NEXT_PUBLIC_REVIEW_MODE=true npm run dev        # bash
$env:NEXT_PUBLIC_REVIEW_MODE="true"; npm run dev  # PowerShell
```

or put `NEXT_PUBLIC_REVIEW_MODE=true` in `.env.local`. It is read at build time, so restart `npm run dev` after changing it.

## Routes

| Route | What is on it |
| --- | --- |
| `/` | Hero, years band, mission and vision, about teaser, map (`#map`), clinic photos, WhatsApp band (`#whatsapp`) |
| `/services` | Services, conditions, first visit (`#visit-process`), questions (`#questions`), book button |
| `/why-us` | Mission and vision in full, why patients come here |
| `/gallery` | Clinic photos; "Photos coming soon" while there are fewer than 3 |
| `/blog`, `/blog/[slug]` | Published posts. Not launched: `/blog` is noindex and the blog is left out of the sitemap |
| `/about` | Bio, qualifications, pull line, portrait |
| `/book` | Booking form |
| `/privacy`, `/terms` | Placeholders, kept out of search |
| `/styleguide` | Internal design reference. `npm run dev` only (noindex); a 404 in production builds |
| 404, errors | `src/app/not-found.tsx`, `error.tsx`, `global-error.tsx`; words in `content/errors.json` |
| `/robots.txt` | Open to all crawlers, with explicit groups for AI crawlers (`src/app/robots.ts`). Sitemap line once indexable |
| `/llms.txt` | Plain-text summary for AI assistants, built from approved content only (`src/app/llms.txt/route.ts`) |
| `/manifest.webmanifest` | Web app manifest and icons (`src/app/manifest.ts`) |

## Where things live

```
content/            All visible copy, one JSON file per section. Edit words here, never in components.
  site.json         Clinic facts: name, doctor, address, phone, hours, navigation, DOCTOR_PHOTO_ENABLED
  blog/             One JSON file per post; the file name is the web address
  styleguide.json   Copy for the /styleguide test page
src/app/
  globals.css       Design tokens (colour, type, spacing, measure) and the section fade-up
  styleguide/       Part 0 test page: colours, type, buttons, panels, grid
src/components/     Page sections, plus Container, Grid, Section, Button
src/lib/
  content.ts        Loads content; strips review markers when rendering
  blog.ts           Reads posts from content/blog
  metadata.ts       Title, description, canonical and sharing text for a page
  structured-data.ts  JSON-LD built from the content files
  tokens.ts         Colour hex values for contrast checks (mirror of globals.css)
scripts/drafts.mjs  Builds the draft list in CLIENT_TODO.md
CLIENT_TODO.md      Facts and approvals we still need from the clinic
docs/review/        Screenshots at 375px and 1440px for each review (not committed)
```

## Content rules

- Clinical and marketing sentences are stored one per string and start with `[DRAFT]` until the doctor approves them.
  The marker never renders. Remove it only after approval, then run `npm run drafts`.
- Tests and equipment are marked `[CONFIRM WITH CLINIC]` and stay off the live site until the marker is removed.
- Never use a raw content string as a React `key`: keys are serialized into the page, marker included.
- Placeholders such as `[PHONE]` and `[HOURS]` stay in `content/site.json` until the clinic supplies them.
- Indian English spelling. No superlatives, outcome claims, statistics or testimonials (NMC ethical advertising guidelines, 6 October 2026; see `CLIENT_TODO.md`).

## Design tokens

Defined once in `src/app/globals.css` with Tailwind's `@theme`, so each is both a CSS variable
(`var(--color-teal)`) and a utility (`bg-teal`). Tailwind's default palette is switched off.
Spacing runs on an 8px base: `p-1` is 8px, `p-3` is 24px, `p-12` is 96px.
