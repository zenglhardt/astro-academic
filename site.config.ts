// Site configuration (user-owned).
// Edit this file to personalize your profile, navigation, tags, SEO, and optional integrations.
// See docs/CUSTOMIZATION.md for the full reference.
import { defineSiteConfig } from './src/lib/config';

export default defineSiteConfig({
  // Your live site origin (used for canonical URLs, Open Graph tags, sitemap.xml, and robots.txt).
  url: 'https://heaviside.example',
  // Keep '/' for user/organization sites (<username>.github.io) or custom domains.
  // For GitHub project pages (https://<username>.github.io/<repo>/), set base: '/<repo>'.
  base: '/',

  profile: {
    name: 'Oliver Heaviside',
    shortName: 'O. Heaviside',
    // Author name variants highlighted in bold on the Publications page.
    authorNames: ['Oliver Heaviside', 'O. Heaviside'],
    title: 'Self-Taught Mathematician & Electrical Engineer',
    location: 'Torquay, Devon, UK',
    affiliation: 'Independent Scholar (formerly Great Northern Telegraph Company)',
    email: 'oliver@heaviside.example',
    // Filename inside src/assets/ (supports .jpg, .jpeg, .png, .webp, .avif), or null to hide.
    photo: 'headshot.jpg',
    photoAlt: 'Portrait of Oliver Heaviside',
    links: [
      { label: 'Email', icon: 'mail', href: 'mailto:oliver@heaviside.example' },
      { label: 'Scholar', icon: 'scholar', href: 'https://en.wikisource.org/wiki/Author:Oliver_Heaviside' },
      { label: 'GitHub', icon: 'github', href: 'https://github.com/example/astro-academic' },
      { label: 'ORCID', icon: 'orcid', href: 'https://orcid.org/0000-0000-0000-0000' },
    ],
  },

  nav: [
    { label: 'About', href: '/' },
    { label: 'Publications', href: '/publications/' },
    { label: 'Notes', href: '/notes/' },
    { label: 'Contact', href: '/contact/' },
    { label: 'CV', href: '/pdfs/CV_OliverHeaviside.pdf', external: true },
  ],

  news: {
    enabled: true,
    heading: 'News',
    initialCount: 5,
  },

  publications: {
    enabled: true,
    heading: 'Publications',
    scholarUrl: 'https://en.wikisource.org/wiki/Author:Oliver_Heaviside',
    // Keys must match the `tags` values used in src/data/publications.bib.
    // Set to {} to hide the topic filter bar.
    tags: {
      electromagnetism: 'Electromagnetism',
      calculus: 'Operational Calculus',
      telegraphy: 'Telegraphy',
    },
  },

  seo: {
    description:
      'Oliver Heaviside — self-taught mathematician, physicist, and electrical engineer in Torquay, Devon. Placeholder demo for the academic site template.',
    // Should match --color-paper in src/styles/theme.css.
    themeColor: '#ffffff',
    // Optional filename in src/assets/ for social preview cards (defaults to profile.photo).
    ogImage: undefined,
    // Optional Google Analytics 4 measurement ID (e.g. 'G-XXXXXXXXXX'), loaded only in production builds.
    googleAnalyticsId: undefined,
  },

  fonts: {
    // Option A (default): self-hosted @fontsource imports in src/styles/theme.css.
    // Option B (zero-npm): paste a Google Fonts CSS2 URL here and update --font-sans / --font-mono in src/styles/theme.css.
    googleFontsUrl: undefined,
    preload: [],
  },

  customIcons: {
    // Optional custom inline SVG inner markup (24x24 viewBox, 1.75px stroke).
    // You can also drop .svg files into src/assets/icons/ and reference them by filename.
  },

  footer: {
    copyrightName: 'Oliver Heaviside',
    note: '',
  },
});
