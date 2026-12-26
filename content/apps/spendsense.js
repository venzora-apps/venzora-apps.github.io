// Facts from the app's own project (Desktop/React-Native-Apps/SpendSense-Redesign):
// marketing/play-store-release.md (the Play listing, checked against the Android build), app.json and src/.
export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "SpendSense",
  slug: "spendsense",
  tagline: "See any price as hours of your own work.",
  lede: "Type a price and see how long you'd work to pay for it. Then keep the money for something you want more.",
  category: "Finance",
  accent: "#0F7265", // the app's teal for money kept (src/theme/mint.ts)
  theme: { highlight: "#7ACFC1" }, // the mint on the app icon

  // ── How the app is shown ──────────────────────────────────────────────────
  // The big heading of the app's section: what it does for people.
  pitch: "Is it worth 5 hours of your work?",
  // Three short reasons to get it.
  points: [
    "Turns any price into the hours you'd work to pay for it.",
    "Every price you keep fills up your savings goal.",
    "Completely free. No account, no ads, no tracking.",
  ],
  // Colours of the app's own screens (light theme, src/theme/mint.ts).
  ui: { screen: "#F4FBF8", surface: "#FFFFFF", text: "#101615", muted: "#4B5B57", primary: "#067A66", onPrimary: "#FFFFFF", secondary: "#0F7265", success: "#289787", line: "#E2ECE8" },
  // Cards that float around the phone, drawn in the app's colours.
  showcase: [
    { type: "progress", title: "Lisbon in May", value: 55, text: "$1,329 of $2,400 kept", current: 1329, goal: 2400 },
    { type: "notification", title: "Still want the office chair?", text: "$389, about 2 workdays of your work. Tap to decide." },
  ],
  howItWorks: [
    { title: "Enter your pay once", text: "What you take home, by year, month, week or hour. It stays on your phone." },
    { title: "Type a price", text: "It shows as hours and minutes of your work." },
    { title: "Decide", text: "Keep the money, wait a day or more, or buy it." },
    { title: "Watch your goal fill up", text: "Every price you keep counts toward it." },
  ],
  icon: "icons/spendsense.png",
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  stores: { googlePlay: "", appStore: "" },
  // Once the closed test is running with the testers group added in Play Console:
  //   testing: "com.venzora.spendsense",
  order: 5,
  featured: false, // listed on "All apps"; true = also on the home page

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "SpendSense turns prices into time. Type in what something costs and it shows how many hours of your own work it takes to pay for it.",
    "Then you decide: keep the money, wait, or buy it. What you keep counts toward a savings goal you choose, and you see how many days sooner you could get there. Not sure? Wait, and SpendSense can ask you again when the wait is over.",
    "SpendSense is completely free, with nothing to buy inside the app. Everything stays on your phone. There's no account, no bank login, no ads and no tracking. SpendSense doesn't hold or move your money, and it isn't financial advice.",
  ],
  features: [
    { title: "Price to hours", text: "Any price as hours, minutes and workdays of your own work." },
    { title: "Savings goals", text: "Name a goal and an amount, and switch between several." },
    { title: "Wait first", text: "Give it 24 hours, or longer for big things, with a reminder if you want one." },
    { title: "A last chance", text: "About to buy it anyway? Change your mind with one tap." },
    { title: "History", text: "What you kept and what you bought, month by month." },
    { title: "Home-screen widget", text: "Keep your goal in sight without opening the app." },
    { title: "Your data is yours", text: "Save a backup file, export a spreadsheet, or erase everything." },
    { title: "Dark or light", text: "Follows your phone." },
  ],
  screenshots: [
    { src: "screenshots/spendsense/01.jpg", caption: "A price as hours of work" },
    { src: "screenshots/spendsense/02.jpg", caption: "The goal filling up" },
    { src: "screenshots/spendsense/03.jpg", caption: "Kept and bought, month by month" },
    { src: "screenshots/spendsense/04.jpg", caption: "More than one goal" },
    { src: "screenshots/spendsense/05.jpg", caption: "Dark mode" },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  // Matches SpendSense 2.0.0: src/store/store.ts (what is saved), src/lib/backup.ts, src/lib/reminders.ts.
  // The app makes no network requests of its own.
  privacy: {
    effectiveDate: "2026-12-26",
    lastUpdated: "2026-12-26",

    // The iPhone app is Aivanaa LLC's.
    publishers: { appStore: "Aivanaa LLC" },

    summary:
      "SpendSense works offline. Everything you enter, including your pay, goals and prices, is saved only on your device. We never receive it, so we can't see it, sell it or share it.",

    storage: "device",

    account: { required: false },

    collected: [
      { data: "Your pay (by year, month, week or hour) and your working hours", why: "To turn prices into hours of work.", where: "Only on your device" },
      { data: "Prices you check: the amount, your decision and the date, and a name and category if you add them", why: "To show your history and what you've kept.", where: "Only on your device" },
      { data: "Savings goals: a name and an amount", why: "To show how far along you are.", where: "Only on your device" },
      { data: "The kind of thing that tempts you most, if you choose one when you start", why: "To put it first when you check a price.", where: "Only on your device" },
      { data: "Currency, waiting and reminder settings", why: "To show amounts in your currency and remember your choices.", where: "Only on your device" },
    ],

    uses: [
      "To turn prices into hours of work.",
      "To show your savings goals and your history.",
      "To remind you about a price you chose to wait on, if you turn reminders on. Your phone posts the reminder; there is no push server.",
      "To show your goal in the home-screen widget, if you add it.",
    ],

    notCollected: [
      "An account, name, email address or phone number",
      "Bank account, card or payment details. SpendSense never connects to your bank.",
      "Your location, contacts, photos or microphone",
      "Advertising IDs, analytics, crash reports or usage tracking",
    ],

    permissions: [
      { name: "Notifications", why: "Only if you want a reminder when a wait is over. Reminders are planned and posted by your phone." },
      { name: "Vibration (Android)", why: "For small touch feedback." },
    ],

    services: [
      { id: "google-play-review" },
      { id: "apple-review" },
    ],

    ads: false,
    analytics: false,
    tracking: false,

    minimumAge: 13,

    retention:
      "Your data stays on your device until you delete it. In Settings, **Erase everything** deletes your pay, goals and prices. Deleting the app does the same. Because we never receive a copy, we can't recover it for you.",

    extraSections: [
      {
        title: "Backups and exports",
        paragraphs: [
          "You can save a backup file or a spreadsheet (CSV) of your data from Settings. The file goes where you choose in your phone's share sheet, and from then on it's in your hands.",
          "On iPhone you can also turn on iCloud backup. The copy is kept in your own iCloud account, where we can't see it, and you can delete it from Settings.",
        ],
      },
      {
        title: "Not advice",
        paragraphs: [
          "{app} shows what a price costs you in hours of work. It doesn't hold or move money, and it is not financial advice.",
        ],
      },
    ],
  },
};
