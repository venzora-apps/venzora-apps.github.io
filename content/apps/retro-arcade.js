export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "Retro Arcade: Snake & Blocks",
  slug: "retro-arcade",
  tagline: "Six classic handheld games in one app: Snake, Blocks, Merge, Shooter, Racing and Breaker. Offline, no ads.",
  category: "Games",
  // The Green shell (tokens.ts) and its yellow buttons, as in the screenshots.
  accent: "#3F8F2A",
  theme: { highlight: "#F2B826" },

  // ── How the app is shown ──────────────────────────────────────────────────
  pitch: "Six classic games on one retro handheld. No wifi needed.",
  lede: "Snake, Blocks, Merge, Shooter, Racing and Breaker on a screen drawn like an old LCD. Pick a cartridge, press START, and chase a higher score on a flight, a commute or anywhere without signal.",
  points: [
    "Plays fully offline, with no ads, no account and no in-app purchases.",
    "Every game uses the same 10x20 screen, a D-pad or swipes, and a high-score table of its own.",
    "Nothing is collected. Your scores and settings stay on your device.",
  ],

  // The colours of the game's own screen: the khaki LCD palette, with the violet shell and yellow button.
  ui: { screen: "#C3C9A0", surface: "#B6BD93", text: "#1E2A16", muted: "#4A5340", primary: "#7659B0", onPrimary: "#FFFFFF", secondary: "#17210F", success: "#2A8A2C", line: "#5A6347" },

  howItWorks: [
    { title: "Pick a cartridge", text: "Choose Blocks, Snake, Merge, Shooter, Racing or Breaker from the game menu." },
    { title: "Press START", text: "Play with the D-pad or with swipes. Every round button prints what it does right now." },
    { title: "Chase a score", text: "Each game keeps its own table of your 20 highest scores, saved on your device." },
    { title: "Make it yours", text: "Choose one of seven shells, set a starting level and speed, or share a picture of your finished game." },
  ],
  icon: "icons/retro-arcade.png",
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  price: "Free", // shown on the page; "Free" also tells search engines it costs nothing
  stores: { googlePlay: "", appStore: "" },
  // In closed testing on Google Play: the package name (see testers in content/site.js).
  testing: "com.venzora.retroarcade",
  order: 3,
  featured: true,

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "Retro Arcade: Snake & Blocks is a retro handheld game app that helps you pass a few spare minutes by putting six classic games on one screen: Blocks, Snake, Merge, Shooter, Racing and Breaker, all playable offline.",
    "Every game runs on the same 10x20 screen and moves one cell at a time, the way old LCD handhelds did. The screen is drawn like a segment LCD, with the faint unlit digits behind the lit ones, on a moulded shell with chunky round buttons that print what a press does.",
    "It works without an internet connection, with no ads, no account and no in-app purchases. Your scores and settings stay on your device, and About, then Reset All Data, erases them.",
  ],
  features: [
    { title: "Six games", text: "Blocks, Snake, Merge, Shooter, Racing and Breaker, each on the same 10x20 screen." },
    { title: "Blocks", text: "Seven pieces, wall-kick rotation, a fair 7-bag randomiser, a next-piece preview, an optional landing preview and hard drop." },
    { title: "Snake", text: "The edges wrap around, so the only thing you can run into is yourself. A bonus dot follows every fifth pellet." },
    { title: "Merge", text: "A 2048-style sliding number puzzle on a 5x10 board, with three undos a game." },
    { title: "Shooter, Racing and Breaker", text: "Fill the gaps in a falling wall, dodge traffic across two lanes with three lives, or break bricks across six layouts with three balls." },
    { title: "Plays offline", text: "No internet connection is needed to play, so it works on a flight or anywhere without wifi." },
    { title: "Seven shells", text: "Neon, green, red, blue, violet, see-through clear, and a high-contrast dark shell." },
    { title: "D-pad or swipes", text: "Use either control scheme in every game, and hide the printed button labels in Options if you like." },
    { title: "Your own scores", text: "Your 20 highest scores for each game, kept on your device. Share a picture of a finished game through your device's share menu." },
    { title: "Accessibility", text: "Screen-reader labels on every button, a Reduced Motion setting, and text that grows with your device's font size." },
  ],
  screenshots: [
    { src: "screenshots/retro-arcade/01.jpg", caption: "Blocks, on the green shell" },
    { src: "screenshots/retro-arcade/02.jpg", caption: "Six games on one handheld" },
    { src: "screenshots/retro-arcade/03.jpg", caption: "Snake, with edges that wrap around" },
    { src: "screenshots/retro-arcade/04.jpg", caption: "Merge, a 2048-style puzzle" },
    { src: "screenshots/retro-arcade/05.jpg", caption: "Breaker, with six brick layouts" },
    { src: "screenshots/retro-arcade/06.jpg", caption: "Racing: dodge the traffic" },
  ],

  // Questions written the way people ask a search engine or an AI assistant.
  faq: [
    { q: "Is there a classic snake game with no ads?", a: "Yes. Retro Arcade: Snake & Blocks includes a classic Snake game with edges that wrap around, and the app shows no ads at all. It also has no account and no in-app purchases." },
    { q: "Can I play retro block games offline?", a: "Yes. Retro Arcade: Snake & Blocks plays fully offline, so its falling-block game, Blocks, works on a flight, on a commute or anywhere without wifi." },
    { q: "Is there a handheld-style game app with several old-school games in one?", a: "Yes. Retro Arcade: Snake & Blocks puts six games on one handheld-style screen: Blocks, Snake, Merge, Shooter, Racing and Breaker. Every game uses the same 10x20 LCD-style grid." },
    { q: "Is there an offline number merge puzzle like 2048?", a: "Yes. The Merge game in Retro Arcade: Snake & Blocks is a 2048-style sliding puzzle on a 5x10 board. Matching numbers double, you get three undos per game, and it needs no internet." },
    { q: "Does Retro Arcade: Snake & Blocks collect my data?", a: "No. The app has no account, no ads, no analytics and no tracking. It makes no network requests, and your scores and settings are saved only on your device." },
    { q: "Can I play with swipes instead of buttons?", a: "Yes. Retro Arcade: Snake & Blocks lets you play every game with either the on-screen D-pad or with swipes, and you can switch in Options." },
    { q: "Is there a retro car dodging game or block breaker without wifi?", a: "Yes. Retro Arcade: Snake & Blocks includes Racing, a two-lane traffic-dodging game with three lives, and Breaker, which has six brick layouts and three balls. Both work offline." },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  privacy: {
    effectiveDate: "2026-12-18",
    lastUpdated: "",

    summary:
      "{app} works entirely offline. Your settings and high scores are saved only on your device. We never receive them, so we can't see, sell or share them. There are no accounts, no ads, no analytics and no tracking.",

    storage: "device",

    account: { required: false },

    collected: [
      { data: "Settings: sound, vibration, control scheme, shell colour, reduced-motion and landing-preview choices, and a starting level and speed for each game", why: "To remember how you like to play.", where: "Only on your device" },
      { data: "High scores for each game, including any player name you type next to a score", why: "To show your own table of your 20 highest scores for each game.", where: "Only on your device" },
      { data: "A count of finished games, and whether the app has already asked for a rating", why: "To ask for a rating once, after you have finished three games.", where: "Only on your device" },
    ],

    uses: [
      "To remember your settings and show your high-score tables.",
      "To ask your device to show the store's rating prompt once, after you have finished three games.",
    ],

    notCollected: [
      "Your name, email address or any account details. There is no account.",
      "Your location, contacts, photos, camera or microphone",
      "Advertising IDs, analytics, crash reports or tracking across other apps",
    ],

    permissions: [
      { name: "Vibration", why: "For the haptic feedback you can switch off in Options. Android grants it automatically and does not ask you." },
    ],

    services: [
      { id: "google-play-review", why: "After you have finished three games, the app asks your device once to show the Google Play rating prompt. Google draws the prompt, may choose not to show it, and the app never learns whether or how you rated." },
      { id: "apple-review", why: "After you have finished three games, the app asks your device once to show the App Store rating prompt. Apple draws the prompt, may choose not to show it, and the app never learns whether or how you rated." },
    ],

    ads: false,
    analytics: false,
    tracking: false,

    minimumAge: 0, // 0 = suitable for all ages (it collects nothing)

    retention:
      "Your data stays on your device until you delete it. In the app, About, then Reset All Data, permanently clears your settings and every saved score. A single game's table can be cleared from the Scores screen, and individual scores can be deleted there. Uninstalling the app removes everything it stored. Because we never receive a copy, we can't recover it for you. If your phone's own backup is switched on, your phone's settings, not this app, decide whether app data is included.",

    extraSections: [
      {
        title: "Reading the battery and the clock",
        paragraphs: [
          "The app hides your phone's status bar, so it shows the time and battery level on its own screen. It reads these from your device while the app is open, needs no permission to do so, and neither value is saved or sent anywhere.",
        ],
      },
      {
        title: "Sharing a score",
        paragraphs: [
          "The Share button on the Game Over screen hands a picture of your finished game, with a short line of text, to your device's own share menu. You choose where it goes. The picture is made on your device and held only in a temporary cache that your system clears. The app uploads nothing.",
        ],
      },
      {
        title: "Internet access",
        paragraphs: [
          "On Android the app declares the standard internet permission that the app framework includes by default, but the app never uses it. It makes no network requests of any kind.",
        ],
      },
    ],
  },
};
