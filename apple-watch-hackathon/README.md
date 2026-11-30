# Apple Watch: "The day, at a glance"

A single-page product site for the UI/UX Product Page Hackathon. Pure **HTML + CSS + vanilla JS**: no framework, no build step, no dependencies, no external requests.

Hackathon concept page. Apple Watch is a trademark of Apple Inc.; this project is not affiliated with Apple.

## Run it

- Double-click `index.html` (works from `file://`), or
- `python -m http.server 5173` in this folder, then open http://localhost:5173

## Requirements and status

### From the hackathon brief

| Requirement | Status | Where / how |
|---|---|---|
| Single-page site marketing one everyday object as a premium product | Done | `index.html`, product: Apple Watch (Series 11, Ultra 3, SE 3) |
| No outside assets (no stock photos or pre-made graphics) | Done | All art is hand-drawn SVG/CSS; icons are inline SVG; system fonts; no CDN or external requests |
| Photograph the product, edit or AI-enhance it | **Open** | Placeholder SVGs are in place until the real photos are added (see "Swap in the real photos") |
| At least 3 sections | Done | Hero, Features, Compare/Specifications, Gallery, Reviews, Buy (plus header and footer) |
| Light and dark themes with a working toggle and smooth transition | Done | `css/tokens.css`, `js/theme.js`; header and footer toggles; remembered across reloads |
| Responsive: mobile, tablet, laptop/desktop (mandatory) | Done | Checked from 320px to 1920px in both themes: no horizontal scroll, 44px touch targets |
| Deployed on Vercel, Netlify, GitHub Pages or similar | **Open** | Not deployed yet; steps are in "Deploy" |
| Submit the live URL | **Open** | Needs the deploy |
| Submit the GitHub repository link | **Open** | Repo is initialised locally with no commits; it must be pushed to GitHub |
| Presentation (intro, showcase, technical highlights, Q&A) | **Open** | Walkthrough and cheat sheet below; slides or demo run still to be prepared |
| UX matters more than UI | Done | One shared model choice drives the page, persistent buy bar, keyboard and reduced-motion support |
| Code may be questioned | Done | Plain files, no framework; see "How it is built" |

Not yet measured: Lighthouse / PageSpeed score and a check on a real phone and tablet. Do these on the live URL.

### From the project owner

- Pure HTML, CSS and vanilla JS; no Node or build step. Done.
- Single page. Done.
- Placeholders instead of photos; the real photos are supplied by the owner. Placeholders done, photos pending.
- Deploy to Vercel, GitHub or similar. Pending (see above).
- Specs, prices and the model line-up must be confirmed by the owner (marked `VERIFY` in `js/data.js`). Pending.
- Team name in the footer. Pending.
- No commits or pushes are made on the owner's behalf. Nothing has been committed.

## What is on the page

| Section | What to notice |
|---|---|
| Header | Scroll-spy underline, scroll-progress bar, theme toggle, bag badge, mobile menu sheet |
| Hero | Pick a model with the chips; accent colour, image, copy and the rest of the page follow. Pointer tilt on desktop. |
| Features | The watch stays pinned while four screens (heart, rings, messages, SOS) change as you scroll. The screens are drawn in CSS + SVG. |
| Compare | Count-up stats, three model cards, spec table (turns into stacked cards on phones) |
| Gallery | Scroll-snap carousel on phones, grid on tablets/desktops, lightbox with keyboard and swipe |
| Reviews | Sample copy, clearly labelled as placeholders |
| Buy | Model and size pickers, add-to-bag morph, toast, badge bump (mock: nothing is stored or sent) |

## Swap in the real photos

Photos live in `assets/img/<series11|ultra3|se3>/<slot>.<ext>`. The placeholders are `.svg` files drawn for this project.

| Slot | Ratio | Notes |
|---|---|---|
| `hero` | 4:5 | Front/three-quarter view. A **transparent-background cut-out** (WebP/PNG) looks best in both themes. |
| `face` | 1:1 | Screen on, front-on |
| `side` | 4:5 | Crown/button profile |
| `detail` | 3:2 | Band or case macro (full-frame photo) |
| `lifestyle` | 3:2 | On the wrist (full-frame photo) |

1. Export about 2000px on the long edge, WebP, **under 250 KB each**. The minimum for a finished look is `hero` + `face` for each model.
2. Drop the files into the matching folders using the slot names above.
3. In `js/data.js` change `KW.IMG_EXT = 'svg'` to `'webp'` (or `'jpg'`/`'png'`). For one model only, use `KW.IMG_EXT_BY_MODEL = { ultra3: 'png' }`.
4. If you have fewer than five photos for a model, remove the missing slot names from that model's `slots` array in `js/data.js`. The gallery then skips them.
5. If the photos are full-frame with a background instead of cut-outs, set `--fit-cutout: cover;` in `css/tokens.css` so they fill their frames.

## Edit the facts

Everything factual (model names, taglines, sizes, specs, prices, reviews) is in **`js/data.js`**. Specs are marked `VERIFY`: confirm them against apple.com before presenting. A `price` of `null` shows "Pricing soon".
Also replace `Team [Your Team Name]` in the footer of `index.html`.

## Deploy

- **Vercel (recommended):** push this folder to a GitHub repo, then in Vercel choose *Add New, Project*, import the repo, framework preset **Other**, leave build command and output directory empty, and deploy. `vercel.json` only adds cache and security headers.
- **GitHub Pages:** repo *Settings, Pages*, deploy from branch `main`, folder `/ (root)`.
- **Netlify:** drag the folder onto app.netlify.com/drop.

## How it is built (code Q&A cheat sheet)

**Why no framework?** It is one page with a small amount of state. Plain files load instantly, have nothing to break at build time and can be explained line by line.

**Why classic `<script defer>` files and not ES modules?** Browsers block modules on `file://`. Classic scripts keep the double-click-to-open workflow and work on any static host. Each file is an IIFE that attaches one object to a shared `window.KW` namespace; the load order is in `index.html`.

**How does one choice drive the whole page?** `js/state.js` holds the selected model. Setting it writes `data-model` on `<html>` (CSS reads this for the accent colour) and notifies subscribers. `js/render.js` re-renders the hero image, spec highlight, gallery, buy summary and stats. Nothing talks to anything else directly.

**How does the theme avoid a flash?** A small inline script in `<head>` runs before first paint and sets `data-theme` from `localStorage` or `prefers-color-scheme`. A `no-transition` class stops animation on first paint and is removed after two animation frames. All colours are CSS custom properties in `css/tokens.css`; dark overrides them under `[data-theme="dark"]`.

**How is the theme switch animated?** `js/theme.js` uses the View Transitions API (`document.startViewTransition`) and animates a `clip-path` circle growing from the toggle button. Browsers without it fall back to a short colour transition (`.theme-anim`). With reduced motion the switch is instant. The accent colour tweens because `--accent` is registered with `@property`.

**Why IntersectionObserver for animation?** Reveals, scroll-spy, feature steps and the buy bar all need "is this on screen?" and IntersectionObserver answers it without scroll handlers. Only the progress bar listens to scroll, throttled with `requestAnimationFrame`. Animations use `transform` and `opacity` only.

**How is it responsive?** Mobile-first CSS; fluid type and spacing with `clamp()`; `min-width` media queries at 600, 700, 900 and 1200px; `100svh` for mobile browser bars; safe-area insets on the sticky buy bar; hover effects gated with `@media (hover: hover)`. The spec table is a real `<table>` on wide screens and stacked cards on phones (each `<td>` carries a `data-label`). The feature screens stay pinned on every size (side-by-side on desktop, a compact pinned watch on phones).

**Accessibility:** skip link, landmarks, real radio inputs and buttons, `aria-pressed` on the theme toggle, `:focus-visible` rings, native `<dialog>` for the lightbox (focus trap, Esc, focus return), 44px touch targets, 4.5:1 text contrast in both themes (checked per model), and `prefers-reduced-motion` honoured in CSS and JS.

**What is mock?** Add to bag, prices ("Pricing soon") and the reviews. Nothing is stored or sent anywhere except the theme and model choice in `localStorage`.

## Suggested 5-minute walkthrough

1. **Introduction:** team name, product, one-line idea ("a product explorer where one choice follows you down the page").
2. **Showcase:** scroll hero, features (watch stays pinned), compare, gallery (open the lightbox), reviews, buy. Switch the model once and show the whole page re-theme.
3. **Technical highlights:** toggle the theme and reload (no flash, choice remembered); open the browser device toolbar and move through phone, tablet and desktop; add to bag; show the Lighthouse score last.
4. **Q&A:** use the cheat sheet above.

## Files

```
index.html          markup + the no-flash theme script
css/tokens.css      colours (light/dark), model accents, type scale, motion
css/base.css        reset, typography, layout primitives, accessibility helpers
css/components.css  header, buttons, chips, cards, toast, lightbox, buy bar
css/sections.css    hero, features, compare, gallery, reviews, buy, footer
js/data.js          all facts, image manifest
js/state.js         the selected model
js/theme.js         light/dark toggle
js/render.js        data-driven sections
js/motion.js        reveals, progress, tilt, scroll-spy, count-up, buy bar
js/gallery.js       lightbox
js/buy.js           model/size pickers, add to bag
js/main.js          boot + mobile menu
assets/             favicon and placeholder SVGs
```
