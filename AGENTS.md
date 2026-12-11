# Instructions for AI coding assistants

The person asking for changes is **non-technical**. Explain what you did in plain language, avoid jargon, and never ask them to run terminal commands. Run anything needed yourself.

## Project

Static marketing site for Geevo Herbs (Ayurvedic wellness brand). Plain HTML + CSS + a little vanilla JS. **No frameworks, no build step, no npm, no dependencies.** Keep it that way unless explicitly asked. The site must work by double-clicking `index.html` (file://), so use relative paths only (`img/...`, `../style.css`).

- `index.html`: brand landing page. The brand comes first; products are last.
- `products/<slug>.html`: one page per product, laid out like an Amazon listing. "Shop on Amazon" replaces add-to-cart.
- `compare.html`, `why-geevo-costs-39.html`, `customer-stories.html`: honesty/trust pages. Competitor prices there are dated snapshots; re-check before changing. `customer-stories.html` has an HTML comment explaining how to add a video.
- `style.css`: single shared stylesheet. Brand tokens are in `:root`.
- `gallery.js`: shared product gallery (scroll-snap track + thumbnails).
- `img/`: web-optimized images. `img/<product-slug>/` holds product gallery images (square, 1200×1200).

## Brand

- Name: **GeevoHerbs** in all copy (never "Jeevo"/"Jivo"; the logo artwork says GEEVO). TikTok: tiktok.com/@geevoherbs. Tagline: "Nature's vibrant secret".
- Colors: `#ebae4f` `#f0eb5c` `#b87aae` `#d65592` `#6fb8ba` `#53ad70`. Vibrant mesh gradients with white type are the signature look.
- Fonts: Melodrama (Fontshare) for headings, Montserrat (Google Fonts) for body/UI.
- Contact: geevoherbs@gmail.com, instagram.com/geevo.herbs

## Rules

- **Mobile first.** Check every change at phone width (~375px) and desktop.
- **Images:** resize before adding (max ~1600px wide, JPEG quality ~70, product gallery 1200×1200 square). Never commit multi-MB originals.
- **Adding a product:** copy `products/pain-balm.html`, create `img/<slug>/`, and add a card to `.product-grid` in `index.html`. Remove the "coming soon" card once there are 3+ products.
- **Shared parts:** the header and footer are duplicated in every page. When changing them, update all pages.
- **Health claims:** keep the FDA disclaimer in the footer. Don't invent medical claims; use wording from the product label or Amazon listing.
- Brand voice: honest, inclusive, gender-neutral. Accent color for buttons/links is `--accent` (deep green), not pink. Tone is confident and sales-positive: lead with GeevoHerbs' strengths, frame competitors as "may suit you if…". Stay factual; never invent claims or say GeevoHerbs beats a competitor without evidence.
- SEO: every page has a canonical URL, Open Graph tags and (home/product) JSON-LD in `<head>`. New pages need the same tags and an entry in `sitemap.xml`. The price also lives in the product page JSON-LD.
- Keep the Amazon link (`https://www.amazon.com/dp/B0DJ1P9RF1`) and the price consistent everywhere they appear.
- Don't commit personal info (phone numbers, personal emails) or the `.claude/` folder.

## Saving / publishing

If asked to "save", "publish" or "push": commit with a short plain message and push to `main`. GitHub Pages (https://giansingh4710.github.io/GeevoHerbs/) redeploys automatically from `main`.
