export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "TideBite",
  slug: "tidebite",
  tagline: "A fishing forecast that scores every hour so you know when to go.",
  category: "Outdoors",
  accent: "#D7362A", // the red sun (palettes.light.sun in src/theme/colors.ts)
  theme: { highlight: "#D8BD72" }, // the gold board edge (fixed.gold1)

  // ── How the app is shown ──────────────────────────────────────────────────
  pitch: "Know when the fish are biting.",
  lede: "For anglers who want to know the best time to go, for the fish they're after, at the spot they fish.",
  points: [
    "Scores every hour from 0 to 100 for your fish and your spot, and picks out the best times.",
    "Shows the reason behind every score: moon, light, pressure, wind, tide, water temperature and rain.",
    "No account, no ads, no tracking. Your catches and photos stay on your phone.",
  ],
  // The app's own light theme (src/theme/colors.ts, palettes.light).
  ui: { screen: "#EFEEE8", surface: "#F8F7F3", text: "#1B1B1A", muted: "#5C5A54", primary: "#1B1B1A", onPrimary: "#F8F7F3", secondary: "#D7362A", success: "#1F3F6E", line: "#DAD8D0" },
  showcase: [
    { type: "notification", title: "Great bite tomorrow at Tampa Bay", text: "Score 78. Best from 6 AM. A forecast of conditions, not a promise of fish." },
  ],
  howItWorks: [
    { title: "Pick your fish", text: "Choose from 14 sea and lake fish, or any fish." },
    { title: "Set your spot", text: "Use your location, search for a place, or drop a pin on the map." },
    { title: "Read the score", text: "Every hour gets a bite score from 0 to 100, with the best times picked out." },
    { title: "See why", text: "Tap Why to see each check, its weight and its reason in plain words." },
  ],
  icon: "icons/tidebite.png",
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  price: "Free", // shown on the page; "Free" also tells search engines it costs nothing
  stores: { googlePlay: "", appStore: "" },
  // In closed testing on Google Play: the package name (see testers in content/site.js).
  testing: "com.venzora.tidebite",
  order: 2,
  featured: true,

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "TideBite is a fishing forecast app that helps anglers choose when to go fishing by scoring every hour from 0 to 100 for their fish and their spot, using the moon, light, air pressure, wind, tide, water temperature and rain.",
    "You pick your fish and your place. TideBite picks out up to three bite windows a day, shows a 30-day fishing calendar, and draws the day's tides as a wave. Tap Why on any day and you can see every check, its weight and its reason, so nothing is hidden.",
    "Each screen is painted like a Japanese ink print, with a red sun that holds the score. You can log your catches with a photo and notes, and a new personal best is printed like a traditional fish print.",
    "There is no account, no ads and no tracking. Your spots, catches and photos stay on your phone. TideBite is a forecast of conditions, not a promise of fish, and it is not for navigation.",
  ],
  features: [
    { title: "Hourly bite score", text: "Every hour is scored 0 to 100 for your fish and your spot, rated Poor, Fair, Good, Great or Excellent." },
    { title: "Bite windows", text: "Up to three a day. The best one still ahead of you is the headline on Today." },
    { title: "Every score explained", text: "Why shows each check, its weight and its reason in plain words." },
    { title: "14 fish, sea and lake", text: "Redfish, speckled trout, snook, largemouth bass, walleye, rainbow trout and more, or any fish." },
    { title: "30-day fishing calendar", text: "Every day rated, with the four main moon phases and the best days ahead marked." },
    { title: "Solunar and moon times", text: "Major and minor periods, moon phase, sunrise and sunset, worked out on your phone for any date." },
    { title: "Tide times", text: "High and low tides drawn as a wave. NOAA tide stations in the US; estimated from a sea-level model elsewhere." },
    { title: "Weather and warnings", text: "Wind, pressure, rain, waves and sea temperature up to 16 days ahead, plus official National Weather Service warnings for US spots." },
    { title: "Catch log", text: "Record length, weight, bait, a photo and a note. See which conditions your fish were caught in." },
    { title: "Widgets and bite alerts", text: "Today's score on your home screen, and an optional notification the evening before a great day." },
    { title: "Works offline", text: "Forecasts are saved on your phone, so they are still there with no signal." },
    { title: "New to fishing?", text: "A short guide and a glossary explain solunar, slack tide and more. English and Spanish." },
  ],
  faq: [
    {
      q: "Is there an app that tells me when to go fishing?",
      a: "TideBite is a fishing forecast app that scores every hour from 0 to 100 for the fish you choose and the spot you fish, and picks out the best times of the day. It has no account, no ads and no purchases.",
    },
    {
      q: "Is there a fishing app that uses the moon and tides to predict fish bites?",
      a: "Yes. TideBite combines solunar periods, moon phase, light, air pressure, wind, tide, water temperature and rain into one hourly score. It shows each of these checks and why it helped or hurt the bite.",
    },
    {
      q: "Is there a solunar calendar app for fishing that also shows tide times?",
      a: "Yes. TideBite has a 30-day fishing calendar with the main moon phases marked, solunar periods, and tide times drawn as a wave. In the US, tides come from NOAA tide stations.",
    },
    {
      q: "Can I use a fishing forecast app if I have never fished before?",
      a: "Yes. TideBite asks if you have fished before and, if not, shows a short guide. A glossary called Fishing words explains terms such as solunar and slack tide, and Why explains every score in plain words.",
    },
    {
      q: "Does TideBite work without a signal on the water?",
      a: "Yes, after the first download. TideBite saves your forecast, tides and catch log on your phone, so you can open them offline. It refreshes when you are back online.",
    },
    {
      q: "Does a fishing forecast app need my account or track my location?",
      a: "No. TideBite has no account, no ads, no analytics and no tracking. It asks for your location only when you tap Use my location, and it works without it if you search for a place or drop a pin instead.",
    },
    {
      q: "Does TideBite warn me about storms and dangerous wind?",
      a: "Yes. In a thunderstorm or dangerous wind, the hour's score is held down and is never shown as a time to go. For US spots it also shows official National Weather Service warnings. It is not for navigation, so always check official forecasts before you go out.",
    },
  ],
  screenshots: [
    { src: "screenshots/tidebite/01.jpg", caption: "Today's bite score for your spot" },
    { src: "screenshots/tidebite/02.jpg", caption: "Bite windows, hour by hour" },
    { src: "screenshots/tidebite/03.jpg", caption: "A 30-day fishing calendar" },
    { src: "screenshots/tidebite/04.jpg", caption: "Tide times drawn as a wave" },
    { src: "screenshots/tidebite/05.jpg", caption: "Every score explained" },
    { src: "screenshots/tidebite/06.jpg", caption: "A catch log for your best fish" },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  privacy: {
    effectiveDate: "2026-12-18",
    lastUpdated: "",

    summary:
      "{app} has no account, no ads, no analytics and no tracking. Your spots, catches, photos and settings stay on your phone. To make a forecast, the app sends your spot's coordinates, rounded to about 10 metres, to free public weather and tide services. We never receive them.",

    storage: "device",

    account: { required: false },

    collected: [
      { data: "Your fishing spots (place name and coordinates)", why: "To make the forecast for the places you fish. You can save up to 10.", where: "On your device. Rounded coordinates are sent to the weather and tide services described below to get a forecast." },
      { data: "Catch log entries (length, weight, bait, notes, date and conditions)", why: "To show your log and the conditions your fish were caught in.", where: "Only on your device" },
      { data: "Photos of your catches", why: "To attach to a catch in your log.", where: "Only on your device" },
      { data: "Settings and saved forecasts (fish, language, units, theme, alert times)", why: "To remember your choices and to show forecasts with no signal.", where: "Only on your device" },
      { data: "Place search text", why: "To turn what you type into a place. On iPhone this uses Apple's place search on your phone. On Android it uses your phone's own place search; if that is unavailable or finds nothing, the words you type are sent to Open-Meteo's place search.", where: "On your device, or sent to Open-Meteo to answer that search on Android" },
    ],

    uses: [
      "To fetch the weather, wave, sea and tide data for your spot and score each hour.",
      "To show official weather warnings for spots in or near the US.",
      "To keep your catch log, photos, spots and settings on your phone.",
      "To plan bite alerts and warning notifications on your phone, and to update the home-screen widget.",
    ],

    notCollected: [
      "An account, name, email address or phone number",
      "Your location history. The app never tracks you or uses location in the background.",
      "Your photo library. Photos you pick come through the system picker.",
      "Advertising IDs, analytics, crash reports or usage tracking",
      "Payment details. There are no purchases or subscriptions.",
    ],

    permissions: [
      { name: "Location (while using the app)", why: "Only when you tap Use my location, to place a fishing spot and find the nearest tide station. You can search for a place or drop a pin instead." },
      { name: "Camera", why: "Only when you tap Take photo on a catch. Photos stay on your phone." },
      { name: "Notifications", why: "Only if you turn on bite alerts or weather warnings. Alerts are planned and posted by your phone; there is no push server." },
      { name: "Vibration (Android)", why: "For small touch feedback." },
    ],

    services: [
      {
        name: "Open-Meteo",
        policy: "https://open-meteo.com/en/terms",
        why: "Provides weather, wave, sea temperature and modelled sea-level data. It receives your spot's coordinates rounded to about 10 metres, and standard technical details such as your IP address, as with any website. On Android it can also receive the words you type into place search if your phone's own search is unavailable or finds nothing.",
      },
      {
        name: "NOAA Tides and Currents",
        policy: "https://www.noaa.gov/protecting-your-privacy",
        why: "Provides official tide predictions for US stations. It receives only the number of the tide station you chose, never your location, plus standard technical details such as your IP address.",
      },
      {
        name: "U.S. National Weather Service",
        policy: "https://www.weather.gov/privacy",
        why: "Provides official weather warnings, for spots in or near the US only. It receives your spot and a few points within about 15 km of it, rounded to about 10 metres, to find the nearby land and water zones. Spots elsewhere are never sent.",
      },
      { id: "google-play-review" },
      { id: "apple-review" },
    ],

    ads: false,
    analytics: false,
    tracking: false,

    minimumAge: 13,

    retention:
      "Your data stays on your device until you delete it. In Settings, Delete all data removes your catches, photos, alerts and saved forecasts. Deleting the app does the same. Because we never receive a copy, we can't recover it for you. On Android, your phone's own backup may include app data if you have device backup turned on; that backup belongs to you and we cannot see it.",

    extraSections: [
      {
        title: "Background refresh and notifications",
        paragraphs: [
          "A few times a day, when your phone allows it, {app} refreshes your main spot in the background and sends the same rounded coordinates to the same services. It never uses your location in the background. Bite alerts and weather-warning notifications are created on your phone; there is no push server and no notification token is sent to us.",
        ],
      },
      {
        title: "Feedback and sharing",
        paragraphs: [
          "If you send feedback, your own mail app sends it, so we receive your email address, what you wrote, and the app and phone versions. We use them only to read your message and reply. Catch cards and exports go to whichever app you choose in your phone's share sheet.",
        ],
      },
      {
        title: "Not for navigation",
        paragraphs: [
          "Tides and weather in {app} are predictions for fishing. It is a forecast of conditions, not a promise of fish. Use official charts and marine forecasts to navigate.",
        ],
      },
    ],
  },
};
