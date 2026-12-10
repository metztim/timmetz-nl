# timmetz.nl

Personal website for Tim Metz. Static site built with Astro 5 + Tailwind 4, deployed on Cloudflare Pages.

## Project structure

```
src/
├── content.config.ts          # Content collection schemas (Zod)
├── content/
│   ├── projects/              # Project .md files
│   ├── writing/               # Writing/blog .md files
│   ├── workflows/             # Workflow and command .md files
│   ├── work/                  # Work history .md files
│   └── media/                 # Media/press .md files
├── layouts/
│   ├── Base.astro             # HTML shell, sidebar + mobile nav
│   └── Post.astro             # Writing post layout (prose styling)
├── components/
│   ├── Sidebar.astro          # Desktop left sidebar
│   ├── MobileNav.astro        # Mobile top nav
│   ├── MobileFooter.astro     # Mobile footer with social links
│   ├── ThemeToggle.astro      # Dark/light mode toggle
│   └── SEOHead.astro          # Meta tags, OG
├── pages/
│   ├── index.astro            # Homepage hub
│   ├── about.astro            # Bio, work history
│   ├── projects/
│   │   ├── index.astro        # Project listing (grouped by status)
│   │   └── [...slug].astro    # Project detail
│   └── writing/
│       ├── index.astro        # Writing listing (year-grouped)
│       └── [...slug].astro    # Writing detail
├── styles/
│   └── global.css             # Theme, typography, prose, footnotes
└── lib/                       # Utilities (future: OG image generation)
public/
├── fonts/                     # Self-hosted Inter + JetBrains Mono
├── favicon.svg
└── images/
```

## Conventions

* **"Writing" not "Blog"** — use "Writing" in all UI, URLs, and references

* **Date format:** `MM.DD` zero-padded dot notation (02.10, 11.22) in JetBrains Mono

* **No stars** in writing lists — removed during Phase 0 review

* **Collection name:** `writing` (not `blog`) in content config and everywhere

* **Footnotes:** Supported via remark-gfm on all Markdown content

* **Animalz and We Eat Robots articles are excerpts only:** an article whose original is online on animalz.co or weeatrobots.com is a pointer entry (`originalUrl`, `sourceName`, `excerpt`), never the full text. The We Eat Robots archive posts hosted in full are the exception, because their originals are gone.

* **Recovered articles carry a marker:** an article hosted here because its original site removed it opens with "Originally published on (site) on (date)" and a link to the archived copy, as the KaiOS articles do.

* **Refreshed articles:** `pubDate` stays the original date; `updatedDate` adds a "refreshed" date beside the title in the Writing list, pointer entries included.

* **Hidden pages:** `src/pages/_workflows/` is the Workflows page, hidden while its collection is empty (Astro skips underscore-prefixed paths). Rename it back to `workflows/` and remove the `/workflows` lines in `public/_redirects` to bring it back.

## Content operations

| Operation       | Action                                                          |
| --------------- | --------------------------------------------------------------- |
| Add project     | Create `src/content/projects/{slug}.md` with schema frontmatter |
| Add writing     | Create `src/content/writing/{slug}.md` with schema frontmatter  |
| Add work entry  | Create `src/content/work/{slug}.md`                             |
| Add media entry | Create `src/content/media/{slug}.md`                            |
| Deploy          | Commit + push to main → auto-build on Cloudflare Pages          |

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

* **Fonts:** Inter (variable, self-hosted), JetBrains Mono (self-hosted)

* **Accent:** Terracotta — light `#c05030`, dark `#e07050`

* **Layout:** Left sidebar 200px desktop, top nav mobile (breakpoint 767px)

* **Prose max-width:** 640px

* **Dark mode:** `class="dark"` on `<html>`, localStorage + system preference

## Commands

```bash
npm run dev        # Dev server at localhost:4321
npm run build      # Static build to dist/
npm run preview    # Preview production build
```

## Planning docs

* `docs/planning/PLAN.md` — Full implementation plan with phases

* `docs/planning/DESIGN_RESEARCH.md` — Design decisions and reference review

## People

* **Tim Metz** — Site owner, product manager. Non-technical; reviews output in browser.
