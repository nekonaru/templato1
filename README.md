<div align="center">
  <h1>Templato1: Multi Persona Portfolio Starter</h1>
  <p><b>Present professional and creative portfolios with bilingual pages, optimized images,<br/>
  and keyboard friendly navigation. No account required.</b></p>

  <a href="https://github.com/your-username/templato1/releases"><img src="https://img.shields.io/github/v/release/your-username/templato1?style=flat-square&color=blue" alt="Release" /></a>
  <a href="https://github.com/your-username/templato1/actions/workflows/ci.yml"><img src="https://github.com/your-username/templato1/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <img src="https://img.shields.io/badge/Astro-7.4-7C3AED?style=flat-square&logo=astro&logoColor=white" alt="Astro" />
  <img src="https://img.shields.io/badge/Platform-Web-0052CC?style=flat-square" alt="Platform" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square" alt="License" />
  <img src="https://img.shields.io/badge/Status-Active-brightgreen?style=flat-square" alt="Status" />
</div>

<br />

**English** | [Bahasa Indonesia](README.id.md)

> [!NOTE]
> This is an empty starter. Add your own identity, projects, photos, and notes before publishing.

---

## Table of Contents

- [About](#about)
- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Usage](#usage)
- [Display Language](#display-language)
- [Project Structure](#project-structure)
- [Development](#development)
- [Testing](#testing)
- [Security](#security)
- [Continuous Integration](#continuous-integration)
- [FAQ](#faq)
- [Author](#author)
- [Adding content](#adding-content)
- [License](#license)

---

## About

**Templato1** is a bilingual portfolio starter built with Astro. It ships three isolated personas in one codebase: a professional home, a creative zine, and a studio console. All content is empty and every identity value is a placeholder.

Content lives in typed data files and JSON collections. Images are optimized at build time, and the interface supports Bahasa Indonesia and English on every page.

> _"Three identities, one system, no duplicated code."_

---

## Features

### Pages

| Feature | Description |
|---------|-------------|
| **Three homes** | Professional CV, creative zine, and studio console on separate routes |
| **Content pages** | About, education, skills, projects, gallery, notes, karya, manifesto, and more |
| **Empty states** | Every list explains what to add and which file to edit |
| **Contact** | Form with honeypot, email fallback, copy button, and social links |
| **Workspace** | Per persona collections, preferences, widgets, export, import, transfer, and reset |
| **Tags** | Global tag index and per tag pages across projects, notes, works, and photos |
| **Markdown notes** | Tables, callouts, footnotes, task lists, and lightweight code highlighting |

### Content engine

| Feature | Description |
|---------|-------------|
| **Drafts and scheduling** | Entries with `draft: true` or a future `publishAt` are left out of production builds |
| **Series navigation** | Previous and next links between notes in the same series |
| **Related content** | Suggestions ranked by shared tags and category |
| **Reading position** | Resume where you stopped on each note, per persona |
| **Table of contents spy** | The active section is highlighted while scrolling |
| **Tag feeds** | RSS per tag in addition to the main notes feed |

### Media

| Feature | Description |
|---------|-------------|
| **Gallery layouts** | Grid, masonry, and justified modes, remembered per persona |
| **Photo map** | Optional latitude and longitude are plotted on a simple SVG map |
| **Lightbox tools** | Fullscreen, download, share, zoom, and keyboard navigation |
| **Slideshow controls** | Play, pause, and a selectable interval |

### Interface

| Feature | Description |
|---------|-------------|
| **Isolated personas** | Each route keeps its own storage, links, navigation, and visual identity |
| **Persona switch** | Header control opens an explicit dialog with three destinations |
| **Theme control** | Light, dark, sepia, midnight, and contrast presets, plus a custom accent and font pair |
| **Bilingual UI** | Indonesian and English text switch without a page reload, and the choice survives navigation and tabs |
| **Command palette** | Ctrl or Cmd plus K searches with arrow keys, per persona history, and `>`, `/`, `#` prefixes |
| **Personalization** | Reading mode, density, accent picker, font pairs, and shortcut editor |
| **Reduced motion** | Animations fall back to final states when the system requests less motion |

### Technical

| Feature | Description |
|---------|-------------|
| **Build time images** | WebP output with lazy loading and reserved dimensions |
| **Design tokens** | One persona config generates colors, spacing, type scale, radius, and motion |
| **Typed data** | Profile, projects, gallery, notes, timeline, and skills live in typed modules |
| **Authoring tools** | Scaffold new entries and validate slugs and image references |
| **SEO and feeds** | Canonical URLs, Open Graph tags, Article and Person schema, hreflang, per persona sitemaps, robots, and RSS |
| **Automated gates** | Typecheck, tests with coverage, i18n parity, build, link scoping, dash and secret scans, link check, accessibility, meta, and performance audits |

---

## Requirements

| Dependency | Minimum Version | Notes |
|------------|-----------------|-------|
| **Node.js** | 24 | Required to build and preview locally |
| **npm** | 11 | Ships with Node.js 24 |

> [!TIP]
> You do not need a local Node installation to read the site. Open the hosted version instead.

### Never used a terminal? Start here

<details>
<summary><b>How to open a terminal on Windows</b></summary>

1. Press the **Windows** key, type `PowerShell`, then press **Enter**
2. A blue window opens. That is where you type commands
3. Every `npm ...` or `git ...` command in this guide is typed in that window, followed by **Enter**

</details>

---

## Installation

### Option A: Open the hosted site

1. Open `https://your-username.github.io/templato1/`
2. Use the header controls to switch persona, theme, and language

### Option B: Build from source (for development)

#### 1. Get the project code

<details>
<summary><b>I have Git installed</b></summary>

```bash
git clone https://github.com/your-username/templato1.git
cd templato1
```

</details>

<details>
<summary><b>I don't have Git</b></summary>

1. Open the repository page on GitHub
2. Click the green **`Code`** button, choose **`Download ZIP`**
3. Extract the ZIP to a folder of your choice
4. In the terminal, go into the extracted folder

```bash
cd Downloads/templato1-main
```

</details>

#### 2. Install dependencies and verify

```bash
npm ci
npm run verify
```

> [!IMPORTANT]
> `npm run verify` must finish with zero errors and all tests passing.

#### 3. Run the site

```bash
npm run dev
```

Open the local URL printed by Astro. Use `npm run build` and `npm run preview` to check the production output.

---

## Usage

### First launch

1. Open the home page and choose a persona with the toggle in the header
2. Switch theme or language with the neighboring controls
3. Press Ctrl or Cmd plus K to open the command palette

> [!NOTE]
> Preferences are stored in the browser. They do not require an account.

### Everyday use

- Filter **Projects** by category and open a detail page
- Filter **Gallery** and navigate photos with the arrow keys or swipe
- Read **Notes** and share the RSS feed
- Copy the email address or download the CV from the header and footer

---

## Display Language

The interface is available in **Bahasa Indonesia** and **English**.

1. Click the **ID** button in the header
2. The label changes to **EN** and every bilingual text node switches language
3. The choice is remembered between sessions

---

## Project Structure

```
templato1/
├── .github/
│   └── workflows/
│       ├── ci.yml                 # typecheck, tests, build, scans
│       └── deploy.yml             # GitHub Pages deployment
├── public/                        # favicon, CV, OG image, robots
├── scripts/                       # migration and verification scripts
├── src/
│   ├── assets/                    # source images, optimized at build time
│   ├── components/                # layout, header, footer, cards, dialogs
│   ├── data/                      # profile, projects, gallery, notes, skills
│   ├── i18n/                      # UI dictionary
│   ├── pages/                     # routes and RSS endpoint
│   ├── scripts/                   # client interactions
│   ├── styles/                    # design tokens and global CSS
│   └── types.ts                   # shared content types
├── test/                          # content and structure tests
├── astro.config.mjs               # site URL and base path
├── README.md                      # main documentation (English)
└── README.id.md                   # documentation (Bahasa Indonesia)
```

---

## Development

### Changing content

1. Edit the relevant file in `src/data/`
2. Run `npm run verify`
3. Commit the data change with a `docs:` or `feat:` message

### Changing visual style

1. Edit `src/styles/tokens.css` for color, spacing, type, and motion
2. Edit `src/styles/global.css` for shared component styles
3. Run `npm run dev` and check both themes and both personas

> [!WARNING]
> Files in `src/data/gallery.ts` and `src/data/notes.ts` are generated by `npm run migrate`. Change the migration script or the source site instead of editing them by hand.

---

## Testing

Verification before every push, all commands must be clean:

```bash
npm run verify
npm run build && npm run links
```

| Check | Requirement |
|-------|-------------|
| `npm run check` | Zero TypeScript and Astro diagnostics |
| `npm test` | All tests pass with coverage at or above the configured thresholds |
| `npm run build` | Static output builds without errors |
| `npm run lint:dash` | No em dash or en dash in source files |
| `npm run links` | No broken internal links in the build output |
| `npm run lint:secrets` | No credential patterns in the repository |
| `npm run audit:a11y` | Heading order, labels, and alt text on the built site |
| `npm run audit:meta` | Unique titles plus canonical, OG, hreflang, and lang on every page |
| `npm run i18n:parity` | Every UI key exists in both languages |
| `npm run audit:perf` | JS and file size stay within budget |
| `npm run audit:lighthouse` | Lighthouse style proxy checks on key pages |
| `npm run validate:content` | No duplicate slugs, ids, or missing image references |

Lints are enforced by the scripts in `package.json` and by the pre-commit hook installed with `node scripts/install-hooks.mjs`.

---

## Security

The site has no accounts or server side storage. Form input is validated in the browser, a honeypot discards automated submissions, secrets are scanned before every commit, dependencies are audited in CI, and the published site is served over HTTPS.

> [!NOTE]
> To report a vulnerability, use the private route described in [`SECURITY.md`](SECURITY.md).

---

## Continuous Integration

| Workflow | Purpose |
|----------|---------|
| `ci.yml` | Typecheck, tests, build, punctuation, link, secret, and dependency checks |
| `deploy.yml` | Build and publish the site to GitHub Pages from `main` |

Enable GitHub Pages in the repository settings and choose GitHub Actions as the source before the first deploy. `netlify.toml` is included as an alternative deployment target.

---

## FAQ

<details>
<summary><b>Why are there two personas?</b></summary>

The older site had two separate portfolios. They now share one codebase, and the persona control changes accents and portraits without a second site.

</details>

<details>
<summary><b>Does the contact form store messages?</b></summary>

No backend is configured by default. The form opens a prefilled email. Set `PUBLIC_FORM_ENDPOINT` to a trusted form service to deliver messages through HTTP instead.

</details>

<details>
<summary><b>Where do the photos come from?</b></summary>

They are migrated from the older portfolio and stored in `src/assets/galeri`. Astro converts them to WebP at build time.

</details>

---

## Author

<div align="center">

| [![Nicolas Dwi Dharma](https://github.com/nekonaru.png?size=100)](https://github.com/nekonaru) |
|:---:|
| **Nicolas Dwi Dharma** |
| [github.com/nekonaru](https://github.com/nekonaru) |

</div>

---

## Adding content

Use the authoring scripts to add an entry without editing array syntax by hand.

```bash
npm run scaffold -- project my-project
npm run scaffold:interactive
npm run content:status
npm run content:preview
npm run validate:content
npm run audit:a11y
```

`npm run scaffold` appends a minimal entry to the matching file and refuses duplicate slugs or ids. Supported types: `project`, `note`, `photo`, `service`, `episode`, `video`, `lab-note`, `case-study`.

| Type | File |
|------|------|
| `project` | `src/data/projects.ts` |
| `note` | `src/data/notes.ts` |
| `photo` | `src/data/gallery.ts` |
| `service` | `src/content/services.json` |
| `episode` | `src/content/episodes.json` |
| `video` | `src/content/videos.json` |
| `lab-note` | `src/content/labNotes.json` |
| `case-study` | `src/content/caseStudies.json` |

Replace the placeholder values in the new entry with your own content. Put images in `src/assets/` and update the import in the data file. Sample entries for every collection are in `examples/`. That folder is documentation only and is not imported by the build.

Optional fields on most entries: `tags` (array of strings, powers the tag pages, related content, and tag feeds), `draft: true` (hidden from production builds), and `publishAt` (ISO date, hidden until that date). Gallery photos also accept `album`, `camera`, `date`, `location`, `lat`, and `lng`.

`npm run scaffold:interactive` asks for the type and slug. `npm run content:status` reports which collections are still empty. `npm run content:preview` writes a self contained HTML preview into `preview/`, which is ignored by git. `npm run validate:content` checks duplicate slugs and ids, image references under `src/assets/`, and the JSON collections in `src/content/`. `npm run audit:a11y` checks heading order, labels, and alt text on the built site. Run these before every commit.

---

## License

MIT. See [LICENSE](LICENSE).
