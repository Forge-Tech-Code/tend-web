# CLAUDE.md

The website for **Tend**. The app is `../tend`. Vite, React and vite-react-ssg, plain CSS in `src/index.css`.

## The design

White, ink black and one hot orange. The year is the picture: a dot for each day (chosen by the owner on 2026-12-20). The big button
fills in today, and the goal buttons redraw the year. The year in `Year.jsx` is made up and fixed, so the prerendered page and the
browser agree: do not use the real date there.

Light and dark follow the system until the visitor presses ◐ (stored as `theme` in `localStorage`; a
script in `index.html` applies it before the first paint). Font: Hanken Grotesk. There are no pictures.

## Commands

```bash
source ~/.nvm/nvm.sh && npm ci && npm run build && npm test
```

`npm run build && npm test` is the gate, and `.github/workflows/ci.yml` runs it on every push. The tests
read the **built** site, so build first. Locally, `CHROMIUM_PATH=/usr/bin/google-chrome npm test` skips the
Playwright browser download.

- `tests/general.test.mjs`, `browser.test.mjs` and `lib.mjs` are the same in the four app sites. They come from
  `../word-and-rijec-dot-com`, with a few per-page settings added to `general.test.mjs`.
- `tests/page.test.mjs` holds this site's own rules. `tests/site.config.mjs` holds its pages and domain: a new
  page needs a line there.
- When a test fails, fix the page, not the test, unless the rule itself changed.

## Rules

- Calm, very little copy.
- Never write a root-relative `/…` path; pages one directory down use `asset(path, depth)`.
- A new page needs an entry in `routes.jsx` twice: `routes` and `PAGES`. It also needs one in `tests/site.config.mjs`.
- `src/pages/Privacy.jsx` mirrors `../tend/PRIVACY.md`. Change both together.
- The app gets the same look in its version 1.2.0 (`ui/theme/Palette.kt`). Until that ships, its colours and fonts differ.

## Seasonal copy

The home page has a Christmas part and a New Year part, both about what the app does, never an offer. Remove the first in
early January and the second at the end of January, together with the store text (`../tend/store/play-console.md`).

## What is placeholder

The terms (an unreviewed draft). The Play link 404s until the
app is listed.

## Publishing

The repo is `Forge-Tech-Code/tendapp-dot-xyz` on GitHub, and it is **public**. Commit messages carry no
`Co-Authored-By` or session trailers. `.github/workflows/deploy.yml` deploys every push to `main` to
https://tendapp.xyz/
(the github.io address redirects there), and Play's privacy policy link points there.

The domain is in `site.url`, `public/CNAME`, `robots.txt`, `sitemap.xml` and `404.html`. The sitemap is hand-written: a new page needs a line there.
`public/og.png` is a 1200x630 shot of the top of the home page in light mode; reshoot it when that or the price changes.
