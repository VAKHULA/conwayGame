**English** · [Українська](README.uk.md)

# Game of Life

[Conway's Game of Life](https://en.wikipedia.org/wiki/Conway%27s_Game_of_Life): a field of cells that live, die and multiply by three simple rules. Start from a random field or pick one of 16 figures, from a blinker to the Gosper glider gun.

Plain HTML, CSS and JavaScript. No libraries and no build step: Yarn is only used for the local dev server.

<p align="center">
  <a href="https://vakhula.github.io/conway-game-of-life/">
    <img src="life.webp" alt="The Gosper glider gun fires gliders across a dark field of dots: open the live version" width="100%">
  </a>
</p>

**Live preview:** https://vakhula.github.io/conway-game-of-life/

```
index.html          page
css/style.css       styles
js/main.js          buttons, sliders and the timer
js/life.js          the rules; knows nothing about the page
js/field.js         drawing on the canvas
js/patterns.js      the figures
tests/life.test.js  tests for the rules and the figures
life.webp           looped animation for this README
preview.jpg         picture for link previews
404.html            "page not found" page
package.json        dev server (five-server) and the test script
.nvmrc              Node.js version (26)
.nojekyll           tells GitHub to publish the files as they are
```

## Use

- **Play / pause** and **random field:** the two round buttons.
- **More settings:** scroll the panel up to change the cell size and the speed (1–5 generations a second) or to insert a figure.
- **Figures** go to the middle of an empty field. If a figure doesn't fit, the cells get smaller.
- **Full screen:** the button in the corner of the field.

## Rules

1. A living cell with 2 or 3 living neighbours stays alive.
2. A dead cell with exactly 3 living neighbours comes to life.
3. All other cells die or stay dead.

The field has edges, and everything outside it is dead. That is why gliders break when they reach the border.

## Add a figure

Add it to the list in `js/patterns.js`: `O` is a living cell, `.` is a dead one. All rows must have the same length.

## Dev server

Requires Node.js 26 and Yarn. With nvm, switch to the right Node.js version in the project folder:

```sh
nvm use
```

Install once:

```sh
yarn install
```

Then start it:

```sh
yarn dev
```

It opens `http://localhost:5500` and reloads the page every time you save a file.

Run the tests:

```sh
yarn test
```

## Publish

GitHub Pages publishes the `main` branch: every push updates the site in about a minute.

In a copy of this repository, turn it on once: Settings → Pages → *Deploy from a branch* → `main` → `/ (root)` → Save.

If the repository has a different name or the site gets its own domain, change the `/conway-game-of-life/` links in `404.html` and the `og:` addresses in `index.html`.

## Credits

- Project structure: [github-pages-starter](https://github.com/VAKHULA/github-pages-starter).
