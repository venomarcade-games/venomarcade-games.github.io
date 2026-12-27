// To add a game: add an entry here, put its pictures in public/images,
// give it colours in styles.css (.game-<id>), then run "npm run build".
export const games = [
  {
    id: 'sweet',
    name: 'Sweet Tiles',
    logo: 'images/sweet-logo.webp',
    logoSize: [900, 493],
    icon: 'images/sweet-tiles-icon.png',
    text: 'A cozy tile-matching puzzle set in a little bakery. Send treats to your tray, match three to clear them, and empty the board before the tray fills up.',
    points: [
      'Stacked boards that get more clever as you go',
      'Undo, Hint, Shuffle and an extra slot for tricky moments',
      'Levels never run out',
    ],
    store: 'https://play.google.com/store/apps/details?id=com.venomarcade.sweettiles.game',
    screens: ['images/sweet-screen-2.webp', 'images/sweet-screen-1.webp', 'images/sweet-screen-3.webp'],
    friend: { src: 'images/sweet-mascot.webp', size: [480, 610] },
  },
  {
    id: 'word',
    name: 'Word Layer Puzzle',
    logo: 'images/word-logo.webp',
    logoSize: [900, 453],
    icon: 'images/word-layer-icon.png',
    text: 'A relaxing word search with a twist: the letter tiles are stacked in layers. Swipe to spell a word, lift its tiles away, and uncover the picture hiding underneath.',
    points: [
      '50 levels, each with its own hidden picture',
      'Five themes: Fruit, Ocean, Weather, Space and Music',
      'No timer, so you play at your own pace',
    ],
    store: null, // when it is live: https://play.google.com/store/apps/details?id=com.Venomarcade.WordLayerPuzzle
    screens: ['images/word-screen-1.webp', 'images/word-screen-2.webp', 'images/word-screen-3.webp'],
    friend: { src: 'images/word-penguin.webp', size: [460, 491] },
  },
  {
    id: 'capy',
    name: 'Capy Smash',
    logo: 'images/capy-logo.webp',
    logoSize: [900, 459],
    icon: 'images/capy-smash-icon.png',
    text: 'Grumpy red blocks have moved in up in the clouds. Load a brave little pal into your slingshot, pull back, and send them tumbling, but keep the baby capybara safe.',
    points: [
      '50 knockdown levels on floating islands',
      'Three flying pals: Chick, Bunny and Panda',
      'TNT, bombs, rockets and a magnet',
    ],
    store: null, // when it is live: https://play.google.com/store/apps/details?id=com.VenomArcade.CapySmash
    screens: ['images/capy-screen-2.webp', 'images/capy-screen-1.webp', 'images/capy-screen-6.webp'],
    friend: { src: 'images/capy-capy.webp', size: [620, 985] },
  },
]
