# Openfield

The planner behind [openfield.day](https://openfield.day). Hosted on GitHub Pages: whatever is on `main` is live after a minute or two.

- `index.html`: the page and all its styles
- `src/`: the app. `data.js` holds the example people, tasks, habits and amounts
- `tex/`: flower, sky and grass textures
- `app.js`: built from `src/`. Don't edit it by hand

After changing anything in `src/` or `tex/`, run `npm install` once and then `npm run build`, and commit `app.js` together with your change.

Everything a visitor adds is kept in their own browser. Nothing they add is sent to a server.

## Visitor count

Visits are counted with [GoatCounter](https://www.goatcounter.com) (no cookies, no personal data), at the end of `index.html`. It always reports the path `/`, so the address bar, including a Plus `?unlock=` code, is never sent. The numbers are at https://openfield.goatcounter.com once signed in. To change the GoatCounter site, change the `data-goatcounter` address.

## Plus

Plus is a one-time unlock with no accounts and no server (`src/plus.js`). Free keeps 3 islands you make and 3 people you add; Plus removes the limits and adds the year book download.

To switch it on: make a Stripe payment link, set it to redirect after payment to `https://openfield.day/?unlock={CHECKOUT_SESSION_ID}`, paste the link into `PLUS.link` in `src/plus.js`, then build. Until then the app shows Plus as coming soon. The unlock isn't checked against Stripe, so it works on trust.
