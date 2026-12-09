# Spot Height Limited — Corporate Website

A complete, static corporate website for **Spot Height Limited**, a Nigerian
civil/structural engineering and construction company. Built with plain
HTML5, CSS3 and vanilla JavaScript only — no frameworks, no build step.

## Source material

All company information, service descriptions, personnel details and
project photographs are sourced directly from the company's supplied
Company Profile PDF. No statistics, testimonials, certifications, clients,
or contact details have been invented. Where the PDF did not provide a
specific piece of information (e.g. business hours, verified map
coordinates), an explicit placeholder is shown instead.

## File structure

```
spot-height/
│
├── index.html          Homepage
├── about.html           Company overview, vision, mission, approach
├── services.html        Civil/Structural Consultancy, Steel Fabrication
│                          & Erection, Building Construction
├── projects.html        Filterable project portfolio + lightbox gallery
├── team.html             Management & technical personnel
├── contact.html          Contact information + validated contact form
│
├── css/
│   └── style.css         Full design system: tokens, layout, components
│
├── js/
│   └── script.js         Navigation, scroll reveal, filtering, lightbox,
│                          testimonials data, form validation
│
├── images/
│   ├── logo/              Extracted company logo (with white circular
│   │                       badge version used in the site header/footer)
│   ├── projects/           Project photographs cropped from the PDF at
│   │                       high resolution
│   ├── team/                (reserved — no personnel photographs were
│   │                       supplied; the team page uses a typographic
│   │                       profile design instead of invented portraits)
│   └── general/             Supporting imagery (hero background)
│
└── README.md
```

## Design notes

- **Color palette** — derived directly from the company logo: deep navy
  (`#0A2C6C` / `#061A3F`) and steel blue (`#1591DD`), with a muted oxide-red
  accent (`#A83B2B`) referencing the red-oxide primer visible on the
  company's structural steelwork. Neutral grays and off-whites carry the
  balance of the page.
- **Typography** — Libre Franklin (headings, strong condensed engineering
  feel) paired with Source Sans 3 (body copy, high legibility).
- **Layout** — deliberately varied: full-bleed hero, split image/text
  sections, an editorial pull-quote, a filterable project grid, and a
  personnel table — rather than a single repeating card pattern.
- **Imagery** — every project photograph is cropped directly from the
  supplied PDF's embedded images (rendered at 4× resolution before
  cropping for quality), not fabricated or stock-sourced.

## Known placeholders (intentional)

These are clearly marked in the UI and should be replaced by the company
before the site is considered final:

- Testimonials section (`js/script.js` → `testimonialData`) — structured
  and ready for genuine client feedback, currently empty by design.
- Contact page map embed — a placeholder block, pending verified
  coordinates for an embedded map.
- Contact page business hours — a placeholder pending confirmation.
- Contact form — validates and shows a success state on submit, but is
  **frontend-only**; no backend/email service is wired up. Wire the
  `<form id="contact-form">` in `contact.html` up to a real endpoint
  (or a service such as Formspree) to make it functional.

## Running locally

No build step is required. Open `index.html` directly in a browser, or
serve the folder with any static file server, e.g.:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Browser support

Built with standard, widely supported CSS (Grid, custom properties,
`aspect-ratio`) and vanilla JS (`IntersectionObserver`, `fetch`-free form
handling). Tested layout targets: modern evergreen browsers on desktop,
tablet and mobile (iOS Safari, Chrome Android).

---

© 2026 Spot Height Limited. All Rights Reserved.
