# Example: service collection entry

This is an example only. Files in `examples/` are documentation and are not
imported by Astro. Add the object to `src/content/services.json` and replace the
placeholder values with your own content.

```json
[
  {
    "id": "example-service",
    "titleId": "Judul layanan",
    "titleEn": "Service title",
    "descriptionId": "Deskripsi layanan.",
    "descriptionEn": "Service description.",
    "deliverablesId": ["Hasil pertama"],
    "deliverablesEn": ["First deliverable"],
    "timelineId": "1 minggu",
    "timelineEn": "1 week"
  }
]
```

Every array entry needs a unique `id`. The `id` is used as the collection entry
identifier by Astro.
