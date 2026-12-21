// Facts from the app's own project (Desktop/React-Native-Apps/Driftly-main):
// src/data/privacy.json (the in-app Privacy screen), marketing/play-store-release.md
// (the Play listing, checked against the Android build) and app.json.
// Copy rule from that project: Driftly may say it helps you relax, focus and
// drift off. Never that it treats insomnia, reduces anxiety or is clinically proven.
export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "Driftly",
  slug: "driftly",
  tagline: "A white noise mixer for sleep, focus and quiet time.",
  category: "Sleep",
  accent: "#3F63D9", // the play button in the app's light theme (src/theme/colors.ts)
  theme: { highlight: "#F2B880" }, // the gold moon on the app icon

  // ── How the app is shown ──────────────────────────────────────────────────
  pitch: "Build the sound you drift off to.",
  lede: "For a noisy street, a snoring partner or a long flight. Layer rain over a fan over brown noise, and let the sleep timer fade it out.",
  points: [
    "Layer up to six of 50 sounds, each at its own volume, and save the mix by name.",
    "A sleep timer that fades the sound out across the final minute, even with your screen locked.",
    "No account, no ads and no internet needed. Every sound is built in, so it works in airplane mode.",
  ],
  // The app's light theme (src/theme/colors.ts, lightPalette).
  ui: { screen: "#F4F5FA", surface: "#FFFFFF", text: "#14161F", muted: "#4E5468", primary: "#3F63D9", onPrimary: "#FFFFFF", secondary: "#B0692A", success: "#3F63D9", line: "#DCE0EE" },
  showcase: [
    { type: "notification", title: "Rainy Window", text: "3 sounds playing" },
    { type: "card", tag: "Sleep Timer", title: "Rainy Window", big: "30 min", text: "Driftly fades out across the final minute." },
  ],
  howItWorks: [
    { title: "Pick a sound", text: "Choose from 50 sounds in five groups, or start from a featured mix like Rainy Window." },
    { title: "Layer it", text: "Add up to six sounds and set each one's volume." },
    { title: "Set the timer", text: "From 5 minutes to almost 13 hours. The sound eases down across the final minute." },
    { title: "Drift off", text: "Lock your phone. Driftly keeps playing, with play and pause on the lock screen." },
  ],
  icon: "icons/driftly.png",
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  price: "Free", // no ads, no purchases, no subscription on either store
  // iPhone: live on the App Store, published by Aivana LLC (see privacy.publishers).
  // Google Play: com.venzora.driftly, internal testing as of 2026-12-21.
  stores: { googlePlay: "", appStore: "6818263651" },
  // Once Driftly's closed test is running with the testers group added in Play
  // Console, turn on the tester steps with:
  //   testing: "com.venzora.driftly",
  // Not before: /test/ is the link testers already have, and Play shows
  // "app not available" to anyone opening a test that isn't running yet.
  order: 4,
  featured: true,

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "Driftly is a white noise mixer that helps you relax, focus and drift off by layering up to six of its 50 built-in sounds, like rain, fans, ocean waves and brown noise, each at its own volume, with a sleep timer that fades the sound out.",
    "Start from a featured mix (Rainy Window, Deep Sleep, Focus Cave or Night Train) or build your own and save it by name for tomorrow night. Each recording is crossfaded end to start, so it repeats without a click or a gap, and the noise colors are generated, so they repeat exactly.",
    "The sleep timer runs from 5 minutes to 12 hours 59 minutes. The sound eases down across the final minute instead of stopping dead, and it keeps playing with your screen locked.",
    "There's no account, no ads and no analytics, and Driftly never connects to the internet. Every sound is inside the app, and your mixes, favorites and history stay on your phone. Driftly is a relaxation and focus tool, not a medical device.",
  ],
  features: [
    { title: "Up to six layers", text: "Play six sounds at once, each with its own volume." },
    { title: "50 sounds in five groups", text: "Nature, Noise colors, Urban, Mechanical and Sleep aids." },
    { title: "Featured mixes", text: "Rainy Window, Deep Sleep, Focus Cave and Night Train, ready to play." },
    { title: "Saved mixes", text: "Name a mix and play it again any night from your Library." },
    { title: "Shuffle", text: "Three random sounds when you want something new." },
    { title: "A timer that fades out", text: "Presets from 5 to 90 minutes, or any length up to 12 hours 59 minutes." },
    { title: "Plays with the screen locked", text: "Play and pause from the lock screen and the media notification." },
    { title: "Loops with no gap", text: "Each recording is crossfaded end to start, so you never hear a click." },
    { title: "Dark or light", text: "Dark, light, or follow your phone. Now Playing has a slow breathing orb." },
    { title: "Follows your settings", text: "Uses your phone's text size, and stills its animations when you turn them off." },
    { title: "Favorites and history", text: "Heart a sound to keep it close, and find your last 10 plays in History." },
    { title: "Works offline", text: "Every sound is built in, so it plays in airplane mode." },
  ],
  faq: [
    {
      q: "Is there a white noise app that lets me mix sounds together?",
      a: "Yes. Driftly lets you layer up to six of its 50 sounds, such as rain on a window, a box fan and brown noise, and set each one's volume. You can save a mix by name and play it again any night.",
    },
    {
      q: "Is there a sleep sounds app that works offline with no account?",
      a: "Yes. Driftly has every sound built in and never connects to the internet, so it works in airplane mode. There's no account, no sign-up and no ads.",
    },
    {
      q: "Does Driftly keep playing when my screen is locked?",
      a: "Yes. Driftly keeps playing with your screen locked and shows play and pause on the lock screen. On Android it also shows a media notification while it plays.",
    },
    {
      q: "Can a sleep timer fade the sound out instead of stopping it?",
      a: "Yes. Driftly's sleep timer runs from 5 minutes to 12 hours 59 minutes, and the sound eases down across the final minute instead of stopping dead. You can turn the fade off in the timer.",
    },
    {
      q: "What's the difference between white, pink and brown noise?",
      a: "White noise is equally loud at every pitch and sounds like a hiss. Pink noise is softer in the high notes, a bit like steady rain. Brown noise is deeper again, like a low rumble. Driftly has all three, plus deep brown, grey, green, blue and violet noise, and you can layer them.",
    },
    {
      q: "Does Driftly collect my data?",
      a: "No. Driftly collects no data of any kind. It has no analytics or tracking and never connects to the internet, and your mixes, favorites and history stay on your phone.",
    },
    {
      q: "Is Driftly free on iPhone and Android?",
      a: "Yes. Driftly is free on the App Store for iPhone and iPad now, and it's coming to Google Play. It has no ads, no subscription and no in-app purchases.",
    },
  ],
  screenshots: [
    { src: "screenshots/driftly/01.jpg", caption: "Three sounds, each at its own volume" },
    { src: "screenshots/driftly/02.jpg", caption: "Pick up where you left off" },
    { src: "screenshots/driftly/03.jpg", caption: "A sleep timer that fades out" },
    { src: "screenshots/driftly/04.jpg", caption: "Dark for the middle of the night" },
    { src: "screenshots/driftly/05.jpg", caption: "Your saved mixes in one place" },
    { src: "screenshots/driftly/06.jpg", caption: "No account, no tracking, no internet" },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  // Matches the app's Privacy screen (src/data/privacy.json) and the Play
  // Console Data safety answer: no data collected or shared.
  privacy: {
    effectiveDate: "2026-12-21",
    lastUpdated: "",

    // The iPhone app is on Aivana LLC's App Store account.
    publishers: { appStore: "Aivana LLC" },

    summary:
      "{app} collects no data of any kind. There's no account, no analytics, no tracking and no internet connection: every sound is inside the app, and your mixes, favorites and settings stay on your phone.",

    storage: "device",

    account: { required: false },

    collected: [
      { data: "Saved mixes (each mix's name, sounds and volumes)", why: "To play your mixes again.", where: "Only on your device" },
      { data: "Favorites and your last 10 plays", why: "To show them in your Library.", where: "Only on your device" },
      { data: "What was playing when you closed the app", why: "To have your last mix ready when you come back. You can turn this off in Settings.", where: "Only on your device" },
      { data: "Settings (theme, haptics, reduce motion) and whether you've seen the welcome screens", why: "To remember your choices.", where: "Only on your device" },
    ],

    uses: [
      "To play your sounds and mixes, and to keep your Library and settings on your phone.",
    ],

    notCollected: [
      "An account, name, email address or phone number",
      "Your location, contacts, photos or files",
      "Anything from your microphone. Driftly can't use it.",
      "Advertising IDs, analytics, crash reports or usage tracking",
      "Payment details. There are no purchases or subscriptions.",
    ],

    permissions: [],

    services: [],

    ads: false,
    analytics: false,
    tracking: false,

    minimumAge: 13,

    retention:
      "Your data stays on your device until you delete it. In Settings, **Reset Driftly** erases everything the app has stored. Deleting the app does the same. Because we never receive a copy, we can't recover it for you.",

    extraSections: [
      {
        title: "No internet connection",
        paragraphs: [
          "Every sound and picture is inside {app}, so it makes no network requests and works in airplane mode. On Android, the framework and audio player {app} is built with declare internet and network-state access, but {app} never connects to anything.",
          "A few buttons open other apps: **Full privacy policy** opens this page in your browser, the email link opens your own mail app, **Rate Driftly** opens the store, and **Share Driftly** hands a line of text to your phone's share sheet. What happens next is up to you and that app.",
        ],
      },
      {
        title: "What Android allows without asking",
        paragraphs: [
          "Android gives every app some ordinary permissions without a prompt. {app} uses them only to play sound: to keep playing in the background with its media notification, to vibrate for the small tap on buttons, to adjust audio settings, and to keep your phone awake while sound plays. Camera, microphone, location, contacts and your photos and files are blocked in the app.",
        ],
      },
      {
        title: "Not a medical device",
        paragraphs: [
          "{app} is a relaxation and focus tool. It is not a medical device and makes no health claims.",
        ],
      },
    ],
  },
};
