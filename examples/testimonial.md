# Example: testimonial collection entry

This is an example only. Files in `examples/` are documentation and are not
imported by Astro. Add the object to `src/content/testimonials.json` and replace
the placeholder values with your own content.

```json
[
  {
    "id": "example-testimonial",
    "quoteId": "Kutipan singkat.",
    "quoteEn": "Short quote.",
    "author": "Your Name",
    "status": "needs-content"
  }
]
```

Valid statuses are `published` and `needs-content`. Every array entry needs a
unique `id`.
