# lukepolich.github.io

My portfolio site, served by GitHub Pages at https://lukepolich.github.io.

Plain HTML, CSS and JavaScript: no build step.

- `index.html`: the page and all project write-ups
- `style.css`: styles and the Navy / HUD / Light themes
- `site.js`: theme switcher, project filters, scroll fade-in
- `img/`: screenshots

To add a project, copy one `<article class="card">` block in `index.html` and set its `data-cat` (app, ai, game, hardware).

Preview locally:

```
python -m http.server 8000
```
