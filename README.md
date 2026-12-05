# astro-academic

A fast, minimal, customizable personal academic website template built with [Astro](https://astro.build), [Tailwind CSS v4](https://tailwindcss.com), BibTeX publications, and Markdown/YAML content. 

I made this template originally for my [research homepage](https://zachary.englhardt.com) as I grew tired of fighting with my old Jekyll stack and wanted something simple and easy to maintain. 

Out of the box, the template ships with a complete fictional demo persona (**Oliver Heaviside**, self-taught mathematician & electrical engineer in Torquay, Devon) so you can see every feature working before you (or your agent) follow along the instructions below to update with your own content and aesthetics. 

## Features

- **Single config entry point (`site.config.ts`):** Profile, links, top navigation, topic filters, SEO metadata, optional Google Fonts, optional GA4, and footer.
- **BibTeX publications (`src/data/publications.bib`):** Automatic sorting by year/month, topic filter tabs, author highlighting, equal-contribution markers, award badges, expandable abstracts, 16:10 paper teasers (`npm run teaser`), and external or local PDF links.
- **Markdown pages & YAML news:** Add any `src/content/pages/<slug>.md` file and link it in `nav` to create a new top-level page automatically; news items support Markdown, paper cross-links, and automatic "Show all / Show fewer" toggling.
- **Clean theme customization (`src/styles/theme.css`):** Semantic color variables with curated accent presets, self-hosted Fontsource fonts or zero-npm Google Fonts, and 20 built-in academic icons plus custom SVG support.
- **Zero-config static deploy:** Works on both root user sites (`https://<username>.github.io/`) and project sites (`https://<username>.github.io/<repo>/`) via GitHub Actions, with automatic `sitemap.xml`, `robots.txt`, `site.webmanifest`, and Open Graph metadata.

---

## Quick Start ("Use this template")

1. Click **Use this template → Create a new repository** on GitHub:
   - For a personal root site (`https://<username>.github.io/`), name the repository **`<username>.github.io`**.
   - For a project site (`https://<username>.github.io/<repo>/`), choose any repository name and set `base: '/<repo>'` in `site.config.ts`.
2. Clone your new repository and run it locally (Node version is pinned in `.nvmrc`):

```bash
# 1. Switch to the Node version in .nvmrc (via nvm, fnm, mise, etc.)
nvm install
nvm use

# 2. Install dependencies
npm install

# 3. Start the dev server (hot reloads on save) at http://localhost:4321
npm run dev
```

### Commands

| Command | What it does |
| :--- | :--- |
| `npm run dev` | Start local development server at `http://localhost:4321` |
| `npm run build` | Build the static production site into `dist/` |
| `npm run preview` | Preview the built `dist/` site locally |
| `npm run check` | Type-check TypeScript/Astro files and validate content schemas |
| `npm run teaser -- <image> <key>` | Crop/frame a paper figure into a 16:10 teaser in `src/assets/teasers/` |

---

## 5-Minute Customization Checklist

Everything you need to personalize lives in a small set of user-owned files:

- [ ] **Identity, links, nav & SEO:** Edit `site.config.ts` (`url`, `base`, `profile`, `nav`, `publications.tags`, `seo`, `footer`).
- [ ] **Colors & fonts:** Edit `src/styles/theme.css` (uncomment an accent preset or set your own colors; optionally swap fonts).
- [ ] **Profile photo:** Replace `src/assets/headshot.jpg` with your own photo (`.jpg`, `.jpeg`, `.png`, `.webp`, or `.avif`) and update `profile.photo` in `site.config.ts` (or set `photo: null` to hide it).
- [ ] **Bio & pages:** Edit `src/content/pages/about.md` and `src/content/pages/contact.md`. Rename, repurpose, or delete the example third page `src/content/pages/notes.md` (and update `nav`).
- [ ] **Publications & teasers:** Replace `src/data/publications.bib` with your BibTeX entries, remove the sample teasers in `src/assets/teasers/`, and generate your own with `npm run teaser -- path/to/figure.png <key>`.
- [ ] **News:** Replace `src/data/news.yaml` with your updates (newest first), or set `news.enabled: false` in `site.config.ts`.
- [ ] **CV & PDFs:** Replace `public/pdfs/CV_OliverHeaviside.pdf` with your CV (update the filename in `site.config.ts` `nav`) and remove `public/pdfs/operators-physical-math.pdf`.
- [ ] **Favicons:** Replace `public/favicon.ico` and the files in `public/favicon/` with your own icon set.
- [ ] **Verify:** Run `npm run check && npm run build` and inspect with `npm run preview`.

For detailed instructions on colors, fonts, icons, custom pages, teasers, SEO, analytics, and `base` paths, see **[docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md)**.

---

## GitHub Pages Deployment

`.github/workflows/deploy.yml` builds and deploys the site automatically on every push to `main`.

1. Open your repository's **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Configure `url` and `base` in `site.config.ts`:
   - **Root user site (`https://<username>.github.io/`):**
     ```ts
     url: 'https://<username>.github.io',
     base: '/',
     ```
   - **Project site (`https://<username>.github.io/<repo>/`):**
     ```ts
     url: 'https://<username>.github.io',
     base: '/<repo>',
     ```
   - **Custom domain (`https://yourdomain.example`):**
     Set `url: 'https://yourdomain.example'`, `base: '/'`, add a `public/CNAME` file containing `yourdomain.example`, and configure DNS + custom domain in **Settings → Pages**.
4. Push to `main` (or trigger the workflow manually under the **Actions** tab).

---

## Project Layout

Template engine files and your personal content/config files are intentionally separated so future template updates stay easy to pull:

```text
site.config.ts              # User-owned: identity, nav, links, tags, SEO, fonts, custom icons
src/
  styles/
    theme.css               # User-owned: @fontsource imports + @theme color/font tokens
    global.css              # Engine: Tailwind utilities and base layout rules
  content/pages/            # User-owned: about.md, contact.md, plus any custom <slug>.md pages
  data/
    publications.bib        # User-owned: BibTeX publication entries
    news.yaml               # User-owned: dated news entries
  assets/
    headshot.*              # User-owned: profile photo (any standard format)
    teasers/                # User-owned: 16:10 paper figures matched by BibTeX key
    icons/                  # User-owned (optional): custom drop-in .svg icons
  components/               # Engine: Icon, News, NewsItem, Publication
  layouts/                  # Engine: Layout (head, SEO, sticky header, footer, GA4)
  lib/                      # Engine: config schema/helpers, icon registry, asset & link helpers
  loaders/                  # Engine: BibTeX and YAML content loaders
  pages/                    # Engine: index, [...slug], publications, 404, sitemap, robots, manifest
public/
  pdfs/                     # User-owned: CV and optional locally hosted paper PDFs
  favicon/ & favicon.ico    # User-owned: site favicon assets
docs/CUSTOMIZATION.md       # Full customization reference
```

---

## Pulling Template Updates (Optional)

If you want to pull future UI improvements or bug fixes from the template repository into your site:

```bash
# One-time setup: point `upstream` at the template repository
git remote add upstream https://github.com/zenglhardt/astro-academic.git
git fetch upstream
```

When a template update is released:

```bash
git fetch upstream
git merge upstream/main
npm install            # only needed if package.json changed
npm run check && npm run build
```

If you created your repository via GitHub's **Use this template** button (which starts with an unrelated initial commit), add `--allow-unrelated-histories` on the **first** merge only, and keep your own personal content files (`site.config.ts`, `src/styles/theme.css`, `src/content/pages/*`, `src/data/*`, `src/assets/*`, `public/*`) on any initial content conflicts:

```bash
git merge upstream/main --allow-unrelated-histories
```

See [docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md#6-publications-news-seo-base-path--template-updates) for more details on keeping engine and content changes cleanly separated.

---

## License

This template — including its source code, documentation, fictional Oliver Heaviside demo content, and generated placeholder figures and PDFs — is released under the [MIT License](LICENSE). The demo portrait (`src/assets/headshot.jpg`) is a circa-1900 photograph of Oliver Heaviside in the public domain ([Wikimedia Commons: File:Oheaviside.jpg](https://commons.wikimedia.org/wiki/File:Oheaviside.jpg)). When you replace the demo content with your own bio, photo, CV, and papers, you retain full rights to your personal content.
