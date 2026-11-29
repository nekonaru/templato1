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
