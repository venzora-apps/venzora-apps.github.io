// Facts from the app's own project (Desktop/Work/React-Native-Apps/Video-Delay-Camera): docs/PLAN.md, marketing/play-store-release.md
// and src/app/privacy.tsx, which says the same as the policy below. Change both, and the date in both.
export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "Replaymate",
  slug: "replaymate",
  tagline: "Do your try, look up, and see it. Your phone shows what you did a few seconds ago.",
  category: "Sports",
  accent: "#17803D",
  theme: { highlight: "#E9C46A" },

  // ── How the app is shown ──────────────────────────────────────────────────
  pitch: "Do it. Look up. See it.",
  lede: "For people who train alone, and for coaches.",
  points: [
    "Your phone shows the picture some seconds late, so you see what you just did.",
    "Or it finds your tries by itself and plays each one at half speed until you start the next.",
    "Works offline. No account, no ads, nothing locked.",
  ],
  ui: { screen: "#0B0B0C", surface: "#1C1C1E", text: "#FFFFFF", muted: "#B4B4B8", primary: "#1C8D46", onPrimary: "#FFFFFF", secondary: "#E9C46A", success: "#35D072", line: "#2C2C2E" },
  showcase: [],
  howItWorks: [
    { title: "Stand the phone up", text: "Three big steps away, so that it sees all of you." },
    { title: "Choose how late", text: "From 1 to 60 seconds. Or let it find your tries." },
    { title: "Do your try", text: "Then look up. There you are." },
    { title: "Keep the good ones", text: "One tap puts a try in Photos. The others go away by themselves." },
  ],
  icon: "icons/replaymate.png",
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  stores: { googlePlay: "", appStore: "" },
  price: "Free",
  order: 15,
  featured: false,

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "Replaymate is a video delay camera that helps people who train alone, and coaches, see their own movement by showing what the camera saw a few seconds ago.",
    "Lean your phone on something and train in front of it. The picture comes a few seconds late, so you do your jump, lift or swing, look up and see it. Or choose “Only my tries”: the app finds each try, plays it at half speed again and again, and is ready when you are.",
    "Everything stays on your phone, and nothing is saved until you ask. There is no account, and the app is free.",
  ],
  features: [
    { title: "1 to 60 seconds late", text: "Turn the dial until the delay fits your sport. The number is large enough to read from far away." },
    { title: "Only your tries", text: "The app sees when you move and when you stop. It leaves out the walking and plays the try." },
    { title: "Slow motion", text: "Half, a quarter or an eighth of the speed. Or go picture by picture." },
    { title: "Every try in a row", text: "Up to 30 tries wait below the picture. Tap one to see it again." },
    { title: "Cut and keep", text: "Take away the start and the end, then keep the try in Photos or send it." },
    { title: "Hands off", text: "The buttons go away after six seconds, so nobody changes anything by accident." },
    { title: "Your music goes on", text: "The app never uses the microphone, and music from your phone keeps playing." },
    { title: "Any way up", text: "Upright, on its side or upside down, on phones and tablets." },
  ],
  screenshots: [
    { src: "screenshots/replaymate/01.jpg", caption: "Some seconds later, there you are" },
    { src: "screenshots/replaymate/02.jpg", caption: "Each try plays at half speed" },
    { src: "screenshots/replaymate/03.jpg", caption: "Look closely, picture by picture" },
    { src: "screenshots/replaymate/04.jpg", caption: "Choose how late with the dial" },
    { src: "screenshots/replaymate/05.jpg", caption: "Settings" },
  ],

  faq: [
    { q: "Is there a free video delay app without ads?", a: "Yes. {app} is free, has no ads and nothing to buy inside the app. No part of it is locked." },
    { q: "What is a video delay camera?", a: "It shows the live picture some seconds late. You do a jump or a swing, look at the screen, and see yourself do it, without pressing anything." },
    { q: "Does {app} save everything it films?", a: "No. A little more than the last minute, and your last tries, are in the phone's memory and gone when you close the app. Only a try you choose to keep goes to Photos." },
    { q: "Does {app} record sound?", a: "No. It has no access to the microphone, so your music goes on and nobody's voice is recorded." },
    { q: "How does {app} know when I do a try?", a: "It compares how much of the picture changes from one moment to the next. Stand still, do your try, and stand still again. It doesn't look for faces." },
    { q: "Which sports does {app} work for?", a: "Everything where you stay in front of the camera: gymnastics, dance, weights, golf, tennis serves, throws and jumps. With a delay, a coach can use it with a whole group." },
    { q: "Does {app} work offline?", a: "Yes. The Android app has no internet permission at all, and the iPhone app needs no connection." },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  // Matches Replaymate 1.0.0: modules/replay-camera (what is kept and where), src/data/, app.json (permissions). The app makes no network requests.
  privacy: {
    effectiveDate: "2026-12-28",
    lastUpdated: "2026-12-28",

    // The iPhone app is Aivana LLC's.
    publishers: { appStore: "Aivana LLC" },

    summary:
      "{app} works without a connection. What the camera sees stays on your phone. We never receive it, so we can't see, sell or share it.",
    storage: "device",
    phoneBackup: false, // iPhone backups hold the settings, Google's don't: said in "Phone backups" below
    account: { required: false },

    collected: [
      { data: "What the camera sees, while the app is open in front of you", why: "To show it to you some seconds later, and to find your tries.", where: "Only in your phone's memory. It is gone when you close the app" },
      { data: "The tries you choose to keep", why: "Because you asked for it.", where: "In Photos, or your phone's gallery" },
      { data: "Your settings, like how late the picture is", why: "To remember your choices.", where: "Only on your device" },
    ],
    uses: [
      "To show you the picture some seconds late.",
      "To find your tries. The app compares how much of the picture changes. It doesn't look for faces and doesn't know who you are.",
      "To make a film of one try, when you keep or share it.",
    ],
    notCollected: [
      "Sound. The app has no access to the microphone",
      "An account, name, email address or phone number",
      "Your other photos and films, your contacts, or where you are",
      "Advertising IDs, analytics, crash reports or usage tracking",
    ],
    permissions: [
      { name: "Camera", why: "To show you what you did a few seconds ago. It works only while the app is open in front of you." },
      { name: "Photos, add only (iPhone)", why: "To put a try you want to keep into Photos. The app can't look at your pictures." },
      { name: "Vibration (Android)", why: "For small touch feedback." },
    ],
    services: [],
    ads: false,
    analytics: false,
    tracking: false,
    minimumAge: 13,

    retention:
      "A little more than the last minute, and your last tries, are in your phone's memory. Older ones disappear by themselves, and all of them when you close the app. What you kept in Photos stays there until you delete it. Because we never receive a copy, we can't recover anything for you.",

    security:
      "What the camera sees is not written to your phone's storage until you share or keep a try. Then the app makes a film of it in its own private storage, which other apps can't read, and removes that film the next time it starts.",

    extraSections: [
      {
        title: "When something leaves your phone",
        paragraphs: ["Only when you share a try yourself. It goes where you choose. A try in Photos is like any other film of yours: if your phone copies its pictures to a service like iCloud or Google Photos, it goes there too."],
      },
      {
        title: "Phone backups",
        paragraphs: ["If you back up your iPhone with iCloud or a computer, that backup holds the settings of {app} too. On Android the app is left out of Google's phone backup. Your tries are in neither, unless you kept them in Photos."],
      },
      {
        title: "Other people in the picture",
        paragraphs: ["Ask people before you film them, and their parents if they are children. What you keep or share is up to you. A parent or a coach can use {app} with children."],
      },
    ],
  },
};
