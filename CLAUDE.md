# Working on Openfield

- The live site is https://openfield.day, served by GitHub Pages from `main`. Keep `CNAME` and `.nojekyll`.
- Always pull before editing.
- `app.js` is a build output. After changing `src/` or `tex/`, run `npm install` (first time) and `npm run build`, then commit `app.js` with the source change. Otherwise the live site doesn't change.
- Text-only or style-only changes in `index.html` need no build.
- Preview with any static server, e.g. `python3 -m http.server`, and check desktop, 1024 wide and phone sizes.
- Visitors' data lives in localStorage under `openfield.app.1`. Keep that shape loading when you change it.
- This repo is public: no keys, passwords or private contact details.
- Look: one meadow, one sky set by mood. Unbounded for names and numbers, Hanken Grotesk for the rest. No text under 14px.
