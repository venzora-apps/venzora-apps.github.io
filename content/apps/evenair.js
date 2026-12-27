// Facts from the app's own project (React-Native-Apps/Evenair): docs/SPEC.md, docs/DATA.md, src/ and server/src/.
// The project keeps a copy of this file in marketing/venzora-site/. Change both.
export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "Evenair",
  slug: "evenair",
  tagline: "See how bumpy your flight may be, and when.",
  category: "Travel",
  accent: "#1F56A8", // the app's blue (src/theme/tokens.ts)
  theme: { highlight: "#FFC04D" }, // the amber of the bumps

  // ── How the app is shown ──────────────────────────────────────────────────
  pitch: "Know when it may get bumpy.",
  lede: "For anyone who dreads the bumps on a flight and would rather know when they are likely, and when they should end.",
  points: [
    "Shows when bumps are likely on your own flight, how strong they may feel and for how long.",
    "Uses NOAA's turbulence forecast, and says when it was made and how often it is wrong.",
    "Saved on your phone, so it works in airplane mode. Free, with no account, no ads and no tracking.",
  ],
  ui: { screen: "#F1F1F1", surface: "#FAFAFA", text: "#2B2B2B", muted: "#5E5E5E", primary: "#1F56A8", onPrimary: "#FAFAFA", secondary: "#A85D00", success: "#2A5AA3", line: "#DEDFE0" },
  showcase: [
    { type: "notification", title: "Your forecast should be ready", text: "Denver to Chicago. Tap to see how your flight looks." },
  ],
  howItWorks: [
    { title: "Add your flight", text: "By its two airports and the time you leave." },
    { title: "Wait for the forecast", text: "It comes out 13 to 16 hours before landing for most flights. Evenair can remind you." },
    { title: "See the whole flight", text: "One line, flat where it should be smooth and wavy where bumps are likely." },
    { title: "Take it on the plane", text: "It follows the clock and shows what comes next, with no signal." },
  ],
  icon: "icons/evenair.png",
  status: "in-development",
  platforms: ["Android", "iOS"],
  stores: { googlePlay: "", appStore: "" },
  price: "Free", // no ads, no purchases, no subscription
  order: 11,
  featured: false,

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "Evenair is a turbulence forecast app that helps nervous flyers see when their flight may get bumpy by reading NOAA's turbulence forecast along their route.",
    "You add a flight inside the mainland US. About half a day before landing, Evenair tells you in plain words where bumps are likely, how strong they may feel and when it should get smooth again. On board it follows the clock, so you can see what comes next even in airplane mode.",
    "It is completely free: every flight, every forecast, no ads and nothing to buy.",
    "A forecast can be wrong, and Evenair says so. It is about comfort. It doesn't say whether a flight is safe, and it is not for pilots or for planning flights.",
  ],
  features: [
    { title: "Your flight as one line", text: "Slide along it to see any moment, from take-off to landing." },
    { title: "Plain words", text: "Smooth, light, moderate or strong, and what each one feels like in your seat." },
    { title: "On the plane", text: "See what is likely now and what comes next, with no signal." },
    { title: "The route on a map", text: "With the bumpy parts marked." },
    { title: "Reminders", text: "When the forecast is out, and before you leave. Your phone posts them itself." },
    { title: "What pilots said", text: "After landing, see what pilots near your route reported." },
    { title: "Breathe with the light", text: "Slow breaths, in as it rises and out as it comes down." },
    { title: "Short answers", text: "Why the engines get quieter, why the wings move, and what that thump was." },
  ],
  screenshots: [
    { src: "screenshots/evenair/01.jpg", caption: "Your flight in one sentence and one line" },
    { src: "screenshots/evenair/02.jpg", caption: "Any moment of the flight, and how it may feel" },
    { src: "screenshots/evenair/03.jpg", caption: "On the plane: when it should be smooth again" },
    { src: "screenshots/evenair/04.jpg", caption: "The bumpy parts on the map" },
    { src: "screenshots/evenair/05.jpg", caption: "What the sounds on board mean" },
    { src: "screenshots/evenair/06.jpg", caption: "Slow breaths along the line" },
    { src: "screenshots/evenair/07.jpg", caption: "Dark mode" },
  ],
  faq: [
    { q: "Can an app tell me if my flight will have turbulence?", a: "It can tell you how likely it is, not promise it. Evenair reads NOAA's turbulence forecast along your route and shows where bumps are likely. In a test against 212 pilot reports, 3 in 10 pilots still reported bumps where the forecast said smooth, and about 6 or 7 in 10 did where it said bumps." },
    { q: "How early can I see the forecast?", a: "For most flights, 13 to 16 hours before landing. Earlier forecasts were not good enough for a single flight in our tests, so Evenair doesn't show them. It can remind you when yours is out." },
    { q: "Does Evenair work in airplane mode?", a: "Yes. Open your flight once before you board. The forecast is saved on your phone and follows the clock in the air." },
    { q: "Which flights does it cover?", a: "Flights inside the mainland US. NOAA's detailed forecast doesn't cover Alaska, Hawaii or other countries." },
    { q: "Is Evenair free?", a: "Yes, completely. Every flight gets the full forecast. There are no ads, no purchases and no subscription." },
    { q: "Does it say whether my flight is safe?", a: "No. Evenair is about comfort and only describes how bumpy the air is likely to be." },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  // Matches Evenair 1.0.0: src/data/ (what the phone keeps and sends) and server/src/ (what the server keeps).
  privacy: {
    effectiveDate: "2026-12-27",
    lastUpdated: "2026-12-27",
    summary:
      "{app} is free and has no accounts, ads or tracking. Your flights are saved only on your phone. To make a forecast, the app sends our server the two airports and the time of the flight, and nothing about you. The server answers and keeps no record of it.",
    storage: "device",
    // Shown on the home page instead of the usual sentence for this kind of storage.
    kept: "keeps your flights on your phone; the airports and time go to my server to make the forecast and aren't kept there",
    account: { required: false },
    collectedIntro:
      "{app} works without an account. Your flights and settings are saved on your phone. Only the airports, date and time of a flight are sent to our server, to make its forecast, and they are **not kept there**.",
    collected: [
      { data: "Flights you add: airports, date and time", why: "To make the forecast and show it again without a signal.", where: "On your device. Our server uses them to answer, and doesn't keep them" },
      { data: "Your settings and what you told the app during setup", why: "To show the app the way you like it.", where: "Only on your device" },
    ],
    uses: [
      "To make a forecast for the flights you add.",
      "To show what pilots near your route reported after you landed.",
      "To remind you about a flight, if you turn reminders on. Your phone posts the reminder; there is no push server.",
    ],
    notCollected: [
      "Your name, email address or phone number",
      "Your location",
      "Your contacts, photos or microphone",
      "Advertising IDs, analytics or usage tracking",
      "Any number that identifies you or your phone",
      "Payment details. There are no purchases or subscriptions.",
    ],
    permissions: [
      { name: "Notifications", why: "Only if you want a reminder when a forecast is out and before you leave." },
      { name: "Internet", why: "To get the forecast. A saved forecast opens without it." },
    ],
    services: [
      { name: "Google Cloud", policy: "https://cloud.google.com/terms/cloud-privacy-notice", why: "Runs our server, in the United States. The airports and time of a flight pass through it to make the forecast, and aren't stored." },
    ],
    ads: false,
    analytics: false,
    tracking: false,
    minimumAge: 13,
    security:
      "Your flights are kept in {app}'s private storage on your device, which other apps can't read. The app talks to our server only over an encrypted connection (HTTPS). Its safety also depends on your device, so we recommend using a screen lock and keeping your phone's software up to date.",
    phoneBackup: false, // Android backup is off (allowBackup false)
    retention:
      "Flights stay on your device until you remove them. In Settings, **Erase everything** deletes your flights, saved forecasts and settings from your phone right away. Deleting the app does the same. Our server doesn't keep the flights it makes forecasts for, so there is nothing to delete there.",
    extraSections: [
      {
        title: "Our server",
        paragraphs: [
          "Our server is a computer we rent from Google Cloud in the United States. Like every server, it sees the internet address of a phone that connects to it. We hold the address for about a minute, only to stop floods of requests. We don't write it, or the flights people look up, to a file.",
        ],
      },
      {
        title: "Where the forecast comes from",
        paragraphs: [
          "Our server downloads public forecasts and pilot reports from NOAA, the US weather service. Nothing about you or your flights is sent to NOAA, and NOAA doesn't make or endorse {app}.",
        ],
      },
      {
        title: "Not for flying a plane",
        paragraphs: ["{app} describes how bumpy a flight may feel. It can be wrong. It doesn't say whether a flight is safe, and it must not be used by pilots or for planning flights."],
      },
    ],
  },
};
