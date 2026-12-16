# Openfield

The planner behind [openfield.day](https://openfield.day). Hosted on GitHub Pages: whatever is on `main` is live after a minute or two.

- `index.html`: the page and all its styles
- `src/`: the app. `data.js` holds the example people, tasks, habits and amounts
- `tex/`: flower, sky and grass textures
- `app.js`: built from `src/`. Don't edit it by hand

After changing anything in `src/` or `tex/`, run `npm install` once and then `npm run build`, and commit `app.js` together with your change.

Everything a visitor adds is kept in their own browser. Nothing is sent to a server.
