# Example: case study collection entry

This is an example only. Files in `examples/` are documentation and are not
imported by Astro. Add the object to `src/content/caseStudies.json` and replace
the placeholder values with your own content.

```json
[
  {
    "id": "example-case-study",
    "projectSlug": "example-project",
    "challengeId": "Tantangan.",
    "challengeEn": "Challenge.",
    "processId": ["Langkah pertama"],
    "processEn": ["First step"],
    "decisionId": "Keputusan.",
    "decisionEn": "Decision.",
    "learningsId": ["Pembelajaran"],
    "learningsEn": ["Learning"]
  }
]
```

`projectSlug` should match a `slug` in `src/data/projects.ts`. Every array entry
needs a unique `id`.
