# CLAUDE.md

A Hebrew (RTL) personal links page. Rules for working in this repo:

- **Plain files only.** HTML, CSS and JavaScript. No framework, no build step, no new npm packages.
- **Relative paths only.** The site is published under a GitHub Pages sub-path, so use `./style.css` and `./src/app.js`, never `/...`.
- **Data only through `getLinks()`.** Code reads links only by calling `getLinks()` from `src/data/links.js`. Never import `mockLinks` elsewhere. In a real application `getLinks()` will fetch from a server.
- The page is Hebrew: `lang="he"`, `dir="rtl"`. Use logical CSS properties (`margin-inline`, etc.).
- The main color is the CSS variable `--accent`. Keep the light and dark themes working.
- The page must not scroll sideways at 360px width. Long text and URLs must wrap.
- Run the page with `npm start`.
