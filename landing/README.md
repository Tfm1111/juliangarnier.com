# MERIDIAN — landing page

A static landing page for a fictional small-batch clothing brand. No build step,
no dependencies — open `index.html` in a browser or serve the folder.

```
landing/
├── index.html      markup + inline SVG garment sprite
├── css/landing.css design tokens, layout, light/dark palettes
└── js/landing.js   nav, scroll reveal, bag counter, signup validation
```

## Sections

Announcement bar · sticky header · hero · marquee · product grid · brand story ·
values · lookbook · customer quotes · newsletter · footer.

## Notes

- **Imagery** is inline SVG line art (`<defs>` sprite at the bottom of
  `index.html`, referenced with `<use href="#g-…">`) over CSS gradients, so the
  page ships with zero image assets. Swap the `.card-media` / `.look` /
  `.hero-panel` contents for photography when real assets exist.
- **Theming** follows `prefers-color-scheme`, and can be forced with
  `data-theme="light"` or `data-theme="dark"` on `<html>`.
- **Colors** are all CSS custom properties at the top of `landing.css` —
  `--accent` and the `--tone-*` swatches carry the brand.
- **Motion** (reveal-on-scroll, marquee, hover transforms) is disabled under
  `prefers-reduced-motion: reduce`.
- The bag counter and newsletter form are front-end only; wire them to a real
  cart and mailing list before launch.
