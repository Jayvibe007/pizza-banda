# Pizza Banda website

Static, no build step, no server, no keys. Hosted on GitHub Pages.

- `index.html`: the page. English text is in the HTML, Polish in `js/i18n.js`.
- `data/menu.json`: pizzas, dips and prices (edit here, both languages).
- `data/themes.json`: seasonal themes (winter snow, Christmas lights and banner, New Year, Valentine's, Easter, Halloween, 11 November). Preview with `?theme=christmas`, `?theme=winter,christmas` or `?theme=none`. Set `"enabled": false` to switch off.
- `assets/img/`: stock photos (see SOURCES.md). Swap in your own photos in `js/main.js` (`photos` list).
- Search the page for `[` to find placeholders that need confirming (hours, email, prices, Classica, history).
- `SOURCES.md`: where every fact came from.

Local preview: `python3 -m http.server` in this folder.
