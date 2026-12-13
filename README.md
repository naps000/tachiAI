# tachiAI

A reader for comics made in its own AI studio. The studio is not built yet, so the site is the reader shell with empty shelves.

Live: https://tachiai.vercel.app

## What is here

- `index.html` – the four views: Home, Browse, Studio, Library
- `styles.css` – design tokens and layout (phone first, bottom tab bar under 860px)
- `app.js` – hash routing, browse filters, empty cover slots
- `fonts/` – Dela Gothic One and Zen Kaku Gothic New, Latin subsets (SIL Open Font License 1.1)

No build step. Open `index.html` or push to `main` and Vercel deploys it.

## Adding real series later

Shelves are filled by `fillShelves()` in `app.js`, which currently draws blank cover slots. Swap it for real data when the studio can publish.

Built by [Naps000](https://github.com/naps000).
