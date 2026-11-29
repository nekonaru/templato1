# Example: video collection entry

This is an example only. Files in `examples/` are documentation and are not
imported by Astro. Add the object to `src/content/videos.json` and replace the
placeholder values with your own content.

```json
[
  {
    "id": "example-video",
    "titleId": "Judul video",
    "titleEn": "Video title",
    "descriptionId": "Deskripsi video.",
    "descriptionEn": "Video description.",
    "platform": "YouTube",
    "href": "https://example.com/watch"
  }
]
```

Every array entry needs a unique `id`. The page uses the `id` as an HTML anchor.
