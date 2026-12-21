# הקישורים שלי (my-links)

A personal links page in Hebrew (RTL), built with plain HTML, CSS and JavaScript. It has no framework and no build step.

## Run

```
npm install
npm start
```

`npm start` runs `serve .` and prints a local address. Open it in a browser.
The page uses ES modules, so open it through the server, not by double-clicking `index.html`.

## Features

- A card for each link, with a copy button ("הועתק" shows for two seconds).
- Search by title and description.
- Category buttons, plus "הכול".
- Light and dark theme, saved in `localStorage`.

## Files

- `index.html`, `style.css`: the page and its styles.
- `src/app.js`: the page logic.
- `src/data/links.js`: mock data, read only through `getLinks()`.

The links are mock data ("נתוני דמה"). Edit `src/data/links.js` to change them.
