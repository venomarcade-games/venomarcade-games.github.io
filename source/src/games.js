// To add a game: add an entry here, put its pictures in public/images, then run "npm run build".
// Every game gets a card on the home page and a page of its own: <page>.html
export const games = [
  {
    id: 'sweet',
    page: 'sweet-tiles',
    name: 'Sweet Tiles',
    line: 'Match three treats in a cozy little bakery.',
    text: 'A relaxing tile-matching puzzle. Tap treats to send them to your tray, match three to clear them, and empty the board before the tray fills up.',
    art: 'images/sweet-art.webp',
    icon: 'images/sweet-tiles-icon.png',
    logo: { src: 'images/sweet-logo.webp', size: [900, 493] },
    tint: '#ffe9f0',
    genre: 'Tile-matching puzzle',
    price: 'Free, with ads',
    store: 'https://play.google.com/store/apps/details?id=com.venomarcade.sweettiles.game',
    screens: ['images/sweet-screen-2.webp', 'images/sweet-screen-1.webp', 'images/sweet-screen-3.webp'],
    features: [
      ['Easy to learn', 'Tap any treat that is not covered. Three of the same kind clear from the tray, which holds seven.'],
      ['Boosters for tricky moments', 'Undo a move, ask for a hint, shuffle the board, or add one more slot to your tray.'],
      ['Always another level', 'Stacked boards get more clever as you go, and the levels never run out.'],
    ],
  },
  {
    id: 'word',
    page: 'word-layer-puzzle',
    name: 'Word Layer Puzzle',
    line: 'Find the words, lift the tiles, reveal the picture.',
    text: 'A relaxing word search with a twist: the letter tiles are stacked in layers. Swipe to spell a word, lift its tiles away, and uncover the picture hiding underneath.',
    art: 'images/word-art.webp',
    icon: 'images/word-layer-icon.png',
    logo: { src: 'images/word-logo.webp', size: [900, 453] },
    tint: '#e3f3fb',
    genre: 'Word puzzle',
    price: 'Free, with ads and optional purchases',
    store: null, // when it is live: https://play.google.com/store/apps/details?id=com.Venomarcade.WordLayerPuzzle
    screens: ['images/word-screen-1.webp', 'images/word-screen-2.webp', 'images/word-screen-3.webp'],
    features: [
      ['Words under words', 'Tiles are stacked up to three high. Every word you find frees the letters below it.'],
      ['50 hidden pictures', 'Five themes to explore: Fruit, Ocean, Weather, Space and Music.'],
      ['No timer', 'Play at your own pace, and use a hint whenever you get stuck.'],
    ],
  },
  {
    id: 'capy',
    page: 'capy-smash',
    name: 'Capy Smash',
    line: 'Aim the slingshot and save the baby capybara.',
    text: 'Grumpy red blocks have moved in up in the clouds. Load a brave little pal into your slingshot, pull back, and send them tumbling, but keep the baby capybara safe.',
    art: 'images/capy-art.webp',
    icon: 'images/capy-smash-icon.png',
    logo: { src: 'images/capy-logo.webp', size: [900, 459] },
    tint: '#eee7ff',
    genre: 'Slingshot puzzle',
    price: 'Free, with ads',
    store: null, // when it is live: https://play.google.com/store/apps/details?id=com.VenomArcade.CapySmash
    screens: ['images/capy-screen-2.webp', 'images/capy-screen-1.webp', 'images/capy-screen-6.webp'],
    features: [
      ['Real slingshot physics', 'Every tower wobbles, tips and falls in its own way, so one clever shot can do a lot.'],
      ['Three flying pals', 'Chick, Bunny and Panda each have their own power, and you can upgrade all three.'],
      ['50 cloud levels', 'Travel from island to island with TNT, bombs, rockets and a magnet to help.'],
    ],
  },
]
