## v6.1.0

Polish pass: dependency security, reusable canvas field, and analytics controls.

### New features

- **Analytics range filter.** Switch between all time, 30 days, and 7 days, with CSV names that match the range.
- **Multiple canvas fields.** The animated canvas can now appear more than once per page and is demonstrated in the component lab.

### Improvements

- **Meta audit in verify.** Unique titles and SEO tags are checked in the main verification chain.
- **Audit documentation.** README lists every audit command next to the checks it performs.
- **Dependency overrides.** Pinned `css-select` and `css-what` to patched versions, clearing four moderate advisories without downgrading Astro.
- **Lab coverage.** Every shared primitive is now exercised, including the canvas field.

### Bug fixes

- **Canvas field id collision.** Replaced the fixed element id with a guarded data attribute so repeated instances no longer conflict.

## v6.0.0

A large feature release across content, media, personalization, discovery, and the build pipeline.

### New features

- **Tag system.** Tag pages, tag chips on detail pages, related content, and RSS per tag.
- **Drafts and scheduling.** `draft` and `publishAt` fields keep entries out of production builds.
- **Series navigation.** Previous and next links between notes.
- **Reading position.** Resume where you stopped on each note, per persona.
- **Markdown extensions.** Tables, callouts, footnotes, task lists, duplicate heading ids, and lightweight code highlighting.
- **Gallery layouts.** Grid, masonry, and justified, remembered per persona.
- **Photo map.** Optional coordinates rendered as a simple SVG map.
- **Lightbox tools.** Fullscreen, download, and share.
- **Slideshow interval.** Choose 2, 4, or 6 seconds.
- **Theme presets.** Sepia, midnight, and contrast join light and dark.
- **Font pair selector.** Five combinations stored per persona.
- **Reading mode.** Distraction free layout.
- **Mood journal.** Daily mood and note with a year heatmap and streak.
- **Focus stats.** Sessions and a 14 day chart.
- **Shortcut editor.** Rebind keys with conflict detection.
- **Theme editor.** Live accent, paper, and ink editing with CSS export.
- **Command palette prefixes.** `>` for actions, `/` for pages, `#` for content.
- **Workspace transfer.** Copy scoped data from another persona with confirmation.
- **Storage quota and backup reminder.**
- **Guestbook moderation.** Hide or show entries from the workspace.
- **Service worker update toast** with a reload action.
- **Toast queue.** Messages display in order, with an optional action.
- **Manifest shortcuts.** Workspace, gallery, and search from the app icon.
- **Per persona sitemaps** and a meta coverage audit.

### Improvements

- **Self contained build.** Sitemap splitting runs automatically after build.
- **Global language.** Language persists across personas, pages, and tabs.
- **Article rhythm.** Compact density no longer squeezes article text.
- **RSS and structured data.** Feeds respect drafts, and detail pages emit Article or CreativeWork JSON-LD.

### Bug Fixes

- **Related content filter.** Items without an id are no longer dropped.
- **Persona shortcut 1.** The empty professional route is no longer treated as falsy.

## v5.1.1

### Bug fixes

- **Lab contrast.** Swatch labels now sit on a surface background, so they stay readable whatever accent colour is active.
- **Share button name.** Removed a hardcoded aria-label that did not match the visible button text.

## v5.1.0

Deeper integration between the existing components and faster navigation.

### New features

- **Instant navigation.** Every internal link is prefetched on hover.
- **Living component lab.** The lab page now exercises Button, Card, Chip, SectionHeader, Stat, DataTable, Dialog, EmptyState, CompareSlider, and Markdown with real examples.
- **Markdown notes.** Note entries accept an optional `markdown` field rendered by the Markdown component.
- **Native invoker commands.** The lab dialog opens with `commandfor` and `command`, with a fallback for older browsers.

### Improvements

- **Hero title morph.** The three home pages share a named view transition, so the existing hero-title CSS now animates between personas.
- **Button primitive.** Extra native attributes are forwarded, so it can be used for dialogs, links with targets, and disabled states.
- **Bilingual analytics.** Stat labels switch language and numbers use Intl formatting.
- **Honest audit rules.** The lab heading exemption is removed from design lint, accessibility audit, and the Lighthouse proxy.

### Bug fixes

- **Dead token.** Removed the unused glass token from data saver mode.

## v5.0.6

State isolation and navigation fixes found by cross persona auditing.

### Bug fixes

- **Language lost on persona switch.** Language preference was stored per persona, so switching reset it to Indonesian. It is now a global preference and persona links preserve `/en/` in the URL.
- **Shortcut 1 did nothing.** The empty route string for the professional persona was treated as falsy, so pressing `1` never navigated home.
- **Regression tests.** Added checks for global language storage, persona shortcuts, self contained build, and reading buttons.

## v5.0.5

Audit with real content filled in, plus build pipeline hardening.

### New features

- **Reading buttons.** Notes and project detail pages now expose a "read later" button, so the reading list is reachable from real content.

### Improvements

- **Self contained build.** `npm run build` now regenerates persona tokens, catalog, search index, and persona or locale copies before compiling. New content is indexed automatically.
- **Resilient generators.** Data loaders fall back to a source parser when a data file imports an image through an alias, so adding a project photo no longer breaks the build.

### Bug fixes

- **Search after adding content.** The index and catalog are rebuilt on every build instead of relying on a committed stale file.

## v5.0.4

Final cleanup pass after full feature interaction audit.

### Improvements

- **Feature audit.** All 13 interactive feature groups pass on the production build with no console errors during normal use.
- **Image decoding.** Gallery images decode asynchronously for smoother scrolling.
- **Cleaner generated output.** English page generator uses only title mappings that still exist.
- **Template naming.** Offline page, updates description, and persona OG text no longer carry old brand references.

### Bug fixes

- **Dead image placeholder rule.** Lazy images now receive the placeholder background instead of an unused data attribute selector.

## v5.0.3

### Bug fixes

- **Contact options.** Budget options now translate immediately on load, including when the `astro:page-load` event has already fired before the script runs.

## v5.0.2

Deep audit and optimisation pass across JavaScript, CSS, content, and runtime.

### Bug fixes

- **Double initialisation.** `init()` is guarded so listeners, view tracking, and audio ticks are not bound twice on first load.
- **Duplicate offline queues.** Removed the global `porto4:queue`; form failures now write to the scoped `offlineQueue` handled by one queue system.
- **Empty slideshow.** The slideshow button is hidden and the render loop is guarded when there are no photos.
- **Empty gallery filters.** Lightbox navigation no longer divides by zero when a filter returns no items.
- **Consent key mismatch.** Consent banner now reads the same `consent` key that migration writes.
- **Localised links.** Link scoping preserves `/en/` when adding a persona prefix, so English persona pages no longer get broken URLs.
- **Persona navigation.** Creative and studio menus now point to their own routes instead of root pages.
- **CV print.** The page header is kept when printing the CV.
- **Dialog width.** Index dialog uses `100%` instead of `100vw` to avoid scrollbar overflow.
- **Option translation.** Contact budget options now switch language with the rest of the UI.

### Improvements

- **Loaded font.** Replaced the unavailable Space Grotesk with the installed Archivo Variable to remove silent font fallback.
- **Defined tokens.** Added missing `--radius-sm` and `--font-serif` tokens.
- **Reduced motion.** Scroll driven reveals and view transitions are disabled when motion is reduced.
- **Print and focus.** Page tools, consent banner, and reading progress are hidden in print and focus mode.
- **Stable storage.** Read only the intended keys; scope all queued form data per persona.
- **Runtime audit.** Added a local runtime audit script and confirmed zero console errors, zero failed requests, and zero duplicate IDs.

## v5.0.1

### Bug fixes

- **Reading mode attribute.** Renamed `data-reading` to `data-reading-mode` so it no longer collides with the reading list button selector and removes an ARIA mismatch on the root element.

## v5.0.0

A large feature release: content tooling, media, personalization, workspace utilities, sharing, and offline support.

### New features

- **Markdown content.** Frontmatter parsing, headings with ids, code blocks, lists, and a `Markdown` component with optional table of contents.
- **Tag system foundation.** Shared tag fields across content types and a sample Markdown note.
- **Compare slider.** Before and after image comparison.
- **Accent picker.** Custom accent colour per persona with reset.
- **Font pair selector.** Four font combinations stored per persona.
- **Reading mode.** Distraction free layout with a toggle in Preferences.
- **Workspace utilities.** Todo list, habit tracker, quick links, snippet library, focus timer, and note templates.
- **Sharing components.** Breadcrumbs with JSON-LD, copy code buttons, page share, contextual QR, embed generator, and hreflang links.
- **Offline form queue.** Draft submissions are stored and flushed when the browser is online again.
- **Dev tooling.** Lighthouse proxy, external link check, performance budget, image reference check, and live i18n scan.

### Improvements

- **Service worker version.** Cache bumped to `porto-v5`.
- **Print stylesheet.** Every page is prepared for printing.
- **Data saver styling.** Reduced image saturation in saver mode.
- **MIT license.** A `LICENSE` file and updated docs replace the previous all rights reserved notice.
- **Editor access.** Accent, font pair, theme, and language can be changed from Preferences and the command palette.

### Bug fixes

- **Image audit false positives.** Bare download filenames are no longer treated as missing images.
- **Lighthouse proxy budget.** Inline JavaScript is measured per page instead of cumulatively.

## v4.0.0

Language now stays selected across pages, tabs, and reloads, with a batch of new features.

### New features

- **Locale routes.** Language is derived from `/en/` in the URL, like persona. The switch navigates to the equivalent page.
- **Theme presets.** Light, dark, sepia, midnight, and high contrast are available in Preferences and the command palette.
- **Command palette actions.** Switch theme, language, persona, copy link, and export data without leaving the keyboard.
- **Scratchpad.** Workspace stores a per persona quick note.
- **Setup checklist.** Workspace lists the files that still need content.
- **Analytics CSV.** Local visit data can be exported.
- **Install prompt.** PWA installation is offered when the browser supports it.
- **Share card.** A persona styled card is generated in canvas and downloadable.
- **i18n checks.** `i18n:parity` validates dictionary keys and component props before build.

### Improvements

- **Two way link localization.** Internal links follow the active language in both directions.
- **Font scale storage.** Text size is now stored per persona instead of globally.
- **Enhanced JSON-LD.** Structured data includes `knowsAbout`.

### Bug fixes

- **Language reset.** Hardcoded `data-locale` no longer overwrites the stored language choice.

## v3.0.0

Existing features are deepened and the starter gains its own quality gates.

### New features

- **Central i18n dictionary.** New interface strings live in `src/i18n/ui.ts` and render through a typed `T` component.
- **Build time link scoping.** A post build pass prefixes internal links per persona and skips explicit persona switches.
- **Return path.** The persona dialog offers a link back to the previous persona and page.
- **Search filters.** Results can be filtered by kind, with a per kind summary.
- **Storage inspector.** Workspace shows every scoped key, value, and size.
- **Intl formatting.** Dates and numbers follow the active language.
- **Shared primitives.** Button, Card, Chip, SectionHeader, Stat, DataTable, and Dialog are available as components.
- **Authoring v2.** `content:status`, `content:preview`, and `scaffold:interactive` join the existing scripts.
- **Accessibility audit.** `npm run audit:a11y` checks heading order, labels, and alt text on built HTML.

### Improvements

- **Gallery metadata.** Photos can declare camera, date, and location, shown in the lightbox.
- **Lightbox zoom.** Mouse wheel and plus or minus keys toggle zoom.
- **Persona aware sitemap input.** Scoped links keep generated URLs inside the active persona.

### Bug fixes

- **Step labels.** Inquiry step buttons now expose accessible names.

## v2.0.2

### Bug fixes

- **Footer heading order.** Footer column headings are now `h2` instead of `h3`, so pages without a mid level heading pass the accessibility audit.

## v2.0.1

Complete the English translation and credit the template author.

### New features

- **Dynamic option labels.** Select options now switch language with the rest of the interface.

### Improvements

- **Author credit.** README and project metadata now name Nicolas Dwi Dharma as the author.
- **Fresh feature tables.** Both READMEs describe the three persona template instead of the old sample content.

### Bug fixes

- **Mixed language navigation.** Bio, creative home, success, and collection labels now switch fully to English.
- **Stale favourite labels.** Collection and favourite buttons now update when the language changes.

## v2.0.0

Existing features are completed and the starter is easier to author, inspect, and deploy.

### New features

- **Empty states.** Every content list now explains what to add and which file to edit, with a distinct look per persona.
- **Persona config.** `src/personas/config.mjs` is the single source for labels, navigation, brand names, and visual tokens. CSS tokens are generated from it.
- **Keyboard command palette.** Arrow keys, Enter, and Escape work in the command palette, with per persona search history.
- **Workspace data tools.** Export and import scoped JSON, and reset local data with a confirmation.
- **Authoring scripts.** `npm run scaffold` creates typed entries and `npm run validate:content` checks slugs and image references.
- **Local chart.** The analytics page renders a simple bar chart from browser only data.
- **Album metadata.** Gallery photos can declare an album explicitly instead of relying on filename rules.
- **Persona badge.** The header shows which persona is active.

### Improvements

- **Structured generators.** Search index and catalog are built from typed data imports instead of text parsing.
- **Per persona analytics.** View counts are stored under the active persona only.
- **Gallery viewer.** The lightbox supports Escape and zoom keys.
- **Generated English pages.** All new markup is mirrored into English and persona routes.

### Bug fixes

- **Header overflow.** The persona badge is hidden on narrow screens so no page scrolls sideways.

## v1.0.0

Initial public template release with all personal content removed.

### New features

- **Three isolated personas.** Professional, creative, and studio routes each keep their own storage, links, navigation, and visual identity.
- **Bilingual pages.** Every route is available in Bahasa Indonesia and English.
- **Typed content files.** Data lives in `src/data/` and JSON collections in `src/content/`, ready to be filled in.
- **Local collections.** Favorites, reading list, guestbook, and preferences are scoped per persona.
- **Static build.** Images are optimized at build time and the site deploys as plain files.

### Improvements

- **Neutral placeholders.** Identity fields, cover art, and portraits use generic sample assets.
- **Generator scripts.** English and persona pages, catalog, search index, and social images are generated from source data.

## v0.1.0

Private preview.
