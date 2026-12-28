# habjo.net

My website, hosted with GitHub Pages. It's plain HTML, CSS and JavaScript with no build step.

## Add a tool

1. Copy `_template` to a new folder. The folder name is the address, so `newtool` becomes habjo.net/newtool/.
2. Edit the title, description, inputs and math in its `index.html`.
3. Add a link to the list in the main `index.html`.
4. Add the address to `sitemap.xml`.

If it isn't ready yet, link to `/coming_soon/` instead.

## Change the look

Everything is in `tape.css`. The light and dark colors are at the top.

## Test it on your computer

Run `python3 -m http.server` in this folder and open <http://localhost:8000>. Opening the files directly won't load the stylesheet.
