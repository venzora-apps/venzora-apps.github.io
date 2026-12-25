// Bible Tracker's page and privacy policy for the Venzora site (venzora-apps.github.io).
// Published as content/apps/bible-tracker.js in the site's own repo (venzora-apps/venzora-apps.github.io). Keep both alike.
// Facts from src/content/legal.ts (the in-app policy) and marketing/play-store-release.md (the Play listing).
// If either changes, this changes with it.
export default {
  name: "Bible Tracker",
  slug: "bible-tracker",
  tagline: "A verse, a reflection and a prayer each morning.",
  category: "Faith",
  accent: "#2B4A9B",
  theme: { highlight: "#C9A24B" },

  pitch: "One short reading, every morning.",
  lede: "A verse, a reflection and a prayer in about four minutes, with a painting chosen for the words. The whole Bible is on your phone.",
  points: [
    "One verse a day, with a short reflection and a prayer written for this app.",
    "The whole Bible built in, so reading, searching and marking verses work without internet.",
    "No account, no ads and no tracking. What you read, mark and ask stays on your phone.",
  ],
  // The app's Day palette (src/theme/tokens.ts).
  ui: { screen: "#F6F4EF", surface: "#FFFEFB", text: "#231D18", muted: "#6A6159", primary: "#2B4A9B", onPrimary: "#FFFEFB", secondary: "#B4233C", success: "#3A6E54", line: "#DCD6CB" },
  // The app's own reminder (REMINDER_TEXT in src/lib/notifications.ts).
  showcase: [
    { type: "notification", title: "Today’s page is ready", text: "A verse, a reflection and a prayer. About four minutes." },
  ],
  howItWorks: [
    { title: "Say what would help", text: "Pick peace, hope, strength or guidance, and your daily reading follows it." },
    { title: "Read your page", text: "A verse, a reflection and a prayer, with a painting chosen for the words." },
    { title: "Keep the ribbon going", text: "Finish the day and it joins your streak and your calendar." },
    { title: "Set a reminder", text: "One notification a day at the time you choose, if you want it." },
  ],
  icon: "icons/bible-tracker.png",
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  price: "Free",
  // iPhone: live on the App Store, published by Aivana LLC (see privacy.publishers).
  stores: { googlePlay: "", appStore: "6808813663" },
  // Once the closed test is running with the testers group added in Play Console:
  //   testing: "com.venzora.bibletracker",
  order: 7,
  featured: false,

  description: [
    "Bible Tracker is a Bible reading app that helps you read a little every day by giving you one short page each morning: a verse, a reflection and a prayer. It takes about four minutes, and a ribbon keeps count of the days you read.",
    "Each day comes with a Renaissance painting chosen for what the verse says, with a note on what it shows and where it hangs.",
    "The King James Version and the World English Bible are built in, and six more English translations can be downloaded. On Android, Bible Tracker also comes in Spanish, German, French, Italian and Russian, each with its own Bible. The iPhone version is in English for now.",
    "There is no account, no ads and no analytics. The app goes online only to download a translation or a reading voice you asked for.",
  ],
  features: [
    { title: "A daily reading", text: "A verse, a reflection and a prayer, chosen from what you say would help most." },
    { title: "The whole Bible, offline", text: "Read, search and highlight without a connection." },
    { title: "Read aloud", text: "Use your phone's own voice, or download an optional natural English one." },
    { title: "Plans and stories", text: "18 plans for study, reading and listening, and eight Bible stories retold." },
    { title: "Streak and calendar", text: "See the days you read, and the seasons and feasts of the church year." },
    { title: "Ask", text: "Type what is on your mind. Answers come from a library inside the app." },
  ],
  faq: [
    { q: "Does Bible Tracker work offline?", a: "Yes. The King James Version and the World English Bible are built into Bible Tracker. Six more English translations can be downloaded and then work offline too." },
    { q: "Which languages does Bible Tracker support?", a: "On Android: English, Spanish, German, French, Italian and Russian, each with its own Bible built in. The iPhone version is in English for now." },
    { q: "Is Bible Tracker free?", a: "Yes. Bible Tracker has no ads, no subscription and no in-app purchases." },
    { q: "Does Bible Tracker need an account?", a: "No. There is nothing to sign up for, and what you read and mark stays on your phone." },
    { q: "Does Bible Tracker collect my data?", a: "No. It has no analytics, no ads and no tracking. Questions you type into Ask are answered on your phone and never sent anywhere." },
  ],
  screenshots: [
    { src: "screenshots/bible-tracker/01.jpg", caption: "Today's verse and its painting" },
    { src: "screenshots/bible-tracker/02.jpg", caption: "A chapter in the Bible" },
    { src: "screenshots/bible-tracker/03.jpg", caption: "What a painting shows, and its story" },
    { src: "screenshots/bible-tracker/04.jpg", caption: "Your streak and the month" },
    { src: "screenshots/bible-tracker/05.jpg", caption: "Plans and stories" },
    { src: "screenshots/bible-tracker/06.jpg", caption: "Lamplight, for reading at night" },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  // Matches the Play Data safety answer: no data collected or shared.
  privacy: {
    effectiveDate: "2026-12-25",
    lastUpdated: "",

    // The iPhone app is on Aivana LLC's App Store account.
    publishers: { appStore: "Aivana LLC" },

    summary:
      "{app} has no account, no ads, no analytics and no tracking. What you read, mark and ask stays on your phone. The app only goes online to download a Bible translation or a reading voice you asked for.",

    storage: "device",
    account: { required: false },

    collected: [
      { data: "Your answers when you set the app up, and any profile details you add, such as a name or church tradition", why: "To choose your daily reading and the feasts in your calendar.", where: "Only on your device" },
      { data: "The days and steps you finished, your streak, achievements and plan progress, and how you answered the daily question", why: "To show your progress and choose the next reading.", where: "Only on your device" },
      { data: "Verses and prayers you keep, highlights, and your reading history", why: "So you can find them again.", where: "Only on your device" },
      { data: "Questions you type into Ask, and the answers", why: "To show your past questions. They are answered from a library inside the app.", where: "Only on your device" },
      { data: "Settings, such as language, theme, text size and reminder time", why: "To remember your choices.", where: "Only on your device" },
      { data: "Translations and the reading voice you download, and the audio it made most recently", why: "So you can read and listen again without internet.", where: "Only on your device" },
    ],

    uses: [
      "To choose your daily reading and keep your place, streak and saved verses.",
      "To schedule the reminder you set, on your phone.",
      "To download a translation or a reading voice when you ask for it.",
    ],

    notCollected: [
      "An account, email address or phone number",
      "Your location, contacts, camera, microphone or photos",
      "Advertising IDs, analytics or crash reports",
      "Payment details. There are no purchases or subscriptions.",
    ],

    permissions: [
      { name: "Notifications", why: "To show the reading reminder you set, and to tell you when a voice you asked for has downloaded. Reminders are scheduled by your phone, not sent from a server." },
    ],

    services: [
      { name: "Bolls Life (bolls.life)", policy: "https://bolls.life/", why: "To download a Bible translation that is not built in. The request names the translation, the book and the chapter, and the server sees your internet address." },
      { name: "jsDelivr", policy: "https://www.jsdelivr.com/terms/privacy-policy-jsdelivr-net", why: "To download a whole translation that has no chapter-by-chapter source. The request names the translation, and the server sees your internet address." },
      { name: "GitHub", policy: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement", why: "To download the optional natural reading voice. The request names the file, and the server sees your internet address." },
    ],

    ads: false,
    analytics: false,
    tracking: false,
    minimumAge: 13,

    retention:
      "What you save stays on your phone until you remove it. We hold no copy. **Reset app**, in Settings, erases everything the app has saved, and deleting the app does the same. **Export my data**, in Settings, writes it to a file you can keep.",

    security:
      "Downloads use HTTPS. We run no server and hold no data about you, so there is nothing of yours for us to protect or lose.",

    extraSections: [
      {
        title: "When the app goes online",
        paragraphs: [
          "Reading, the daily verse, plans, stories and Ask all work without internet. {app} makes a network request only in these cases, and none of them carries your name or anything you have saved:",
        ],
        list: [
          "**Other translations.** When you choose a translation that is not built in, its books are downloaded and kept on your phone.",
          "**The natural reading voice.** When you tap Download, its files (about 120 MB) are downloaded and kept on your phone. The first time it reads a translation, it also downloads that translation's pronunciation file (about 5 MB). The voice then runs on your phone, and nothing you read is sent anywhere.",
          "**Links.** Links in the app open in your browser only when you tap them.",
        ],
      },
      {
        title: "Internet address",
        paragraphs: [
          "Like any website, the services above can see your phone's internet address when they answer a request. Each has its own privacy terms, and we do not control them.",
        ],
      },
      {
        title: "A study aid, not counsel",
        paragraphs: [
          "{app} is a study aid. It is not counseling or medical advice. If you are in crisis, contact your local emergency service or a helpline.",
        ],
      },
    ],
  },
};
