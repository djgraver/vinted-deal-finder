# Vinted deal finder

A single-page deal finder for Vinted Australia. You describe what you're hunting, grab listings from Vinted with a bookmarklet, and Claude scores each one against estimated market value (AUD), with a short reason and red flags. A Picks tab suggests undervalued things to search for.

## Two ways to run it

- **On claude.ai (full version):** Claude scoring, Picks and synced storage all work there.
- **GitHub Pages (this repo):** hunts, Vinted search links, the Grab bookmarklet, import and filtering all work. Data is kept in your browser's localStorage. Claude scoring and Picks need the claude.ai runtime and are switched off here.

## Files

- `index.html`: the built page (served by Pages).
- `src/tpl.html`: page source, with `__BM__` and `__DEF__` placeholders.
- `src/bm.js`: the Grab bookmarklet. It reads up to 5 search pages from Vinted's own search feed in your signed-in browser, pausing 2.5 to 5.5 s between pages, and falls back to reading the visible page.
- `src/defaults.json`: the starter hunts.
- `src/build.js`: run `node src/build.js` to rebuild `index.html`.

The bookmarklet only reads search results. Nothing here buys, pays, or messages sellers.
