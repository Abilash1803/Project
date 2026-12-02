# Surya S & Priya P — Wedding E-Invitation

A mobile-first, 5-scene watercolor-gouache Tamil & English wedding e-invitation built with plain HTML, CSS, and vanilla JavaScript (zero frameworks, zero build step).

## File Structure

- `index.html` — 5-scene vertical scroll-snap layout (`100dvh` per scene)
- `css/style.css` — Palette variables, mobile-first `360px–430px` layout, translucent cards
- `css/animations.css` — Card reveal transitions, `prefers-reduced-motion` support, visibility pause
- `js/config.js` — **Single file to edit** all Tamil + English text, dates, timings, map link, and family names
- `js/main.js` — Scene observer, audio fade-in & mute toggle, drift-free countdown
- `js/petals.js` — Lightweight `<canvas>` petal burst (max 40 particles)
- `assets/images/` — 5 compressed 9:16 WebP scenes (`scene-1-cover.webp` through `scene-5-closing.webp`)
- `source-assets/` — Archived original JPEGs and unused audio (excluded from deployment or safe to omit when uploading)
- `assets/audio/mangalam.mp3` — Replace this placeholder with your looping Nadaswaram + Thavil track (recommended `<= 1 MB`)

## Customizing Content

Open [`js/config.js`](js/config.js) and update `window.WEDDING_CONFIG`:
- **Site URL (Link Previews)**: Update `meta.siteUrl` (`"https://YOUR-SITE-URL/"`) in `js/config.js` **and** replace `https://YOUR-SITE-URL/` in `og:url` and `og:image` in [`index.html`](index.html) after deploying (social crawlers such as WhatsApp read the static HTML tags directly).
- **Names**: `scene1.groomTa`, `scene1.brideTa`, `scene1.groomEn`, `scene1.brideEn`
- **Tamil Calendar Date (optional)**: `scene3.tamilCalendarDate` (e.g. `"கார்த்திகை 27"`)
- **Venue & Map URL**: `scene4.venueName`, `scene4.venueAddress`, `scene4.mapUrl`
- **Countdown Target**: `scene5.targetIso` (`"2026-12-13T04:00:00+05:30"`)
- **Family Names**: `scene5.familyByTa`, `scene5.familyByEn`

## Deploying for Free

1. **GitHub Pages**
   - Push this folder to a GitHub repository.
   - Go to **Settings → Pages → Build and deployment → Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
2. **Netlify**
   - Drag and drop the project folder onto [app.netlify.com/drop](https://app.netlify.com/drop), or connect your GitHub repo with **Build command** left blank and **Publish directory** set to `.`.
3. **Cloudflare Pages**
   - Connect your GitHub repo in **Workers & Pages → Create → Pages**, leave **Build command** empty, and set **Build output directory** to `/`.
