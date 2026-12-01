# Pajo's Pantry — website

Draft site for Pajo's Pantry, the sandwich bar at Camp du Roi, Guernsey. Plain HTML + Tailwind CSS 3 (compiled), vanilla JS, self-hosted fonts. No frameworks, no CDNs.

```
index.html              single page; sections separated by comment banners
thanks.html             shown after the order form is sent
404.html                GitHub Pages "not found" page (uses /pajo-s-pantry/ paths, see Going live)
assets/css/styles.css   compiled Tailwind (committed, don't edit by hand)
assets/js/main.js       header, menu, hero intro, counter-to-platter scroll story, platter explorer, lightbox, form
assets/fonts/           Londrina Solid, Albert Sans, Kaushan Script (woff2 + OFL licences)
images/brand/           logo traced to SVG from the Facebook profile picture (chalk + ink versions, wordmark only)
images/work/            photos, WebP at two sizes (name.webp ~1440px, name-sm.webp 800px)
images/                 favicons, og-image.jpg, site.webmanifest, chalk-smudge.svg, scores.svg
src/input.css           Tailwind source, @font-face, components, keyframes
tailwind.config.js      brand colours (named by role, with where each came from) + fonts
_fb-pack/               the Facebook pack the draft was built from (not published)
_shots/                 screenshots for the team (not published)
```

## Brand

| Name | Hex | Used for |
|---|---|---|
| board | `#333230` | the chalkboard sections; the charcoal ground of the logo |
| chalk | `#F3F0EC` | text and line drawings on the board; the logo's white icons |
| chalk-dim | `#ABA8A3` | secondary text and hatching on the board; banner grey |
| action | `#D10065` (hover `#E8006F`) | calls, order buttons, links only; the pink script on the banner |
| highlight | `#E987B7` | handwritten notes, ham, tape on pinned photos; the softer pink of the banner script |
| surface | `#F6F4F1` / `#ECE8E3` | paper sections, the order pad |
| ink | `#2B2A28` | text on paper |

Fonts: **Londrina Solid** (100 and 900, hand-drawn caps like the logo lettering) for display, **Albert Sans** for body, **Kaushan Script** (close to the banner's brush script) for short handwritten notes. The logo was 479px, so it was traced to a faithful SVG (`images/brand/`).

## Editing

- **Text:** `index.html`. Catering explorer text lives in the `CATER` list in `assets/js/main.js`; lightbox photos in the `LB` list there.
- **Colours / fonts:** `tailwind.config.js`, then `npm install && npm run build`.
- **Adding a photo:** export `name.webp` (~1440px wide) and `name-sm.webp` (800px) into `images/work/`, copy one of the pinned `<button class="pinned-btn">` blocks in the December section, give it the next `data-lb` number, and add a matching entry to `LB` in `main.js`.
- **Counter-to-platter drawing:** the SVG in the `#build` section; stage positions are the `[data-stage]` rules at the bottom of `src/input.css`.
- **December section:** seasonal. Swap it for a different noticeboard (or remove it and its nav link) after Christmas.

## Going live — checklist

- [ ] Client buys their domain in their own name (roughly £10 a year for .com, £30–40 for .gg)
- [ ] Help the client create a free Cloudflare account in their name; connect this repo to Cloudflare Pages on their account (production branch `main`, no build command, output = repo root) and add their domain to the Pages project
- [ ] Swap the GitHub Pages URL for the real domain everywhere: canonical, og tags, JSON-LD, sitemap, robots, `_next`; change the `/pajo-s-pantry/` paths in `404.html` to `/`
- [ ] Switch the form from the team's email to the client's (form `action` in `index.html` and the AJAX URL in `main.js`) and activate FormSubmit
- [ ] Confirm phone/email; get the client to sign off the services wording
- [ ] Ask for opening hours (not in the pack, so not shown) and real photos of the counter, baguettes and pastries
- [ ] Assumptions to check: the 07781 number is for catering and WhatsApp; gift vouchers are sold at the counter; platters are collected or delivered (not stated, so not mentioned)
- [ ] Left out of the draft: the roadworks "we're open" posts, the darts/TV photo, the jeweller's shop photo, follower counts
- [ ] Update or remove the December section (Christmas baguette, vouchers, "December almost full") in the new year
- [ ] Optional: transfer the repo to the client's own GitHub if they want it

Source: built from the Facebook pack in `_fb-pack/` (not published on the live site).
