# Pizza Banda website

Static, no build step, no server, no keys. Hosted on GitHub Pages.

- `index.html`: the page. English text is in the HTML, Polish in `js/i18n.js`.
- `data/menu.json`: pizzas, dips, prices, toppings (both languages) and the tags the "Find your pie" picker uses (heat 0-2, meat, moods).
- `data/themes.json`: seasonal themes (winter snow, Christmas lights and banner, New Year, Valentine's, Easter, Halloween, 11 November). Preview with `?theme=christmas`, `?theme=winter,christmas` or `?theme=none`. Set `"enabled": false` to switch off.
- `assets/img/`: illustrative stock photos in responsive WebP sizes (see SOURCES.md). Gallery list is `photos` in `js/main.js`; hero is in `index.html`.
- Search the page for `[` to find placeholders that need confirming (hours, email, prices, Classica, history).
- `SOURCES.md`: where every fact came from.

Local preview: `python3 -m http.server` in this folder.
