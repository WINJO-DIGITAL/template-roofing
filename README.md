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
| `vercel.json` | Static hosting settings and security headers. |
| `robots.txt`, `sitemap.xml`, `llms.txt` | Search engine and AI-search files. |
| `assets/` | Favicon and social share image (SVG). |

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
- **Roof Issue Triage & Free Inspection Request**: issue → roof type → urgency → contact details last. Produces a pre-filled WhatsApp message and prompts the customer to send photos. Nothing is sent to a server; to collect enquiries by email, connect the form to a form service or serverless function.
- Four-step inspection-to-sign-off process, project showcase (SVG illustrations, no image files to break), reviews, areas covered, FAQ accordion.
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
