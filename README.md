# Custodian — Website UI Kit

A high-fidelity recreation of the **Custodian marketing site** in the v3.0 time-mark
brand. The marketing surface lives in the *deep-green world*: a confidential, archival
landing experience that reframes selling a business as stewardship.

> No production site code or Figma was provided. This kit is constructed from the brand
> guidelines, the one-pager, and the product description — it is the canonical visual
> reference, not a copy of shipped code.

## Run it
Open `index.html`. It renders the full single-page site with a working
"Request an introduction" modal (in-confidence form → confirmation).

## Files
- `index.html` — mounts the page; deep-green ground + fixed grain overlay; owns the
  `Request an introduction` modal state.
- `Nav.jsx` — `Nav` (sticky, translucent-green-on-scroll), `NavLink`, `Hero` (display
  headline + lead + CTAs + tilted `ConfidentialCard`), `CTAButton` (primary /
  primary-light / ghost / ghost-dark with hover states), `BrassDot`, `Metric`.
- `Sections.jsx` — `WhyNow` (the three why-now stats), `WhatItIs` (ledger-grid of
  problem / wedge / experience / origination edge), `HowItWorks` (four steps),
  `ClosingCreed` (the "next custodian" creed), `Footer`, `RequestModal`, `Field`.

## Notes & conventions
- Two grounds only: deep green `#13291F` (hero, what-it-is, creed, footer-ink) and
  parchment `#F5EEE1` (why-now, how-it-works). Sections alternate for rhythm.
- Brass is a marker — kickers, the verified dot, hover underlines. Never a fill.
- The `gap:1px` over a line-coloured background makes the ledger-cell grid.
- Headlines carry one italic-in-brass/green emphasis. British English, sentence case.
- All logos pull from `../../assets/`; type + tokens from `../../colors_and_type.css`.
