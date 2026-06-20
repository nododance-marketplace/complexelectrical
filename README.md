# Complex Electrical — Marketing Website

A fast, mobile-first, single-page lead-generation site for **Complex Electrical** (Charlotte, NC).
Built with plain HTML, CSS, and JavaScript — **no build step, no frameworks**. Just open it or upload it.

## Files

| File | Purpose |
|------|---------|
| `index.html` | All page content + SEO meta, Open Graph, and JSON-LD structured data |
| `styles.css` | Brand styling, layout, responsive rules, animations |
| `script.js` | Sticky header, mobile menu, scroll animations, reviews carousel, form |
| `favicon.svg` | Browser tab icon (teal lightning bolt) |
| `logo/` | Put your logo PNG here (see below) |

## Run / preview locally

Just double-click `index.html`, or serve the folder:

```bash
# any one of these from inside the project folder:
python -m http.server 8000        # then open http://localhost:8000
npx serve                         # if you have Node
```

## Deploy

Upload the whole folder to any static host — **Netlify, Vercel, Cloudflare Pages, GitHub Pages**, or traditional cPanel hosting. No server or database required.

---

## What to customize (everything is marked with `>> PLACEHOLDER` comments)

Search the code for `PLACEHOLDER` to jump to each spot. Quick guide:

### 1. Logo
- Save your logo as **`logo/complex-electrical-logo.png`** (square works best, ~88×88px or larger).
- If the image is missing, the header automatically shows a **"Complex Electrical"** text + bolt fallback — so the site never looks broken.
- Optional: replace `favicon.svg` with your own icon, and add a `logo/complex-electrical-og.png` (1200×630) for nice social-share previews.

### 2. Phone number
The phone appears in the header, hero, offer banner, contact section, footer, and the sticky mobile bar.
Find-and-replace **both** of these across `index.html`:
- `tel:+1704XXXXXXX` → `tel:+17045551234` (digits only, no spaces)
- `(704) XXX-XXXX` → your real formatted number

> Tip: open `index.html` in your editor and use Replace All. There's also one in `script.js` (the error/alert message) and one in the form success message.

### 3. License number, years in business, job count, ratings
Search `00000`, `15+`, `5,000+`, `4.9`, `127` and replace with your real numbers. These appear in:
- The hero fine print and trust badges
- The dark **trust bar** under the hero
- The **reviews** heading and hero rating card
- The **JSON-LD** block in `<head>` (`aggregateRating`, `telephone`, `address`, `geo`, license) — keep this accurate for SEO/Google.

### 4. Email & business hours
Replace `info@complexelectrical.com` and the hours (`Mon–Fri 7am–6pm • Sat 8am–2pm`) in the contact section, footer, and JSON-LD.

### 5. Real job photos (replace placeholders)
The dashed boxes labeled **JOB PHOTO** and **SERVICE-AREA MAP** are placeholder slots.
- **Hero photo:** in `index.html` find the `.hero__photo` placeholder `<div>` and swap it for:
  ```html
  <img class="hero__photo" src="images/hero.jpg" alt="Complex Electrical electrician at work in Charlotte" />
  ```
  (create an `images/` folder and drop your photo in). The CSS already styles `.hero__photo`.
- **Service-area map:** replace the `.area__mapbox` placeholder with a Google Maps embed:
  ```html
  <iframe class="area__mapbox" src="https://www.google.com/maps/embed?pb=YOUR_EMBED_URL"
          loading="lazy" title="Complex Electrical service area" style="border:0"></iframe>
  ```

### 6. Customer reviews
In the **Reviews** carousel (`#reviews-track`), each `<li class="card review">` is one testimonial. Edit the quote, name, and neighborhood. Add or remove `<li>` items freely — the carousel and dots adjust automatically. Update the **"See our Google reviews"** link (`https://www.google.com/maps/PLACEHOLDER`).

### 7. Special offer / financing
In the teal **offer** banner, update the headline (`$50 Off Your First Service`) and copy to match your current promo, or remove the section if you don't run one.

### 8. Social media links
In the footer, replace the three `PLACEHOLDER` URLs (Facebook, Instagram, Google) — also update the matching `sameAs` URLs in the JSON-LD.

---

## Connecting the quote form (receive submissions by email)

The form already validates input and shows a success message. Out of the box it **simulates** a successful send so the demo works. To actually receive leads, pick one option and set the form's `action`:

### Option A — Formspree (easiest, works on any host)
1. Create a free form at **https://formspree.io** and copy your form ID.
2. In `index.html`, find the `<form id="quote-form" ...>` and set:
   ```html
   <form id="quote-form" action="https://formspree.io/f/YOUR_ID" method="POST" novalidate>
   ```
3. Done. `script.js` already POSTs the form via `fetch()` to that endpoint and shows the success state. Submissions arrive at your email.

### Option B — Netlify Forms (if hosting on Netlify)
1. Add attributes to the form tag:
   ```html
   <form id="quote-form" name="quote" method="POST" data-netlify="true" novalidate>
   ```
2. Add a hidden field right after the opening tag:
   ```html
   <input type="hidden" name="form-name" value="quote" />
   ```
3. Netlify captures every submission in your dashboard and can email you.

### Option C — Your own endpoint / email service
Set `action="https://your-endpoint.com/lead"`. The form sends a standard `multipart/form-data` POST with fields: `name`, `phone`, `email`, `zip`, `service`, `message`.

> After wiring a real endpoint, the `action` no longer contains `REPLACE`, so `script.js` will send live requests instead of simulating. To let the browser submit normally (full page reload) instead of AJAX, delete the `e.preventDefault()` and the `fetch` block in the form handler.

---

## Accessibility & SEO notes
- Semantic HTML5 landmarks, skip-link, labeled form fields, keyboard-friendly menu, and `prefers-reduced-motion` support are built in (targets WCAG AA).
- Update the JSON-LD, `<title>`, meta description, and canonical URL with your real domain before launch.
- Colors meet AA contrast: black text on white, white text on teal/black.

## Brand colors (for reference)
| Token | Hex | Use |
|-------|-----|-----|
| White | `#FFFFFF` | Backgrounds |
| Black | `#0A0A0A` | Headings, text, trust bar, footer |
| Teal (primary) | `#0E7C86` | Buttons, links, icons, accents |
| Deep teal | `#0B5E66` | Hover states, gradients |
| Light tint | `#E6F4F5` | Section backgrounds, chips |

---

*Questions on customizing? Everything you need to change is tagged `>> PLACEHOLDER` in the source.*
