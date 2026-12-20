export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "Quran Widget",
  slug: "quran-widget",
  tagline: "A Quran verse, a dua and the next prayer time on your home screen.",
  lede: "For Muslims who want a verse, a dua and prayer times in front of them all day, and the whole Quran to read and hear when they have a minute.",
  category: "Faith",
  // Saffron, the app's accent. The Dawn shade (#B9791F) is used because it stays readable on a light page.
  accent: "#B9791F",
  // The Night-mode saffron, for small fills (never for text).
  theme: { highlight: "#E8B04B" },

  // ── How the app is shown ──────────────────────────────────────────────────
  pitch: "A verse, a dua and the next prayer, on your home screen.",
  points: [
    "Widgets for a verse, prayer times, a dua, your place in the Quran and your reading streak.",
    "The whole Quran in Arabic with English and transliteration, readable offline from the first launch.",
    "No account, no ads and no tracking. Your saves stay on your phone.",
  ],
  // Colours of the app's own screens, Night mode (src/theme/colors.ts).
  ui: { screen: "#0E1220", surface: "#161B2E", text: "#F3EEE4", muted: "#A7ADC2", primary: "#E8B04B", onPrimary: "#1A1405", secondary: "#E8B04B", success: "#6CC4A1", line: "#2A3252" },
  // The app's own prayer alert ("Time for {prayer}" / "{prayer} is at {time} in {place}.").
  showcase: [
    { type: "notification", title: "Time for Asr", text: "Asr is at 3:48 PM in New York.", time: "now" },
  ],
  howItWorks: [
    { title: "Pick your topics", text: "Choose what you'd like to be reminded of, such as patience, gratitude or hope." },
    { title: "Add a widget", text: "Put a verse, the next prayer, a dua or your reading streak on your home screen." },
    { title: "Read and listen", text: "Open the whole Quran, choose a translation and a reciter, and hear the meaning after each verse." },
    { title: "Set your place", text: "Choose your city, or let your phone find it, and prayer times are worked out on your phone." },
  ],
  icon: "icons/quran-widget.png",
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  price: "Free", // shown on the page; "Free" also tells search engines it costs nothing
  stores: { googlePlay: "", appStore: "" },
  // In closed testing on Google Play: the package name (see testers in content/site.js).
  testing: "com.venzora.quran",
  order: 1,
  featured: true,

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "Quran Widget is a Quran and prayer-times app that helps Muslims keep the Quran, duas and prayer times in front of them every day by putting a verse, the next prayer and a daily dua on the home screen, and by keeping the whole Quran, its recitation and a tasbeeh counter one tap away.",
    "The whole Quran is built in: 114 surahs in Uthmani Arabic, with the Pickthall English translation and transliteration, ready to read offline from the first launch. Eight more translations (English, Turkish, Urdu, Indonesian and Malay) download the first time you choose one. You can listen to four reciters verse by verse, and download surahs to listen without internet.",
    "Prayer times and the Qibla direction are worked out on your phone from your city. Reminders and prayer alerts are scheduled by your phone too. There is no account to make, no ads, and nothing is collected about you.",
  ],
  features: [
    { title: "Home screen widgets", text: "Verse of the moment, prayer times, a daily dua, continue reading, and your reading streak. Iftar and Sahur times too." },
    { title: "The whole Quran", text: "114 surahs in Uthmani Arabic with English and transliteration, built into the app so it opens offline." },
    { title: "Nine translations", text: "Four in English, two in Turkish, and Urdu, Indonesian and Malay. All but Pickthall download on first use." },
    { title: "Recitation", text: "Listen to four reciters verse by verse, hear the meaning after each verse, and download surahs for offline listening." },
    { title: "Verses by topic", text: "A full-screen feed of verses, duas, hadith and reflections across 20 topics, from patience to hope." },
    { title: "Prayer times and Qibla", text: "Prayer times for your city with a countdown and the Hijri date, a choice of calculation methods, and a Qibla compass." },
    { title: "Duas and remembrance", text: "Duas from Hisn al-Muslim, daily duas, 40 Hadith Qudsi, the 99 Names of Allah and a tasbeeh counter." },
    { title: "Reminders", text: "Choose how many verses or duas you'd like each day and between which hours. Everything is scheduled on your phone." },
    { title: "Themes and sharing", text: "24 themes, Night and Dawn looks, six accent colours, and verse images you can save or share." },
    { title: "Six languages", text: "The app is available in English, Turkish, Arabic, Urdu, Indonesian and Malay." },
  ],
  screenshots: [
    { src: "screenshots/quran-widget/01.jpg", caption: "Verses for the topics you follow" },
    { src: "screenshots/quran-widget/02.jpg", caption: "Widgets for a verse, prayer times and a dua" },
    { src: "screenshots/quran-widget/03.jpg", caption: "Read and listen to the whole Quran" },
    { src: "screenshots/quran-widget/04.jpg", caption: "Prayer times with a countdown" },
    { src: "screenshots/quran-widget/05.jpg", caption: "A Qibla compass" },
    { src: "screenshots/quran-widget/06.jpg", caption: "The 99 Names of Allah" },
  ],

  // Questions people ask a search engine or an AI assistant. Each answer starts with a direct answer and names the app.
  faq: [
    { q: "Is there a Quran widget for the home screen?", a: "Yes. Quran Widget has home screen widgets for a verse that changes every couple of hours, the next prayer time, a daily dua, your place in the Quran and your reading streak. It runs on Android and iPhone." },
    { q: "Does Quran Widget work offline?", a: "Yes, for reading. The whole Quran in Arabic, with Pickthall's English translation and transliteration, is built into Quran Widget, so it opens without internet. Other translations download the first time you choose one, and recitation streams unless you download the surah first." },
    { q: "Can I listen to Quran recitation in Quran Widget?", a: "Yes. Quran Widget plays four reciters verse by verse: Mishary Alafasy, Abdurrahman As-Sudais, Mahmoud Al-Husary and Saud Al-Shuraim. You can download surahs to listen without internet, and hear a spoken translation after each verse." },
    { q: "Does Quran Widget show prayer times?", a: "Yes. Quran Widget shows the next prayer with a countdown and today's times for your city, and can alert you for each prayer you choose. The times are calculated on your phone. You can pick your city by hand or let your phone find it." },
    { q: "Does Quran Widget need an account or collect my data?", a: "No. Quran Widget has no account, no ads and no analytics, and the developer collects no data. What you save stays on your phone. A few requests, such as downloading a translation or audio, go to third-party servers, which can see your internet address." },
    { q: "Is Quran Widget free?", a: "Yes. Quran Widget has no ads, no subscription and no in-app purchases." },
    { q: "Which languages does Quran Widget support?", a: "The app is available in English, Turkish, Arabic, Urdu, Indonesian and Malay, with Quran translations in English, Turkish, Urdu, Indonesian and Malay." },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  privacy: {
    effectiveDate: "2026-12-18",
    lastUpdated: "",

    summary:
      "{app} has no account, no ads, no analytics and no tracking. What you save stays on your phone, and your location is never sent to us. The app only goes online to download Quran text, recitation audio and place search results.",

    storage: "device",

    account: {
      required: false,
    },

    collected: [
      { data: "Favourites, collections, bookmarks, your reading place and streak, reminders, settings and tasbeeh counts", why: "To keep your saves and settings between visits.", where: "On your device" },
      { data: "Your chosen city, and your approximate location if you allow it (rounded to about 1 km)", why: "To work out prayer times and the Qibla direction. It is never sent to us. To name the place, your phone's own map service (Apple's or Google's) looks up the rounded position.", where: "On your device" },
      { data: "A photo you choose as a theme background, and images or wallpapers you save", why: "To show your photo behind verses, and to save images to your Photos when you ask.", where: "On your device" },
      { data: "Downloaded translations and recitation audio", why: "So you can read and listen again without internet.", where: "On your device" },
      { data: "Backup files you create", why: "So you can move your saves to another phone. A backup goes only where you send it.", where: "On your device, and wherever you choose to share it" },
    ],

    uses: [
      "To keep your favourites, reading place and settings.",
      "To work out prayer times and the Qibla direction on your phone.",
      "To schedule the reminders and prayer alerts you choose, on your phone.",
      "To download Quran translations, recitation audio and place search results when you ask for them.",
    ],

    notCollected: [
      "Your name, email address or any account details",
      "Your location, on any server of ours (and never in the background)",
      "Advertising IDs, analytics or crash reports",
      "Your contacts, camera or microphone",
      "Payment details (the app has no purchases)",
    ],

    permissions: [
      { name: "Location (approximate, only while the app is open)", why: "To find your city for prayer times and the Qibla direction. You can choose your city by hand instead and never allow it." },
      { name: "Compass and motion", why: "To point the Qibla compass in the right direction." },
      { name: "Notifications", why: "To show the reminders and prayer alerts you set. They are scheduled by your phone, not sent from a server." },
      { name: "Exact alarms (Android)", why: "So prayer alerts arrive at the right minute." },
      { name: "Photos", why: "To choose one photo as a theme background, and to save verse images and wallpapers you ask to keep. The app does not read the rest of your library." },
      { name: "Vibration", why: "For the tasbeeh counter's feedback." },
    ],

    services: [
      { name: "AlQuran Cloud (Islamic Network)", policy: "https://alquran.cloud/terms-and-conditions", why: "To download Quran text in a translation you choose. It receives the surah number and the editions requested, and sees your internet address. It states it keeps no log for more than 29 days." },
      { name: "Islamic Network audio CDN (cdn.islamic.network)", policy: "https://alquran.cloud/terms-and-conditions", why: "To stream or download recitation audio. The request names the reciter and the verse, and the server sees your internet address." },
      { name: "Open-Meteo geocoding", policy: "https://open-meteo.com/en/terms", why: "To search for a city by name. It receives the text you type and the app's language, never your device's location." },
      { id: "apple-maps", why: "On iPhone, to turn your rounded location into a place name. This is done by your phone's own map service." },
      { name: "Google location services", policy: "https://policies.google.com/privacy", why: "On Android, to turn your rounded location into a place name. This is done by your phone's own location service." },
    ],

    ads: false,
    analytics: false,
    tracking: false,

    minimumAge: 13,

    retention:
      "What you save stays on your phone until you remove it. We hold no copy. Reset app, in More, erases everything the app has saved on your phone, and deleting the app does the same.",

    security:
      "Requests to download text, audio and place search results use HTTPS. We run no server and hold no data about you, so there is nothing of yours for us to protect or lose.",

    extraSections: [
      {
        title: "When the app goes online",
        paragraphs: [
          "The whole Quran in Arabic, with Pickthall's English translation and transliteration, is built into the app, so reading it needs no internet. The app only makes a network request in these cases, and none of them carries your name or anything you have saved:",
        ],
        list: [
          "**Other translations.** When you open a surah in a translation that is not built in, AlQuran Cloud receives the surah number and the editions to send. Surahs you have opened are kept on your phone.",
          "**Recitation.** When you play or download a recitation, the audio comes from cdn.islamic.network. The request names the reciter and the verse.",
          "**Place search.** When you search for a city, Open-Meteo receives what you type and the app's language.",
          "**Links.** Links in About open in your browser only when you tap them.",
        ],
      },
      {
        title: "Internet address",
        paragraphs: [
          "Like any website, the services above can see your phone's internet address when they answer a request. They never receive your name or anything else you have saved. Each has its own privacy terms, linked in this policy, and we do not control them.",
        ],
      },
      {
        title: "Notifications and widgets",
        paragraphs: [
          "Reminders and prayer alerts are scheduled by your phone. We do not use push notifications, and no server sends them. Home screen widgets read what is saved on your phone and are drawn by your phone.",
        ],
      },
    ],
  },
};
