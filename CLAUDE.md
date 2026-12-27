# timmetz.nl

Personal website for Tim Metz: everything he made since 1998 on one line, plus the archive of his writing. Static site built with Astro 6 and plain CSS, deployed on Cloudflare Pages.

## Project structure

```
src/
├── content.config.ts          # Schemas of all collections (Zod)
├── content/
│   ├── projects/              # Project .md files
│   ├── writing/               # Article .md files, hosted here or pointers to another site
│   ├── workflows/             # Workflow and command .md files (none yet, page hidden)
│   └── work/                  # Jobs, .md files
├── data/
│   ├── media.json             # Interviews, podcasts, talks, press, awards, videos
│   ├── selected.ts            # The best articles with one line each; the first six are on the homepage
│   └── series.ts              # Article series in reading order
├── lib/
│   ├── timeline.ts            # Turns jobs, projects, articles, and media into bars, rings, and ticks
│   ├── writing.ts             # Every query on the articles (topics, series, related, reading time)
│   ├── topics.ts              # The 11 topics and the article kinds
│   ├── dates.ts               # All date formats, in UTC
│   ├── schema.ts              # JSON-LD
│   └── og.ts                  # Draws the social preview images
├── layouts/Base.astro         # HTML shell: sidebar on desktop, top bar on phones, theme button
├── components/
│   ├── Line.astro             # The whole career on one line (home, top of Timeline)
│   ├── YearTrack.astro        # One year on its own line (Timeline, article header)
│   ├── YearBars.astro         # Articles per year behind a topic
│   ├── WritingRow.astro       # An article in a list
│   ├── TimelineArticle.astro  # An article in a year on the Timeline
│   ├── ProjectCard.astro, Glyph.astro, Legend.astro, Out.astro
│   └── SEOHead.astro          # Meta tags
├── pages/                     # index, timeline, media, about, 404, projects/, writing/ (index, article,
│                              # topics/, series/, Markdown version), og/, rss.xml, llms.txt
├── scripts/tooltip.ts         # Names the mark under the pointer on a year track
└── styles/
    ├── global.css             # Fonts, colors, reset, shared classes
    └── prose.css              # Article text
public/
├── fonts/                     # Self-hosted Instrument Sans, Literata, JetBrains Mono (OFL)
├── images/
├── _redirects, _headers       # Cloudflare Pages
└── realm-of-lewilyn/, koh-tan-eco-trail/, focus-and-flow/   # Separate pages with their own code
functions/realm-of-lewilyn/    # Pages Functions: send that page's videos in parts, which Safari and iPhones need
```

## Conventions

* **"Writing" not "Blog"** — use "Writing" in all UI, URLs, and references

* **Date format:** `MM.DD` zero-padded dot notation (02.10, 11.22) in JetBrains Mono, under a year heading or after the year (2015.11.10)

* **No stars** in writing lists — removed during Phase 0 review

* **Interface copy:** labels, numbers, and standard button words, never a sentence that explains the screen

* **Collection name:** `writing` (not `blog`) in content config and everywhere

* **Footnotes:** Supported via remark-gfm on all Markdown content

* **Animalz and We Eat Robots articles are excerpts only:** an article whose original is online on animalz.co or weeatrobots.com is a pointer entry (`originalUrl`, `sourceName`, `excerpt`), never the full text. The We Eat Robots archive posts hosted in full are the exception, because their originals are gone.

* **Recovered articles carry a marker:** an article hosted here because its original site removed it opens with "Originally published on (site) on (date)" and a link to the archived copy, as the KaiOS articles do.

* **Refreshed articles:** `pubDate` stays the original date; `updatedDate` adds a "refreshed" date beside the title in the Writing list, pointer entries included.

* **Saent note:** `saentEnded: true` on an article that offers the Saent button, app, or community shows a note above the text that they are gone. The text itself stays as it was.

* **Minor articles:** `minor: true` marks expired announcements and release notes. They stay in the archive in gray and are never recommended.

* **Facts under a mark:** the line is drawn from real entries only. A date that is known to the year is written as a year, never guessed.

* **Hidden pages:** `src/pages/_workflows/` is the Workflows page, hidden while its collection is empty (Astro skips underscore-prefixed paths). Rename it back to `workflows/` and remove the `/workflows` lines in `public/_redirects` to bring it back.

## Content operations

| Operation       | Action                                                          |
| --------------- | --------------------------------------------------------------- |
| Add project     | Create `src/content/projects/{slug}.md` with schema frontmatter |
| Add writing     | Create `src/content/writing/{slug}.md`; the first of `topics` decides the related articles |
| Add to a series | Add the article id to `src/data/series.ts`                      |
| Feature writing | Edit `src/data/selected.ts` (id and one line, in display order) |
| Add work entry  | Create `src/content/work/{slug}.md`                             |
| Add media entry | Add an object to `src/data/media.json`; `project` lists it on that project's page |
| Deploy          | Commit + push to main → auto-build on Cloudflare Pages          |

The Timeline, the counts, the topic pages, the preview images, RSS, and `llms.txt` follow from these files. After a content change run `npm run build` (it fails on an unknown topic, a missing field, or an id that doesn't exist) and `python3 scripts/audit-site.py` (missing images, dead local links, Markdown debris).

## Medium archive

`assets.md` locates the private account export, original images, import manifests, and verification receipts. `scripts/import-medium.py` imports from that archive; `scripts/medium-existing-map.json` maps Medium IDs to existing website articles. The importer checks recorded hashes before overwriting generated content. `scripts/audit-medium.py --archive <archive-directory>` compares the built pages in `dist/` with the original export; its Python environment needs `lxml`.

Hosted articles use their website URL as canonical. The optional `mediumUrl` field adds the reader-facing link to the Medium copy. Medium-side canonical links and article notes are separate published settings; their verification receipts live with the private archive.

## Content migration debris

Most posts in `src/content/writing/` were exported from Webflow, and the export left artifacts that render as visible junk. When a post looks wrong, check these before anything else:

```bash
grep -rn "^\[$" src/content/                        # linked images broken by blank lines inside the link text
grep -rn "document.write\|createElement" src/content/  # embed scripts dumped as body text
```

A linked image must sit on one line — `[![alt](img)](url)`. Markdown does not allow blank lines inside link text, so the split form renders as three paragraphs: a literal `[`, the image, and a literal `](url)`.

Not every `<iframe>` in the content is a real element; some live inside a `document.write('...')` string and render as text. Grep for the script call, not the tag.

## Design system

* **One idea:** one line, from 1998 to today. Jobs are bars, projects rings, writing orange ticks, media ink ticks. `Glyph.astro` holds the four marks.

* **Fonts:** Literata for what Tim wrote (titles of articles, article text, the story on About). Instrument Sans for everything else, including lines written about his work. JetBrains Mono for dates only.

* **Color:** ink on white, or white on ink. Orange (`--mark`: light `#d63a0f`, dark `#ff6f3c`) means his writing, and links. All colors are variables at the top of `global.css`.

* **Font metrics:** the `@font-face` overrides center capitals in the line box, so `align-items: center` lines a mark up with its text. Keep them when a font changes. Safari reads these overrides only from version 27.3, so the two Literata files in `public/fonts/` carry the same numbers inside (ascender 930, descender -230, line gap 0). Repeat that with fontTools when Literata is replaced, under a new file name, because fonts are cached for a year.

* **Layout:** left sidebar from 1000px (200px, 240px from 1500px), top bar below that. Article text is 644px wide.

* **Dark mode:** `class="dark"` on `<html>`, localStorage + system preference

## Commands

```bash
npm run dev        # Dev server at localhost:4321
npm run build      # Static build to dist/
npm run preview    # Preview production build
```

Node 22 (`.node-version`). Astro stays on version 6 until the build machine and this Mac run Node 22.23 or later, which Astro 7 needs.

## Planning docs

* `docs/planning/PLAN.md` — Full implementation plan with phases

* `docs/planning/DESIGN_RESEARCH.md` — Design decisions and reference review

## People

* **Tim Metz** — Site owner, product manager. Non-technical; reviews output in browser.
