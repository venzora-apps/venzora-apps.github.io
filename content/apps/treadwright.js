// Facts from the app's own project (Desktop/Work/React-Native-Apps/Stair-Calculator): docs/PLAN.md, docs/SOURCES.md, marketing/play-store-release.md
// and src/app/privacy.tsx, which says the same as the policy below. Change both, and the date in both.
export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "Treadwright",
  slug: "treadwright",
  tagline: "Plan stairs from one height, then mark the board one number at a time.",
  category: "Utilities",
  accent: "#1F5BC4",
  theme: { highlight: "#E3B778" },

  // ── How the app is shown ──────────────────────────────────────────────────
  pitch: "Every cut, before you saw.",
  lede: "For people who build stairs, a deck or a railing.",
  points: [
    "Type how high it is and get the steps, the marks and what to buy.",
    "See one mark at a time, large enough to read from the sawhorse, or have it read out loud.",
    "Works offline. No account, no ads, nothing locked.",
  ],
  ui: { screen: "#F5F5F5", surface: "#FFFFFF", text: "#111111", muted: "#5F5F5F", primary: "#1F5BC4", onPrimary: "#FFFFFF", secondary: "#E3B778", success: "#1F5BC4", line: "#E2E2E2" },
  showcase: [],
  howItWorks: [
    { title: "Measure the height", text: "From the top of one floor to the top of the next." },
    { title: "Choose the steps", text: "The app starts with the fewest steps the rules allow, and shows what one more would change." },
    { title: "Mark the board", text: "One mark at a time. It goes on where you stopped." },
    { title: "Take it with you", text: "Every number on one page, to print or send." },
  ],
  icon: "icons/treadwright.png",
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  stores: { googlePlay: "", appStore: "" },
  price: "Free",
  order: 14,
  featured: false,

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "Treadwright is a stair calculator that helps people who build stairs plan and mark straight stairs by turning one height into steps, marks and a list of boards.",
    "Most stair calculators show a page full of numbers. Treadwright shows one mark at a time, very large, with a picture of where it goes on the board. Your phone can read it out loud while you hold the pencil.",
    "Everything works offline and stays on your phone. There is no account, and the app is free.",
  ],
  features: [
    { title: "Steps that add up", text: "Fractions are rounded so that the steps always add up to the whole height." },
    { title: "One mark at a time", text: "The next number fills the screen. Close the app, and it goes on where you stopped." },
    { title: "Read out loud", text: "Hear the next number while your hands are full." },
    { title: "Checked against the rules", text: "United States, Canada, England and Australia, or your own limits. A warning says what is wrong and how to fix it." },
    { title: "Fit a space", text: "Only so much room on the floor? The app works out how deep each step can be." },
    { title: "Railings too", text: "Posts and balusters, on the level or beside stairs, with even gaps." },
    { title: "What to buy", text: "How many boards and treads, and how long." },
    { title: "Inches or metric", text: "Feet and inches down to 1/32, centimetres or millimetres." },
  ],
  screenshots: [
    { src: "screenshots/treadwright/01.jpg", caption: "One mark at a time" },
    { src: "screenshots/treadwright/02.jpg", caption: "The steps, from one height" },
    { src: "screenshots/treadwright/03.jpg", caption: "Every new project starts with one question" },
    { src: "screenshots/treadwright/04.jpg", caption: "Railings with even gaps" },
    { src: "screenshots/treadwright/05.jpg", caption: "Dark mode" },
  ],

  faq: [
    { q: "Is there a free stair calculator without ads?", a: "Yes. {app} is free, has no ads and nothing to buy inside the app. Your projects are never locked." },
    { q: "Does {app} work offline?", a: "Yes. The sums happen on your phone and nothing needs the internet, so it works in a basement or on a building site." },
    { q: "Why don't the steps from other calculators add up to my height?", a: "Rounding every step the same way adds a small error each time. {app} rounds the height of each step from the floor, so the steps always add up to the whole height." },
    { q: "Does {app} know the building rules where I live?", a: "It has common rules for private houses in the United States, Canada, England and Australia, with the year and the source. Your town can ask for something else, so check there before you build." },
    { q: "Can {app} plan stairs with a landing?", a: "It plans one straight flight at a time. Plan the part below the landing and the part above it as two projects. Round stairs are not possible." },
    { q: "Does {app} replace an engineer or a building permit?", a: "No. It helps you plan and mark. Ask your building office what you need before you start." },
    { q: "What happens to my projects if I change my phone?", a: "Use Save a copy in Settings. It makes one file with your projects, and you can bring it back on the new phone. We have no copy." },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  // Matches Treadwright 1.0.0: src/data/ (what is saved), app.json (permissions). The app makes no network requests.
  privacy: {
    effectiveDate: "2026-12-28",
    lastUpdated: "2026-12-28",

    // The iPhone app is Aivana LLC's.
    publishers: { appStore: "Aivana LLC" },

    summary:
      "{app} works without a connection. Your projects are saved only on your phone. We never receive them, so we can't see, sell or share them.",
    storage: "device",
    phoneBackup: false, // iPhone backups hold it, Google's don't: said in "Phone backups" below
    account: { required: false },

    collected: [
      { data: "Your projects: their names, the measurements you type and how far you are with marking the board", why: "To work out the steps and to go on where you stopped.", where: "Only on your device" },
      { data: "Your settings, like the units and the country you build in", why: "To remember your choices.", where: "Only on your device" },
    ],
    uses: [
      "To work out steps, marks, railings and what to buy.",
      "To check your measurements against building rules.",
      "To make a page to print or send, or a copy of everything, when you ask for it.",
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
      "Your projects stay on your device until you delete them. You can delete a project whenever you want. Deleting the app removes everything. Because we never receive a copy, we can't recover it for you.",

    security:
      "Your projects are kept in {app}'s private storage on your device, which other apps can't read. Your phone's own lock protects them.",

    extraSections: [
      {
        title: "When something leaves your phone",
        paragraphs: ["Only when you share or print a page, or save a copy yourself. It goes where you choose, and from then on it is in your hands. The copy is not locked with a password."],
      },
      {
        title: "Phone backups",
        paragraphs: ["If you back up your iPhone with iCloud or a computer, that backup holds your projects too, and only you can open it. On Android your projects are left out of Google's phone backup, so use **Save a copy** for a second one."],
      },
      {
        title: "Reading out loud",
        paragraphs: ["Your phone's own voice reads the numbers. {app} doesn't listen and has no access to the microphone. On Android you choose that voice in your phone's settings, and its maker has its own privacy policy."],
      },
    ],
  },
};
