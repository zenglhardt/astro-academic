# Customization Guide

This guide covers every customization knob built into `astro-academic`. All personal settings, styles, and content live in user-owned files so you rarely need to touch template engine code (`src/layouts/`, `src/components/`, `src/pages/`, `src/lib/`, `src/styles/global.css`).

---

## 1. Colors & Presets (`src/styles/theme.css`)

Colors are defined as semantic Tailwind v4 `@theme` tokens in `src/styles/theme.css`:

| Variable | Default | Used for |
| :--- | :--- | :--- |
| `--color-paper` | `#ffffff` | Page background |
| `--color-surface` | `#f4f7f5` | Subtle cards, abstract panels, tag chips |
| `--color-rule` | `#dfe6e2` | Borders, dividers, hairline rules |
| `--color-ink` | `#141917` | Primary headings and body text |
| `--color-muted` | `#505b56` | Secondary metadata, dates, author lists |
| `--color-accent` | `#1a5d47` | Links, active states, focus rings |
| `--color-accent-bg` | `#eef5f2` | Active filter pills, `#anchor` publication highlight |
| `--color-award` | `#85580a` | Award badge text and star icon |
| `--color-award-bg` | `#fdf8ea` | Award badge background |
| `--color-award-border` | `#e2ca85` | Award badge border |

### Curated Color Presets

`src/styles/theme.css` includes four complete drop-in presets commented directly inside `@theme` (each defining matching `--color-paper`, `--color-surface`, `--color-rule`, `--color-ink`, `--color-muted`, `--color-accent`, and `--color-accent-bg`, in addition to the default **White + PNW Pine**):

| Preset | `--color-paper` | `--color-accent` | `--color-accent-bg` |
| :--- | :--- | :--- | :--- |
| **White + PNW Pine** *(default)* | `#ffffff` | `#1a5d47` | `#eef5f2` |
| **Warm Paper + Oxblood** | `#faf8f5` | `#8b2635` | `#f8ecee` |
| **Cool Mist + Slate Blue** | `#f8fafc` | `#1d4ed8` | `#e8effd` |
| **Warm Cream + Terracotta** | `#fbf7f2` | `#9a3412` | `#faeae2` |
| **Warm Stone + Charcoal** | `#f7f6f3` | `#18181b` | `#eaeae6` |

Copy a preset block into `@theme` (or substitute your institution's brand colors) in `src/styles/theme.css`.

> **Tip:** When choosing a preset whose `--color-paper` is not `#ffffff` (or setting your own background color), update `seo.themeColor` in `site.config.ts` to the same hex value so browser chrome and `site.webmanifest` stay in sync.

---

## 2. Fonts

The template supports two font workflows without editing `Layout.astro`.

### Option A: Zero-npm via Google Fonts

1. Pick your font families on [Google Fonts](https://fonts.google.com/) and copy the CSS2 stylesheet URL.
2. Paste it into `site.config.ts`:
   ```ts
   fonts: {
     googleFontsUrl: 'https://fonts.googleapis.com/css2?family=Inter:ital,wght@0,400..700;1,400..600&family=JetBrains+Mono:wght@400;500&display=swap',
     preload: [],
   },
   ```
3. In `src/styles/theme.css`, remove the `@import '@fontsource-variable/...'` lines and update `--font-sans` and `--font-mono`:
   ```css
   --font-sans: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
   --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
   ```

### Option B: Self-Hosted via Fontsource *(default)*

Self-hosted fonts avoid third-party font requests and work offline. The default setup uses `@fontsource-variable/geist` and `@fontsource-variable/geist-mono`.

To switch to another self-hosted font (for example, `Source Sans 3` or `IBM Plex Sans`):

1. Install the packages:
   ```bash
   npm install @fontsource-variable/inter @fontsource-variable/jetbrains-mono
   ```
2. Replace the `@import` lines at the top of `src/styles/theme.css` and update `--font-sans` / `--font-mono`:
   ```css
   @import '@fontsource-variable/inter';
   @import '@fontsource-variable/jetbrains-mono';

   @theme {
     --font-sans: 'Inter Variable', system-ui, -apple-system, 'Segoe UI', sans-serif;
     --font-mono: 'JetBrains Mono Variable', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
   }
   ```
3. *(Optional)* If you serve local `.woff2` files from `public/fonts/`, you can preload them via `fonts.preload: ['/fonts/my-font.woff2']` in `site.config.ts` (automatically prefixed with `base`).

---

## 3. Icons

Profile link icons (and UI icons) come from a cohesive 24×24, 1.75px-stroke SVG registry in `src/lib/icons.ts`. Reference any icon by name in `site.config.ts` under `profile.links`:

```ts
links: [
  { label: 'Email', icon: 'mail', href: 'mailto:you@example.edu' },
  { label: 'Scholar', icon: 'scholar', href: 'https://scholar.google.com/...' },
  { label: 'GitHub', icon: 'github', href: 'https://github.com/you' },
  { label: 'ORCID', icon: 'orcid', href: 'https://orcid.org/0000-0000-0000-0000' },
],
```

### Built-In Icons (20)

| Name | Use | Name | Use |
| :--- | :--- | :--- | :--- |
| `mail` | Email address | `huggingface` | Hugging Face profile |
| `scholar` | Google Scholar | `youtube` | YouTube channel / talks |
| `github` | GitHub profile | `globe` | Website / lab homepage |
| `linkedin` | LinkedIn profile | `cv` | Curriculum Vitae |
| `orcid` | ORCID iD | `rss` | RSS / Atom feed |
| `x` | X (Twitter) | `calendar` | Office hours / booking |
| `bluesky` | Bluesky profile | `location` | Location pin |
| `mastodon` | Mastodon profile | `external` | External link arrow *(UI)* |
| `arxiv` | arXiv author page | `award` | Award badge star *(UI)* |
| `semantic-scholar` | Semantic Scholar | `chevron` | Expand/collapse chevron *(UI)* |

Unknown icon names fail fast during `npm run build` with a list of valid names.

### Adding Custom Icons

You have two ways to add or override icons (resolution precedence: `customIcons` > `src/assets/icons/*.svg` > built-in registry):

1. **Inline in `site.config.ts` (`customIcons`):** Provide either inner SVG markup for a `24x24` `1.75px`-stroke icon, or a complete `<svg>...</svg>` element:
   ```ts
   customIcons: {
     dblp: '<path d="M5 4h14v16H5z" /><path d="M9 8h6M9 12h6M9 16h4" />',
   },
   ```
2. **Drop-in SVG files (`src/assets/icons/<name>.svg`):** Drop any `.svg` file into `src/assets/icons/` (for example, `src/assets/icons/lab.svg`) and reference it as `icon: 'lab'` in `profile.links`. Use `stroke="currentColor"` (or `fill="currentColor"`) so the icon inherits theme text/hover colors cleanly.

---

## 4. Top Navigation & Custom Markdown Pages

### Editing the Top Menu

The top navigation bar is controlled by `nav` in `site.config.ts`:

```ts
nav: [
  { label: 'About', href: '/' },
  { label: 'Publications', href: '/publications/' },
  { label: 'Notes', href: '/notes/' },
  { label: 'Contact', href: '/contact/' },
  { label: 'CV', href: '/pdfs/CV_OliverHeaviside.pdf', external: true },
],
```

- `external: true` is an explicit per-item toggle on any `nav` entry (whether a PDF, off-site URL, or standalone page): setting `external: true` opens the link in a new tab with an external-link arrow (`↗`) and no active-page underline; omitting it opens in the same tab without an arrow.
- Deleting any item from `nav` (for example, `CV`) removes it cleanly from the top menu.
- Mobile navigation adapts cleanly from 2 up to 6+ items.

### Adding, Renaming, or Removing Markdown Pages

Every `.md` file inside `src/content/pages/` (except `about.md`, which renders as the homepage bio) is **automatically turned into a top-level (or nested) route** at `/<slug>/` by `src/pages/[...slug].astro` and added to `sitemap.xml`:

- `src/content/pages/contact.md` → `/contact/`
- `src/content/pages/notes.md` → `/notes/`
- `src/content/pages/teaching.md` → `/teaching/`

Frontmatter schema:

```markdown
---
title: Teaching
description: Courses, office hours, and mentoring notes. # optional; overrides default meta description
---

Your Markdown content here.
```

Then add `{ label: 'Teaching', href: '/teaching/' }` to `nav` in `site.config.ts`. To remove a page (such as the demo `notes.md`), delete the Markdown file and remove its entry from `nav`.

---

## 5. Pictures, Teasers, PDFs & Favicons

### Profile Photo & Open Graph Image

- Drop your portrait into `src/assets/` in any standard format (`.jpg`, `.jpeg`, `.png`, `.webp`, or `.avif`), e.g. `src/assets/headshot.jpg`.
- Set `profile.photo: 'headshot.jpg'` and `profile.photoAlt` in `site.config.ts`.
- To hide the profile photo completely, set `profile.photo: null`.
- By default, social preview cards (`og:image`) reuse `profile.photo`. To use a dedicated banner image instead, place it in `src/assets/` and set `seo.ogImage: 'social-card.png'` (or `null` to omit).

### Paper Teasers (`npm run teaser`)

Teaser figures are matched automatically by BibTeX citation key in `src/assets/teasers/<key>.{png,jpg,jpeg,webp,avif}`. Papers without a matching teaser file automatically fall back to a clean text-only layout.

Use the bundled helper script to crop and normalize any figure to the site's 16:10 (`1200×750`) frame:

```bash
# Diagrams & plots (default): flattens transparency on white, trims borders, centers with even margins
npm run teaser -- path/to/figure.png my-paper-key

# Photographs: fills the 16:10 frame with smart focal cropping
npm run teaser -- path/to/photo.jpg my-paper-key --photo

# Extract one panel from a multi-panel figure (pixels: left,top,width,height)
npm run teaser -- path/to/big-figure.png my-paper-key --crop 0,0,900,600
```

Because desktop teasers display at `176px` wide, a single bold panel or schematic reads much better than an entire dense multi-panel figure.

### CV & Local Paper PDFs

- Place your CV PDF in `public/pdfs/` (for example, `public/pdfs/CV_YourName.pdf`) and update the `CV` link in `site.config.ts` `nav`.
- For papers that are not hosted externally via `paper = {https://...}`, place the PDF at `public/pdfs/<key>.pdf` (picked up automatically by key) or specify `pdf = {custom-name.pdf}` in `src/data/publications.bib`. If a paper has both `paper` and `pdf`, the hosted `paper` link takes precedence.

### Favicons

Replace these files in `public/` with your own icon set:

- `public/favicon/favicon.svg` — scalable vector icon (supports `@media (prefers-color-scheme: dark)` for dark browser tabs)
- `public/favicon/apple-touch-icon.png` — `180×180` PNG
- `public/favicon/android-chrome-192x192.png` — `192×192` PNG
- `public/favicon/android-chrome-512x512.png` — `512×512` PNG
- `public/favicon.ico` — `32×32` ICO fallback

`site.webmanifest` is generated dynamically at build time from `site.config.ts` (`profile.name`, `profile.shortName`, `seo.themeColor`, `base`), so you do not need to edit a manifest JSON file by hand.

---

## 6. Publications, News, SEO, `base` Path & Template Updates

### Publications (`src/data/publications.bib`)

Paste standard BibTeX entries into `src/data/publications.bib` with lowercase alphanumeric-and-dash citation keys (e.g. `my-paper-2026`). Supported custom fields:

```bibtex
@inproceedings{my-paper-2026,
  title     = {Paper Title Kept Exactly As Written},
  author    = {Doe, Jane and Smith, Alex},
  booktitle = {Proceedings of Example Conference},
  year      = {2026},
  month     = jun,
  venue     = {ExConf 2026},              % short label shown on the site
  tags      = {systems, ai},              % keys defined in site.config.ts publications.tags
  equal     = {Doe and Smith},            % last names for "* Equal contribution"
  award     = {Best Paper Award},         % renders gold award badge
  selected  = {true},                     % true or false
  hidden    = {true},                     % optional: validates entry but keeps it off the site
  paper     = {https://doi.org/...},      % hosted paper URL (overrides local PDF)
  pdf       = {other-name.pdf},           % optional local file in public/pdfs/
  code      = {https://github.com/...},
  project   = {https://...},
  slides    = {https://...},
  video     = {https://...},
  abstract  = {Escape literal percent signs like 95\%. Note: plain text.},
}
```

Related options in `site.config.ts`:
- `profile.authorNames`: array of name variants highlighted in bold on every publication (e.g. `['Jane Doe', 'J. Doe']`).
- `publications.enabled`: set to `false` to omit `/publications/` from the build and sitemap.
- `publications.scholarUrl`: optional link in the Publications page header; omit to hide it.
- `publications.tags`: map of `{ tagKey: 'Display Label' }`; set to `{}` to hide the topic filter bar.

### News (`src/data/news.yaml`)

Add entries newest first; `text` supports full Markdown and optional `pub` cross-links to a visible BibTeX key:

```yaml
- date: 2026-09-01
  text: >-
    Our paper was accepted to **ExConf 2026**! See the [project page](https://example.org).
  pub: my-paper-2026
```

Configure `news.enabled`, `news.heading`, and `news.initialCount` (default `5`) in `site.config.ts`. If `news.yaml` is empty (or `news.enabled: false`), the News section is omitted cleanly.

### SEO, Analytics, Sitemap & Robots

All metadata lives under `seo` in `site.config.ts`:
- `seo.description`: default `<meta name="description">` and Open Graph description (individual Markdown pages can override this with `description:` in frontmatter).
- `seo.themeColor`: `<meta name="theme-color">` and webmanifest color.
- `seo.ogImage`: optional asset filename in `src/assets/` (defaults to `profile.photo`).
- `seo.googleAnalyticsId`: optional GA4 measurement ID (`G-XXXXXXXXXX`), automatically injected only in production builds (never during `npm run dev`).
- `robots.txt` and `sitemap.xml` are generated dynamically at build time using `url`, `base`, enabled sections, and all Markdown pages.

### Deploying Under a Subpath (`base`)

When deploying to a GitHub project page such as `https://<username>.github.io/<repo>/`, set:

```ts
url: 'https://<username>.github.io',
base: '/<repo>',
```

Every internal route, navigation link, Markdown root-relative link, local PDF, favicon, `site.webmanifest`, `robots.txt`, `sitemap.xml`, and `/publications/#<key>` anchor is automatically prefixed via `withBase()`. Keep `base: '/'` when deploying to `<username>.github.io` or a custom domain.

### Pulling Future Template Updates (`upstream`)

Because engine files (`src/layouts/`, `src/components/`, `src/pages/`, `src/lib/`, `src/loaders/`, `src/styles/global.css`) contain no personal content or hardcoded tokens, you can pull template UI upgrades via Git:

```bash
# 1. Add the template repo as `upstream` (once)
git remote add upstream https://github.com/zenglhardt/astro-academic.git

# 2. Fetch and merge updates whenever you want them
git fetch upstream
git merge upstream/main

# 3. Verify locally before pushing
npm install
npm run check && npm run build
```

> **Note:** On the very first merge into a repository created via GitHub's **Use this template** button, pass `--allow-unrelated-histories`. If Git flags conflicts in any user-owned demo files (`site.config.ts`, `src/styles/theme.css`, `src/content/pages/*`, `src/data/*`, `src/assets/*`, `public/*`), keep your versions with `git checkout --ours <path>` and commit the merge. Subsequent merges will apply cleanly to engine files only.
