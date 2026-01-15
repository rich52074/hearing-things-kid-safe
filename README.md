
# Kid‑Safe Prompter — PWA

This is a Progressive Web App version of the kid‑safe Hearing Things helper.
It supports **Install to Home Screen**, **offline use**, and a full‑screen, app‑like experience.

## Files
- `index.html` – the app
- `manifest.webmanifest` – PWA metadata (name, icons, colors)
- `service-worker.js` – offline caching
- `icons/` – PWA icons (192, 512)

## Deploy (Any Static Host)
Serve these files over **HTTPS** from any static host (GitHub Pages, Netlify, Cloudflare Pages, S3/CloudFront, Azure Static Web Apps, etc.).

### GitHub Pages
1) Create a public repo and upload all files.
2) Settings → Pages → **Deploy from a branch** → Branch **main**, folder **/** → **Save**.
3) Visit your URL; Chrome/Edge/Safari will offer **Install** (Add to Home Screen). If not, use the browser menu.

### Netlify Drop
1) Go to https://drop.netlify.com/
2) Drag‑and‑drop the folder to get an instant URL.

## Development
No build tools required—pure HTML/CSS/JS. To run locally with service worker, use an HTTPS dev server, or for testing without SW just open `index.html` directly.

## Notes
- iOS may require using the **Share → Add to Home Screen** step to install.
- After file changes, browsers may keep the old cache until the next SW update; the cache version is included in this build to force refresh.
