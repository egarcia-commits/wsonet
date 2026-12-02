# WSO – wsonet.com

Static bilingual website (ES at `/`, EN at `/en/`) for Worldwide Supply Operations S.L.
Design and copy replicate the approved PDF "WSO landing (EN)"; Spanish is a faithful translation.

- `content/site.js` – all texts (ES + EN). `site.config.json` – company data, URLs, track-record figures (`"stats": null` hides them in production).
- `src/style.css`, `src/main.js` – design and the small script (mobile menu, mailto form). No third-party code.
- `public/` – fonts (self-hosted WOFF2), WebP images (`python3 prep-images.py` regenerates sizes from `source-img/`), icons.
- `node build.js` → `dist/` draft (GitHub Pages /wsonet/, noindex, draft bar, placeholders visible).
- `PROD=1 node build.js` → `dist-prod/` production for https://wsonet.com (with `.htaccess`, `.well-known/security.txt`, sitemap).
- See `SEO.md` and `SECURITY.md` (Spanish).
