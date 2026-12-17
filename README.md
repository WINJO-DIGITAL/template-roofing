# Roofing & Exterior Specialists — Website Template

A fast, static, best-practice website template for UK roofing and exterior businesses, built by WINJO Digital. No build step, no frameworks.

**Live preview:** https://template-roofing-khaki.vercel.app

The demo brand **Ridgeline Roofing & Guttering** is example data. Phone `01253 496004` and WhatsApp `07700 900104` are placeholder demonstration numbers.

## Files

| File | Purpose |
| --- | --- |
| `site-config.js` | **The only file you normally edit.** Brand, contact details, colours, fonts, services, triage options, process, projects, reviews, areas, FAQs and feature switches. |
| `index.html` | Page structure and SEO meta tags. |
| `styles.css` | All styling. Colours and fonts come from CSS variables set by the config. |
| `app.js` | Fills the page from the config, builds the JSON-LD, and runs the triage form. |
| `api/enquiry.js` | Vercel Serverless Function that emails inspection requests via Resend. |
| `assets/images/` | Local royalty-free photography used in the hero, report card and projects. |
| `og-image.png` | 1200×630 social share image. |
| `vercel.json` | Static hosting settings and security headers. |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Search engine and AI-search files. |
| `assets/` | Favicon (SVG) and photography. |

## Reusing for a new client

1. Copy this repo (use **Use this template** on GitHub) or duplicate the folder.
2. Edit `site-config.js`: brand name, phone, WhatsApp (international format, e.g. `447700900104`), email, region, colours, services, towns, reviews and FAQs.
3. Update the `<title>`, meta description, canonical URL and Open Graph tags in `index.html`, plus the URLs in `robots.txt`, `sitemap.xml` and `llms.txt`.
4. Replace example reviews and illustrative project cards with the client's real, verified reviews and photos.
5. Remove the preview notice by setting `template.isPreview: false`.
6. Turn sections on or off with `features` (e.g. `reviews: false`).

## Features

- High-trust hero with a free roof inspection call to action and an example photo-backed inspection report card.
- Four-item trust strip: insurance, written fixed quotes, photo evidence, workmanship guarantee.
- Six service cards.
- **Roof Issue Triage & Free Inspection Request**: issue → roof type → urgency → contact details last. Sends the enquiry to `/api/enquiry`, and still offers a pre-filled WhatsApp message (with a photo-send prompt) and a call button.
- Four-step inspection-to-sign-off process, project showcase with local photography (`object-fit: cover`, falls back to SVG illustrations if a project has no `image`), reviews, areas covered, FAQ accordion.
- Sticky mobile bar: Call / WhatsApp / Free Inspection.
- JSON-LD `RoofingContractor` and `FAQPage` generated from the config.
- Accessible: skip link, visible focus, keyboard-friendly radio choices, reduced-motion support.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy

Static site on Vercel — no build command, output directory is the repo root.

## Enquiry emails (Resend)

The inspection request form POSTs JSON to `/api/enquiry`, a zero-dependency Vercel Serverless Function that sends a lead email through [Resend](https://resend.com).

Set these in **Vercel → Project → Settings → Environment Variables**, then redeploy:

| Variable | Required | Purpose |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes, to send email | Your Resend API key. |
| `ENQUIRY_TO_EMAIL` | Yes, to send email | Inbox that receives leads. Separate several addresses with commas. |
| `ENQUIRY_FROM_EMAIL` | No | Sender on a domain verified in Resend, e.g. `Website <enquiries@example.co.uk>`. Defaults to `Website Enquiries <onboarding@resend.dev>`. |
| `ENQUIRY_BRAND_NAME` | No | Business name shown in the email header. |

If `RESEND_API_KEY` or `ENQUIRY_TO_EMAIL` is not set, the endpoint runs in **demo mode**: it validates the request and returns HTTP 200 `{"ok": true, "mode": "demo"}` without sending anything. The form then tells the visitor it is a demo and points them to WhatsApp or phone.

Other behaviour:
- Hidden honeypot field `_hp`: if filled, the request is silently accepted (`mode: "filtered"`) and no email is sent.
- Validation: `name`, `phone` and `postcode` are required; `email` must look valid if given. Invalid requests get HTTP 400.
- If the customer's email is supplied, it is set as `reply_to`, so replying goes straight to them.
- `GET /api/enquiry` reports whether the endpoint is in `demo` or `live` mode.

## Photography credits

Stock photos from Pexels, used under the [Pexels License](https://www.pexels.com/license/) (free to use, no attribution required):
- `slate-terraced-houses.jpg` — Pexels photo 12375097
- `slate-terraces-oxford.jpg` — Pexels photo 35402056, "Victorian Terraced Houses in Oxford, England"
- `slate-roofs-chimneys.jpg` — Pexels photo 34070157, "Historic Row Houses with Chimneys Under Moody Sky"
- `roofer-laying-slate.jpg` — Pexels photo 9431615, "Handyman putting Roof Tiles on Roof"

They are placeholders for the template. Replace them with the client's own job photos.
