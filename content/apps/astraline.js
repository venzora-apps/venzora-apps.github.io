// Facts from the app's own project (Desktop/React-Native-Apps/Astraline):
// src/content/legal.json (the in-app Privacy screen), marketing/play-store-release.md
// (the Play listing, checked against the Android build) and app.json.
// Copy rule from that project: horoscopes are for reflection and entertainment.
// Never that they predict anything, and never "birth chart", "tarot" or "rising sign":
// the app has none of them.
export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "Astraline",
  slug: "astraline",
  tagline: "A daily horoscope that starts from the real sky.",
  category: "Astrology",
  accent: "#8D6A1B", // the light theme's gold (src/theme/tokens.ts, neutral ink)
  theme: { highlight: "#E7BE66" }, // the gold on the app icon

  // ── How the app is shown ──────────────────────────────────────────────────
  pitch: "Your day, read from the real sky.",
  lede: "A horoscope for your sign every day, closing on what the moon is actually doing. The moons, retrogrades and planet positions are worked out on your phone.",
  points: [
    "Yesterday, today and tomorrow side by side, plus your week and your month.",
    "Compatibility for any two signs, with the maths behind the score shown.",
    "No account, no ads and no tracking. Your readings work with no connection.",
  ],
  // The app's light theme (src/theme/tokens.ts, neutral ink).
  ui: { screen: "#F5EFE1", surface: "#FFFDF6", text: "#211F19", muted: "#6C6754", primary: "#8D6A1B", onPrimary: "#FFFDF6", secondary: "#5B54C8", success: "#2E9C63", line: "#D9CEB3" },
  showcase: [
    { type: "notification", title: "Astraline", text: "Your Leo reading for today is ready." },
  ],
  howItWorks: [
    { title: "Pick your sign", text: "Choose one of the twelve. There's nothing to sign up for." },
    { title: "Read your day", text: "A reading for today, with yesterday and tomorrow beside it." },
    { title: "Follow the sky", text: "Key Dates lists the month's moons, retrogrades and sign changes." },
    { title: "Set a reminder", text: "One notification a day at the time you choose, if you want it." },
  ],
  icon: "icons/astraline.png",
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  price: "Free", // no ads, no purchases, no subscription
  stores: { googlePlay: "", appStore: "" },
  // Once the closed test is running with the testers group added in Play Console:
  //   testing: "com.venzora.astraline",
  order: 6,
  featured: false,

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "Astraline is a daily horoscope app that gives each zodiac sign a reading for the day, the week and the month, and closes every daily reading on what the moon is actually doing.",
    "The astronomy is worked out on your phone. Key Dates lists full, new and quarter moons, sign changes, retrogrades and major aspects month by month, from three months back to three ahead. The Planets shows where all ten are today.",
    "Match scores any two signs and shows how the number was reached. Learn has five short courses: signs, planets, houses, qualities and elements. Seven short guides take common claims apart, such as what Mercury retrograde is and is not.",
    "There's no account, no ads and no analytics. Every word is original and put together on your phone, so your readings work offline. Astraline is written for reflection and entertainment, not as advice.",
  ],
  features: [
    { title: "Daily, weekly and monthly", text: "Yesterday, today and tomorrow side by side, plus your week and your month." },
    { title: "The real sky", text: "Each daily reading closes on the moon's phase and how it sits with your sign." },
    { title: "Key dates", text: "Moons, retrogrades, sign changes and major aspects, worked out on your phone." },
    { title: "Match", text: "Compatibility for any two signs, with the arithmetic shown." },
    { title: "Five short courses", text: "Signs, planets, houses, qualities and elements, in plain language." },
    { title: "Read To Me", text: "Hear a reading aloud in your phone's own voices, at your speed and pitch." },
    { title: "Saved readings", text: "Keep a reading with the exact words it had." },
    { title: "Reminders", text: "A daily reminder at the time you pick, and alerts for key dates." },
    { title: "Dark or light", text: "A night-sky theme, a paper-chart theme, or follow your phone." },
  ],
  faq: [
    { q: "Is there a horoscope app with no ads and no account?", a: "Yes. Astraline has no ads, no account and no analytics. You pick your sign and start reading." },
    { q: "Does Astraline work offline?", a: "Yes. Astraline writes its readings and works out its key dates on your phone, so they need no connection. Only the public holidays shown in Key Dates are looked up online." },
    { q: "Where do Astraline's horoscopes come from?", a: "Astraline's readings are original writing, put together on your phone from your sign, the date and the real position of the moon. Nothing is copied from another horoscope service." },
    { q: "Can Astraline show zodiac compatibility?", a: "Yes. Astraline scores any two signs and shows the arithmetic: their elements, their modalities and any adjustments. The same pair always gets the same answer." },
    { q: "Does Astraline make birth charts?", a: "No. Astraline doesn't ask for your birth date, time or place, so it doesn't draw birth charts or work out rising signs." },
    { q: "Does Astraline collect my data?", a: "No. Your sign, saved readings and settings stay on your phone. The only request Astraline makes is a public-holiday lookup with your country code and a year, sent when you open Key Dates." },
  ],
  screenshots: [
    { src: "screenshots/astraline/01.jpg", caption: "Today's reading for Leo" },
    { src: "screenshots/astraline/02.jpg", caption: "The month's moons and retrogrades" },
    { src: "screenshots/astraline/03.jpg", caption: "A match, with the maths shown" },
    { src: "screenshots/astraline/04.jpg", caption: "Where the planets are today" },
    { src: "screenshots/astraline/05.jpg", caption: "Five short courses in astrology" },
    { src: "screenshots/astraline/06.jpg", caption: "The paper-chart light theme" },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  // Matches the app's Privacy screen (src/content/legal.json) and src/services/holidays.ts,
  // the only network request in the app.
  privacy: {
    effectiveDate: "2026-12-25",
    lastUpdated: "",

    // The iPhone app is Aivana LLC's.
    publishers: { appStore: "Aivana LLC" },

    summary:
      "{app} collects no personal data. There's no account, no ads, no analytics and no tracking. Your sign, saved readings and settings stay on your phone. The only request the app makes is a public-holiday lookup with a country code and a year.",

    storage: "device",

    account: { required: false },

    collected: [
      { data: "The star sign you choose, and your theme", why: "To show the right reading in the look you picked. The app never asks for your birth date.", where: "Only on your device" },
      { data: "Saved readings and your compatibility history", why: "To show them again when you come back.", where: "Only on your device" },
      { data: "Reminder and Read To Me settings", why: "To remind you at the time you chose, and to read aloud the way you like.", where: "Only on your device" },
      { data: "Key dates and public holidays the app has already worked out or looked up", why: "So Key Dates opens quickly. Entries older than 30 days are deleted automatically.", where: "Only on your device" },
      { data: "Your country, as a two-letter code from your phone's region setting", why: "To add public holidays to Key Dates.", where: "Sent with a year to date.nager.at when you open Key Dates" },
    ],

    uses: [
      "To write and show your readings, key dates and matches on your phone.",
      "To add public holidays for your region to Key Dates.",
      "To plan the reminders you turn on. Your phone posts them; there is no push server.",
    ],

    notCollected: [
      "An account, name, email address or phone number",
      "Your birth date, birth time or birth place",
      "Your location, contacts, photos or files",
      "Advertising IDs, analytics, crash reports or usage tracking",
      "Payment details. There are no purchases or subscriptions.",
    ],

    permissions: [
      { name: "Notifications", why: "Only if you turn on reminders or key date alerts. They are planned and posted by your phone." },
      { name: "Vibration (Android)", why: "For small touch feedback." },
    ],

    services: [
      {
        name: "Nager.Date",
        policy: "https://date.nager.at/",
        why: "Provides public holidays by country. When you open Key Dates it receives a two-letter country code and a year, plus standard technical details such as your IP address, as with any website.",
      },
      { id: "google-play-review" },
      { id: "apple-review" },
    ],

    ads: false,
    analytics: false,
    tracking: false,

    minimumAge: 13,

    retention:
      "Your data stays on your device until you delete it. In Settings, **Clear cached data** removes the saved key dates and holidays, and **Reset Astraline** erases everything the app has stored. Deleting the app does the same. Because we never receive a copy, we can't recover it for you. On Android, your phone's own backup may include app data if you have device backup turned on; that backup belongs to you and we cannot see it.",

    extraSections: [
      {
        title: "Reading aloud",
        paragraphs: [
          "**Read To Me** uses the text-to-speech voices already on your phone. {app} lists only voices that work without a connection, and the reading is spoken by your phone.",
        ],
      },
      {
        title: "Feedback and sharing",
        paragraphs: [
          "If you send feedback, your own mail app sends it, so we receive your email address and what you wrote. We use them only to read your message and reply. A reading you share goes to whichever app you choose in your phone's share sheet.",
        ],
      },
      {
        title: "Not advice",
        paragraphs: [
          "{app} is written for reflection and entertainment. It is not medical, psychological, legal or financial advice.",
        ],
      },
    ],
  },
};
