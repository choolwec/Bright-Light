# Bright Light website

A static, single-page-app style website (plain HTML, CSS and JavaScript). There is no build step and no dependencies, so Vercel can serve it as it is.

## Deploy on Vercel

1. Sign in at https://vercel.com with your GitHub account.
2. Choose **Add New... > Project** and import this repository.
3. Leave **Framework Preset** as **Other**. Leave Build Command and Output Directory empty (the root folder is served).
4. Click **Deploy**. Every push to the main branch then redeploys automatically.
5. To use your own domain: Project **Settings > Domains > Add**, then follow the DNS steps shown.

## Before going live

- **Draft banner:** in `index.html`, change `var DRAFT=true` to `false` to hide the purple "Draft preview" bar.
- **Phone / WhatsApp number:** set in two places in `index.html`: `NUM` in the script (format `260974048815`, no plus sign) and the visible `0974048815` / `tel:+260974048815` links. This number has not yet been confirmed for public use. Confirm it with the owner first.
- **Placeholders:** every purple dashed `[bracketed]` item (prices, address, hire hours, deposit terms, owner story, reviews, social links) is waiting for real information. Search `class="ph"` in `index.html` and replace each one.
- Photographs are unedited originals. Wedding-day photos by Sprobest Media are credited on the page.

## Structure

- `index.html` - the whole site (seven "pages" switched by the URL hash, for example `/#venue`)
- `img/` - photos, video clips and posters
- `vercel.json` - caching and basic security headers

## Preview locally

```
python3 -m http.server 8000
```

then open http://localhost:8000
