# Bright Light website

A static multi-page website (plain HTML, CSS and JavaScript). There is no build step and no dependencies, so Vercel can serve it as it is.

## Deploy on Vercel

1. Sign in at https://vercel.com with your GitHub account.
2. Choose **Add New... > Project** and import this repository.
3. Leave **Framework Preset** as **Other**. Leave Build Command and Output Directory empty (the root folder is served).
4. Click **Deploy**. Every push to the main branch then redeploys automatically.
5. To use your own domain: Project **Settings > Domains > Add**, then follow the DNS steps shown.

## Before going live

- **Draft banner:** in `assets/site.js`, change `var DRAFT=true` to `false` to hide the purple "Draft preview" bar.
- **Phone / WhatsApp number:** 0974048815 (confirmed for public use). To change it, edit `NUM` in `assets/site.js` (format `260974048815`), the `tel:` links and visible number, and the `wa.me` links in every page.
- **Placeholders:** every purple dashed `[bracketed]` item (prices, address, hire hours, deposit terms, owner story, reviews, social links) is waiting for real information. Search `class="ph"` across the `.html` files and replace each one.
- Photographs are unedited originals. Wedding-day photos by Sprobest Media are credited on the page.

## Structure

- `index.html`, `garden.html`, `decoration.html`, `packages.html`, `gallery.html`, `reviews.html`, `contact.html` - one file per page. Vercel `cleanUrls` serves them as `/`, `/garden`, `/decoration` and so on. The header, menu and footer are repeated in each file, so change them in all seven.
- `404.html` - not-found page
- `assets/site.css`, `assets/site.js` - shared styles and scripts
- `img/` - photos, video clips and posters
- `vercel.json` - clean URLs, redirects, security headers (including a Content-Security-Policy: new external scripts, fonts or APIs must be allowed there) and caching
- `robots.txt`, `sitemap.xml`, `llms.txt` - search and AI discovery. The canonical URLs, sitemap and schema use `https://bright-light-events.vercel.app`: replace it everywhere when a custom domain is added.

## Preview locally

```
python3 -m http.server 8000   # note: clean URLs such as /garden only work on Vercel; locally use /garden.html
```

then open http://localhost:8000
