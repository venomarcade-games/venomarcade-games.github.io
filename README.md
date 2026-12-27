# venomarcade-games.github.io

Website for VenomArcade Games, published with GitHub Pages at https://venomarcade-games.github.io

The home page is made with React, Bootstrap and Motion. Its code is in `source/`; the build is copied
to the root of this repo, and that is what GitHub Pages shows.

| Path | What |
|---|---|
| `source/src/` | Code of the home page. The games are listed in `games.js` |
| `source/public/images/` | Its pictures |
| `index.html`, `assets/`, `images/` | The built page. Do not edit `index.html` by hand, the next build replaces it |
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
Add an entry to `source/src/games.js`, put its pictures in `source/public/images/`, give it colours in
`source/src/styles.css` (`.game-<id>`), then build.
