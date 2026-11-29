# Example: series collection entry

This is an example only. Files in `examples/` are documentation and are not
imported by Astro. Add the object to `src/content/series.json` and replace the
placeholder values with your own content.

```json
[
  {
    "id": "example-series",
    "titleId": "Judul seri",
    "titleEn": "Series title",
    "descriptionId": "Deskripsi seri.",
    "descriptionEn": "Series description.",
    "parts": ["example-note", "another-note"]
  }
]
```

Each item in `parts` can point to a note slug. Every array entry needs a unique
`id`.
