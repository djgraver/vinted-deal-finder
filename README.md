# Vinted deal finder

A single-page deal finder for Vinted Australia. You describe what you're hunting, grab listings from Vinted with a bookmarklet, and Claude scores each one against estimated market value (AUD), with a short reason and red flags. A Picks tab suggests undervalued things to search for.

## Two ways to run it

- **On claude.ai (full version):** Claude scoring, Picks and synced storage all work there.
- **GitHub Pages (this repo):** hunts, Vinted search links, the Grab bookmarklet, import and filtering all work. Your own data is kept in your browser's localStorage, and the daily results load from `data/listings.json`. Claude scoring and Picks need the claude.ai runtime and are switched off here.

## Files

- `index.html`: the built page (served by Pages).
- `src/tpl.html`: page source, with `__BM__` and `__DEF__` placeholders.
- `src/bm.js`: the Grab bookmarklet. It reads up to 5 search pages from Vinted's own search feed in your signed-in browser, pausing 2.5 to 5.5 s between pages, and falls back to reading the visible page.
- `src/defaults.json`: the starter hunts.
- `src/build.js`: run `node src/build.js` to rebuild `index.html`.

## Daily check

`daily/run.mjs` runs once a day on a home computer. It searches Vinted signed out for each hunt in `data/hunts.json`, a few seconds apart, and stops if Vinted blocks it. Claude sorts new or repriced listings by title, then reads up to 150 descriptions (likely deals first, then vague titles, then the rest) and scores those again with the description. Anything left over waits for the next run and is marked as scored from the title only. The results go to `data/listings.json`. Sold listings drop out.

Hunts are shared: the page reads `data/hunts.json` and saves changes to it through the GitHub API, using a fine-grained token (this repo only, Contents: write) that stays in the browser. New hunts wait there until the daily check plans their searches. `src/defaults.json` is only the fallback.

The scheduled job runs an installed copy of `daily/run.mjs`, so after changing that file, copy it to `~/.local/lib/vinted-daily/`.

- `node daily/run.mjs --only <hunt id>`: run one hunt.
- `node daily/run.mjs --again`: run again the same day.
- `node daily/run.mjs --no-push`: run without publishing.

The bookmarklet and the daily check only read search results and listing pages. Nothing here buys, pays, or messages sellers.
