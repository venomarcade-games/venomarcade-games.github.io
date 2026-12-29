# venomarcade-games.github.io

Website for VenomArcade Games, published with GitHub Pages at https://venomarcade-games.github.io

The home page is made with React, Bootstrap and Motion. Its code is in `source/`; the build is copied
to the root of this repo, and that is what GitHub Pages shows.

| Path | What |
|---|---|
| `source/src/` | Code of the home page and the game pages. The games are listed in `games.js` |
| `source/public/images/` | Its pictures |
| `index.html`, `sweet-tiles.html`, `word-layer-puzzle.html`, `capy-smash.html`, `assets/`, `images/` | The built pages. Do not edit them by hand, the next build replaces them |
| `privacy-policy.html` | Privacy policy for all our games (linked in Play Console and in the games), edited by hand |
| `app-ads.txt` | AdMob's file. It must stay in the root |

## Change the home page
Needs [Node.js](https://nodejs.org). In `source/`:

```
npm install
npm run dev      # live preview while editing
npm run build    # builds and copies to the root; then commit and push
```

## Add a new game
Add an entry to `source/src/games.js`, put its pictures in `source/public/images/`, then build. It gets a card on
the home page and a page of its own.
