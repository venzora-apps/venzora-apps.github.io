// Facts from the app's own project (Desktop/Work/React-Native-Apps/Deck-Calculator): docs/PLAN.md, docs/SOURCES.md, marketing/play-store-release.md
// and src/app/privacy.tsx, which says the same as the policy below. Change both, and the date in both.
export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "Deck",
  slug: "deck",
  tagline: "Type how big your deck is. Get the wood, a 3D view and every building step.",
  category: "Utilities",
  accent: "#1D2224",
  theme: { highlight: "#FFC629" },

  // ── How the app is shown ──────────────────────────────────────────────────
  pitch: "Build your own deck.",
  lede: "For people who build a deck at their house, and for those who never built one before.",
  points: [
    "Type a size, see your deck in 3D, and know what to buy.",
    "See how to build it, from the first string to the last check, or look at the numbers only.",
    "Works offline. No account, no ads, nothing locked.",
  ],
  ui: { screen: "#F5F5F5", surface: "#FFFFFF", text: "#1D2224", muted: "#5F6467", primary: "#1D2224", onPrimary: "#FFFFFF", secondary: "#FFC629", success: "#1F6B52", line: "#E2E2E2" },
  showcase: [],
  howItWorks: [
    { title: "Type the size", text: "How wide, how deep and how high. The app picks the wood from printed tables." },
    { title: "Look at it", text: "Turn your deck in 3D, tap any piece, and change the stairs, the railing or the boards." },
    { title: "Buy the parts", text: "Boards in the lengths a shop sells, with how to cut each one, and metal parts, screws and concrete." },
    { title: "Build it part by part", text: "One thing to do on each page, with a picture. Or save the whole guide as a PDF." },
  ],
  icon: "icons/deck.png",
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  stores: { googlePlay: "", appStore: "" },
  price: "Free",
  order: 19,
  featured: false,

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "Deck is a deck calculator that helps people build their own wooden deck by turning one size into a shopping list, a 3D picture and a guide for the whole work.",
    "Most deck calculators stop at the number of boards. Deck goes on from there: how to set out the strings, how deep to dig, how long to cut each piece, and where the screws go. One step at a time, with a picture that shows the movement. Your phone can read it out loud while your hands are busy.",
    "Everything works offline and stays on your phone. There is no account, and the app is free. It does not replace a building permit or an engineer, so show your plan to your building office first.",
  ],
  features: [
    { title: "Sizes from printed tables", text: "Joists, beam, posts and feet come from tables that building offices in the United States use. Tap a size to see its row." },
    { title: "Your deck in 3D", text: "Turn it with a finger, and tap a piece to see how long it is and how many you need." },
    { title: "A list for the shop", text: "Wood in the lengths a shop sells, metal parts, screws, concrete and tools, with room for your prices." },
    { title: "A guide for the whole work", text: "Up to eleven parts, from the building office to the last check. Close the app, and it goes on where you stopped." },
    { title: "The whole guide as a PDF", text: "Your sizes, plans, cuts, steps and checks, on Letter or A4 paper. Or only the shopping list." },
    { title: "Few presses", text: "Once for each kind of work, not once for each piece." },
    { title: "Only the numbers", text: "Built one before? All lengths stand on one page. Tap one to see how it is done." },
    { title: "Read out loud", text: "Hear the next step while your hands are busy." },
    { title: "Eight small calculators", text: "Deck boards, joist reach, beam reach, concrete, stairs, uprights, house board screws and square corners." },
  ],
  screenshots: [
    { src: "screenshots/deck/01.jpg", caption: "Your deck, in 3D" },
    { src: "screenshots/deck/02.jpg", caption: "It shows you every step" },
    { src: "screenshots/deck/03.jpg", caption: "Know exactly what to buy" },
    { src: "screenshots/deck/04.jpg", caption: "Walk around it" },
    { src: "screenshots/deck/05.jpg", caption: "The whole guide as a PDF" },
  ],

  faq: [
    { q: "Is there a free deck calculator without ads?", a: "Yes. {app} is free, has no ads and nothing to buy inside the app. Your decks are never locked." },
    { q: "Does {app} work offline?", a: "Yes. The sums, the 3D view and the PDF are made on your phone, and nothing needs the internet. It works in the garden without a signal too." },
    { q: "Can a beginner use {app}?", a: "The guide is written for beginners. Every page is one thing to do, with a picture and the length for it. Your building office still has to look at the plan before you begin." },
    { q: "Do I need a permit for a deck?", a: "In most places, yes, when the deck is fixed to the house. Ask your building office before you buy anything. {app} does not replace the permit or an engineer." },
    { q: "Where do the sizes come from?", a: "From printed tables that many building offices in the United States use. Other countries have their own rules, so ask there first." },
    { q: "Which decks can I plan?", a: "Decks with one level that are fixed to a house, 6 to 32 ft wide, 6 to 16 ft deep and up to 8 ft high. Stairs are planned up to 5 ft 2 in." },
    { q: "Does {app} work with millimetres?", a: "Yes. The wood stays the same American wood, only the way the lengths are written changes." },
    { q: "What happens to my decks if I change my phone?", a: "Use Save a copy in Settings. It makes one file with your decks, and you can bring it back on the new phone. We have no copy." },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  // Matches Deck 1.0.0: src/data/ (what is saved), app.json (permissions). The app makes no network requests.
  privacy: {
    effectiveDate: "2026-12-31",
    lastUpdated: "2026-12-31",

    // The iPhone app is Aivana LLC's.
    publishers: { appStore: "Aivana LLC" },

    summary:
      "{app} works without a connection. Your decks are saved only on your phone. We never receive them, so we can't see, sell or share them.",
    storage: "device",
    phoneBackup: false, // iPhone backups hold it, Google's don't: said in "Phone backups" below
    account: { required: false },

    collected: [
      { data: "Your decks: their names, the sizes and the wood you choose, the prices you type, and what you ticked", why: "To count what you need, and to go on where you stopped.", where: "Only on your device" },
      { data: "Your settings, like feet or millimetres", why: "To remember your choices.", where: "Only on your device" },
    ],
    uses: [
      "To work out the wood, the parts to buy and the steps.",
      "To make a PDF, or a copy of everything, when you ask for it.",
    ],
    notCollected: [
      "An account, name, email address or phone number",
      "Where you are, or your contacts",
      "Sound, photos or anything from the camera",
      "Advertising IDs, analytics, crash reports or usage tracking",
    ],
    permissions: [{ name: "Vibration (Android)", why: "For small touch feedback." }],
    services: [],
    ads: false,
    analytics: false,
    tracking: false,
    minimumAge: 18,

    retention:
      "Your decks stay on your device until you delete them. You can delete a deck whenever you want. Deleting the app removes everything. Because we never receive a copy, we can't recover it for you.",

    security:
      "Your decks are kept in {app}'s private storage on your device, which other apps can't read. Your phone's own lock protects them.",

    extraSections: [
      {
        title: "When something leaves your phone",
        paragraphs: ["Only when you save or send the PDF, or save a copy yourself. It goes where you choose, and from then on it is in your hands. The copy is not locked with a password."],
      },
      {
        title: "Phone backups",
        paragraphs: ["If you back up your iPhone with iCloud or a computer, that backup holds your decks too, and only you can open it. On Android your decks are left out of Google's phone backup, so use **Save a copy** for a second one."],
      },
      {
        title: "Reading out loud",
        paragraphs: ["Your phone's own voice reads the steps. {app} doesn't listen and has no access to the microphone. On Android you choose that voice in your phone's settings, and its maker has its own privacy policy."],
      },
    ],
  },
};
