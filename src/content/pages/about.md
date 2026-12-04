---
title: About
---

Hello from Torquay, Devon — I'm **Oliver Heaviside**, standing in as the fictional demo persona for this minimal academic website template (having already condensed Maxwell's twenty equations down to four, keeping a personal site simple felt only natural).

This is a fast, lightweight static site built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com). Every personal setting, style token, and content file is cleanly separated from the layout engine so you can make the site your own in minutes — and still pull future UI updates without merge headaches:

- **Identity, icons & top menu** (`site.config.ts`): Set your name, title, affiliation, social/academic links (20 built-in icons plus custom SVGs), top navigation bar, SEO metadata, optional Google Analytics, and section toggles.
- **Colors & fonts** (`src/styles/theme.css`): Customize the palette with semantic CSS variables (including curated accent presets ready to uncomment) and switch between self-hosted Fontsource fonts or zero-npm Google Fonts.
- **Markdown pages** (`src/content/pages/`): Edit this bio (`about.md`) and [Contact](/contact/), or drop in any new `.md` file — like the sample [Notes](/notes/) page — and link it in `nav` to create a new top-level page automatically.
- **Publications & news** (`src/data/`): Maintain your [Publications](/publications/) in a single `publications.bib` file (with topic filters, author highlighting, award badges, expandable abstracts, and `npm run teaser` figures) and dated announcements below in `news.yaml`.
- **Photos, favicons & PDFs** (`src/assets/`, `public/`): Swap in your own portrait (`.jpg`, `.png`, `.webp`, or `.avif`), paper teasers, favicons, and CV PDF.

Explore the demo [Publications](/publications/), [Notes](/notes/), and [Contact](/contact/) pages to see everything in action, then check `README.md` and `docs/CUSTOMIZATION.md` to get started with your own site.
