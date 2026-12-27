// Facts from the app's own project (Desktop/React-Native-Apps/Evenair): docs/SPEC.md, docs/DATA.md, src/ and server/src/.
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
    "Saved on your phone, so it works in airplane mode. No account, no ads, no tracking.",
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
  price: "First flight free, then 3 flights for $9.99 or $29.99 a year",
  order: 11,
  featured: false,

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "Evenair is a turbulence forecast app that helps nervous flyers see when their flight may get bumpy by reading NOAA's turbulence forecast along their route.",
    "You add a flight inside the mainland US. About half a day before landing, Evenair tells you in plain words where bumps are likely, how strong they may feel and when it should get smooth again. On board it follows the clock, so you can see what comes next even in airplane mode.",
    "The one-sentence summary is free for every flight, and your first full forecast is free too. After that you can buy 3 flights that never expire, or a yearly plan.",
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
    { q: "Is Evenair free?", a: "Partly. The one-sentence summary is free for every flight and your first full forecast is free. After that, 3 flights cost $9.99 and never expire, or a year costs $29.99 and renews until you cancel." },
    { q: "Does it say whether my flight is safe?", a: "No. Evenair is about comfort and only describes how bumpy the air is likely to be." },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  // Matches Evenair 1.0.0: src/data/ (what the phone keeps and sends) and server/src/ (what the server keeps).
  privacy: {
    effectiveDate: "2026-12-27",
    lastUpdated: "2026-12-27",
    summary:
      "{app} has no accounts and never asks who you are. Your flights are saved on your phone. To make a forecast, the app sends our server the two airports and the time, and nothing about you. We don't sell your data, show ads or track you.",
    storage: "both",
    account: { required: false, inApp: "To delete your data, open **Settings** in {app} and choose **Erase everything**." },
    collected: [
      { data: "Flights you add: airports, date and time, and the flight number if you search by it", why: "To make the forecast and show it again without a signal.", where: "On your device. Our server uses the airports, date and time to make the forecast" },
      { data: "The airports and time of a full forecast you open", why: "So opening the same flight again doesn't use another one.", where: "Our server, for 30 days after the flight" },
      { data: "A random number the app makes up for your phone", why: "To count your free flight. It holds no name, email or phone details.", where: "On your device and our server" },
      { data: "Proof of what you bought, from Apple or Google", why: "To check a purchase and count the flights you have left. We keep only the store's purchase number, never your payment details.", where: "On your device and our server" },
      { data: "Your settings and what you told the app during setup", why: "To show the app the way you like it.", where: "Only on your device" },
    ],
    uses: [
      "To make a forecast for the flights you add.",
      "To count your free flight and the flights you bought.",
      "To remind you about a flight, if you turn reminders on. Your phone posts the reminder; there is no push server.",
    ],
    notCollected: [
      "Your name, email address or phone number",
      "Your location",
      "Your contacts, photos or microphone",
      "Advertising IDs, analytics or usage tracking",
    ],
    permissions: [
      { name: "Notifications", why: "Only if you want a reminder when a forecast is out and before you leave." },
      { name: "Internet", why: "To get the forecast. A saved forecast opens without it." },
    ],
    services: [
      { id: "apple-iap" },
      { id: "google-play-billing" },
      { name: "Google Cloud", policy: "https://cloud.google.com/terms/cloud-privacy-notice", why: "Runs our server, in the United States. What our server keeps is stored there, as described above." },
    ],
    ads: false,
    analytics: false,
    tracking: false,
    minimumAge: 13,
    retention:
      "Flights stay on your device until you remove them. Our server forgets the airports and time of an opened forecast 30 days after the flight. It keeps the random number and the store's purchase number, without any flight, so that flights are counted correctly. In Settings, **Erase everything** deletes your flights from your phone and your routes from our server right away. The safety copies our server makes once a day are deleted after 30 days.",
    extraSections: [
      {
        title: "Our server",
        paragraphs: [
          "Our server is a computer we rent from Google Cloud in the United States. Like every server, it sees the internet address of a phone that connects to it. We use the address only to stop floods of requests, and we don't save it with your flights.",
          "Once a day we make a safety copy of the random numbers, the store's purchase numbers and the opened flights, so nobody loses a flight they paid for. The copies are private and are deleted after 30 days.",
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
