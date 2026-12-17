# Download Landing Page

Static page, GitHub Pages ready (no build step).

- All text and download links: `public/strings.json`
- Icons: `public/icons/*.svg` (Lucide + Simple Icons)

## Change links
Edit `downloads.official_site.url` and `downloads.telegram.url` in `public/strings.json`.

## Host on GitHub Pages
1. Push these files to a repo root.
2. Settings > Pages > Deploy from branch > `main` / `(root)`.

## Local test
`python3 -m http.server 8000` then open http://localhost:8000
