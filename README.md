# venomarcade-games.github.io

Website for VenomArcade Games, published with GitHub Pages at https://venomarcade-games.github.io

| File | What |
|---|---|
| `index.html` | Studio home page with the games list |
| `privacy-policy.html` | Privacy policy for all our games (link it in Play Console) |
| `images/` | Game icons and banners |
| `app-ads.txt` | Add when AdMob is set up (see below) |

## Adding AdMob's app-ads.txt
1. In AdMob, open **Apps > View all apps > app-ads.txt** and copy the line it gives you
   (it looks like `google.com, pub-0000000000000000, DIRECT, f08c47fec0942fa0`).
2. Create `app-ads.txt` in the root of this repo with that line and push.
3. Make sure the **Website** field in the Play Console store listing is `https://venomarcade-games.github.io`.
   AdMob can take up to 24 hours to check it.

## Adding a new game
Copy the `<article class="game">` block in `index.html`, change the text and images, and push.
