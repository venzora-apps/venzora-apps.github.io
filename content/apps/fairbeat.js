// Facts from the app's own project (Desktop/Work/React-Native-Apps/Golf-Tempo-Trainer): docs/PLAN.md, marketing/play-store-release.md
// and src/app/privacy.tsx, which says the same as the policy below. Change both, and the date in both.
export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "Fairbeat",
  slug: "fairbeat",
  tagline: "Three sounds that keep your golf swing in rhythm: start, top and hit.",
  category: "Sports",
  accent: "#4B7A0E",
  theme: { highlight: "#7DB51B" },

  // ── How the app is shown ──────────────────────────────────────────────────
  pitch: "Do you rush your swing?",
  lede: "For everybody who plays golf.",
  points: [
    "One sound for the start, one for the top, one for the hit. You listen, and your swing follows.",
    "Any speed, slow or quick. Or the rhythm of your own best swing, taken from a video.",
    "Works offline. No account, no ads, nothing locked. Your videos stay on your phone.",
  ],
  ui: { screen: "#F2F2F2", surface: "#FFFFFF", text: "#111111", muted: "#666666", primary: "#4B7A0E", onPrimary: "#FFFFFF", secondary: "#7DB51B", success: "#93C83A", line: "#E3E3E3" },
  showcase: [],
  howItWorks: [
    { title: "Choose what you practice", text: "Full swing, short shots or putting. Each keeps its own rhythm." },
    { title: "Press Start and stand ready", text: "Two quiet ticks tell you that a swing is about to begin." },
    { title: "Swing to the sounds", text: "Start, top, hit. Then a pause for the next ball, as long as you like." },
    { title: "Make it yours", text: "A little slower, a little quicker, or exactly like one good swing from a video." },
  ],
  icon: "icons/fairbeat.png",
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  stores: { googlePlay: "", appStore: "" },
  price: "Free",
  order: 17,
  featured: false,

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "Fairbeat is a golf tempo trainer that helps golfers who rush their swing keep the same rhythm every time, with three sounds: one for the start, one for the top and one for the hit.",
    "You choose how long a swing takes, how that time is shared between the way back and the way down, and how long the pause is until the next ball. The sounds go on when the screen is off, also with headphones.",
    "You can also take the rhythm of your own swing. Choose a video of one good swing, mark three moments picture by picture, and practice to exactly that. The video stays on your phone. There is no account, and the app is free.",
  ],
  features: [
    { title: "Any speed", text: "From 0.60 to 3.00 seconds from start to hit, in small steps. Slow and quick are both fine." },
    { title: "Your own rhythm", text: "Mark the start, the top and the hit in a video of your swing. Slow motion works too." },
    { title: "A pause that fits", text: "Between 2 and 30 seconds from one swing to the next, so there is time for the next ball." },
    { title: "Never surprised", text: "Two quiet ticks before every swing. You can turn them off." },
    { title: "In your pocket", text: "The sounds go on with the screen off. Stop from the locked screen or with your headphones." },
    { title: "Feel it too", text: "The phone taps with each sound, while the screen is on." },
    { title: "See it change", text: "Every swing you measure is kept with its date, next to the rhythm you practice." },
    { title: "Left-handed too", text: "The golfer on the screen swings the way you do." },
  ],
  screenshots: [
    { src: "screenshots/fairbeat/01.jpg", caption: "Three sounds: start, top, hit" },
    { src: "screenshots/fairbeat/02.jpg", caption: "Find the top in your own video" },
    { src: "screenshots/fairbeat/03.jpg", caption: "Your rhythm, measured" },
    { src: "screenshots/fairbeat/04.jpg", caption: "How your swing changes" },
    { src: "screenshots/fairbeat/05.jpg", caption: "Putting has its own rhythm" },
  ],

  faq: [
    { q: "What is golf tempo?", a: "How long your swing takes, and how that time is shared between the way back and the way down. Many full swings take about three times as long back as down, and many putts and chips about twice as long. {app} lets you practice any of it." },
    { q: "Which golf swing tempo is the right one?", a: "There is no single right one. Good players swing slowly and quickly. What helps is that it is the same every time. Start with what {app} suggests, or measure a swing that felt good and practice to that." },
    { q: "How can I measure the tempo of my own swing?", a: "Take a video of one swing with your phone, in slow motion if it has that. Choose it in {app} and mark three moments: when the club starts, when it turns around, and when it hits the ball. The app then shows how long you took back and down." },
    { q: "Does {app} work at the range without internet?", a: "Yes. Everything is on your phone. There is no account and nothing to load." },
    { q: "Can I use it with headphones and the screen off?", a: "Yes. The sounds go on, and you can stop them from the locked screen or with your headphones. Some wireless headphones play everything a little late, but the time between the three sounds stays exact." },
    { q: "Is there a free golf tempo app without a subscription?", a: "Yes. {app} is free, has no ads and nothing to buy inside the app. No part of it is locked." },
    { q: "Are my videos uploaded?", a: "No. {app} only shows the one video you choose, on your phone. The copy it gets is deleted when you close the page, and the Android app has no internet permission at all." },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  // Matches Fairbeat 1.0.0: src/data/film.ts (the video), src/data/store.ts (what is kept), app.json (permissions). The app makes no network requests.
  privacy: {
    effectiveDate: "2026-12-28",
    lastUpdated: "2026-12-28",

    // The iPhone app is Aivana LLC's.
    publishers: { appStore: "Aivana LLC" },

    summary:
      "{app} works without a connection. Your swings and your videos stay on your phone. We receive nothing, so we can't see, sell or share it.",
    storage: "device",
    phoneBackup: false, // iPhone backups hold the swings, Google's don't: said in "Phone backups" below
    account: { required: false },

    collected: [
      { data: "One video, when you choose one to measure a swing", why: "To show it to you, so that you can mark three moments in it.", where: "Only on your device. The copy the app gets is deleted when you close the page, or when the app opens the next time. The video in your photo app stays" },
      { data: "The swings you keep: the day, the kind of swing, and two times", why: "To show you how your rhythm changes.", where: "Only on your device" },
      { data: "Your settings, and the rhythm you practice with", why: "To remember your choices.", where: "Only on your device" },
    ],
    uses: [
      "To play three sounds at the times you chose.",
      "To show the swings you kept, with their dates.",
    ],
    notCollected: [
      "Your other photos and videos. You choose one video in your phone's own window, and the app only gets that one",
      "Anything from the microphone or the camera. The app never uses them",
      "An account, name, email address or phone number",
      "Your contacts, or where you are",
      "Advertising IDs, analytics, crash reports or usage tracking",
    ],
    permissions: [
      { name: "Playing in the background (Android)", why: "So that the sounds go on when the screen is off. You start and stop them yourself." },
      { name: "Vibration (Android)", why: "For the taps that come with the sounds, and for small touch feedback." },
    ],
    services: [],
    ads: false,
    analytics: false,
    tracking: false,
    minimumAge: 13,

    retention:
      "Your swings stay on your phone until you delete them, or remove the app. Because we never receive a copy, we can't recover anything for you. You can save a copy as a file yourself.",

    security:
      "Your swings are in the app's own private storage, which other apps can't read. A copy you save goes where you choose, and is not locked with a password. There is no video in it.",

    extraSections: [
      {
        title: "When something leaves your phone",
        paragraphs: ["Only when you save a copy of your swings yourself. It goes where you choose."],
      },
      {
        title: "Phone backups",
        paragraphs: ["If you back up your iPhone with iCloud or a computer, that backup holds your swings in {app} too. On Android the app is left out of Google's phone backup, so use “Save a copy” for a second one."],
      },
    ],
  },
};
