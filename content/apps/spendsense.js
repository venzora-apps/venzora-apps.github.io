export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "SpendSense",
  slug: "spendsense",
  tagline: "See what a purchase really costs, in hours of your life.",
  lede: "A second look before you buy, and a nudge toward the things you want more.",
  category: "Finance",
  accent: "#7C5CFC",
  // A second colour, used for fills and highlights (never for text).
  theme: { highlight: "#F5A623" },

  // ── How the app is shown ──────────────────────────────────────────────────
  // The big heading of the app's section: what it does for people.
  pitch: "Is it worth 5 hours of your life?",
  // Three short reasons to get it.
  points: [
    "Turns any price into the hours you'd work to pay for it.",
    "Shows what the money could grow into if you kept it.",
    "Stays on your phone. No account, no ads, no tracking.",
  ],
  // The working demo inside the phone, using the app's own maths.
  demo: { type: "hours-calculator", item: "Sneakers", price: 120, hourlyRate: 25, returnRate: 10, years: 10 },
  // Colours of the app's own screens (from SpendSense's constants/colors.ts).
  ui: { screen: "#000000", surface: "#1A1A1A", text: "#F0EEE8", muted: "#A3A3B1", primary: "#7152F5", onPrimary: "#FFFFFF", secondary: "#F5A623", success: "#22D3A4", line: "#333333" },
  // Cards that float around the phone, drawn in the app's colours.
  showcase: [
    { type: "progress", title: "Trip to Japan", value: 62, text: "$1,240 of $2,000 saved", current: 1240, goal: 2000 },
    { type: "notification", title: "Purchase skipped", text: "That was the power move. $120 saved toward Trip to Japan." },
  ],
  icon: "icons/spendsense.png",
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  stores: { googlePlay: "", appStore: "" },
  order: 5,
  featured: false, // listed on "All apps"; true = also on the home page

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "SpendSense turns prices into time. Type in what something costs and it shows how many hours you'd have to work to pay for it, and what that money could grow into if you kept it instead.",
    "It's a calm way to pause before you buy, with no guilt and no spreadsheets. Set a savings goal, log the purchases you decide to skip, and watch your progress add up.",
    "Everything stays on your phone. There's no cloud account, no ads and no tracking.",
  ],
  features: [
    { title: "Price → hours", text: "Converts any price into hours of work, based on your salary or hourly rate." },
    { title: "10-year projection", text: "Shows what a skipped purchase could grow into if you saved or invested it instead." },
    { title: "Savings goals", text: "Pick something you're saving for and see how close each decision brings you." },
    { title: "100-day envelope challenge", text: "Open one envelope a day and watch your savings vault grow." },
    { title: "Milestones", text: "Celebrate your progress as better habits stick." },
    { title: "Home-screen widget", text: "Keep your goal in sight without opening the app." },
  ],
  screenshots: [],

  // ── Privacy policy ────────────────────────────────────────────────────────
  privacy: {
    effectiveDate: "2026-12-18",
    lastUpdated: "",

    summary:
      "SpendSense works offline. Everything you enter, including your income, goals and purchases, is saved only on your device. We never receive it, so we can't see it, sell it or share it.",

    storage: "device",

    account: { required: false },

    collected: [
      { data: "Email address", why: "Entered during setup to personalise the app on this device. It isn't used to contact you.", where: "Only on your device" },
      { data: "Date of birth", why: "To work out how many years you have until your chosen retirement age, for projections.", where: "Only on your device" },
      { data: "Income details: salary or hourly rate, and working hours", why: "To convert prices into hours of work.", where: "Only on your device" },
      { data: "Currency and preferences", why: "To show amounts in your currency and remember your settings.", where: "Only on your device" },
      { data: "Savings goal and setup answers", why: "To personalise your plan and projections.", where: "Only on your device" },
      { data: "Purchases you log (amount, item, date)", why: "To show your history, savings and milestones.", where: "Only on your device" },
      { data: "Envelope challenge and milestone progress", why: "To track your progress in the app.", where: "Only on your device" },
    ],

    uses: [
      "To convert prices into hours of work and show what money could grow into.",
      "To track your savings goal, logged purchases, envelope challenge and milestones.",
      "To show your goal in the home-screen widget, if you add it.",
      "To remember your currency and settings.",
    ],

    notCollected: [
      "Bank account, card or payment details. SpendSense never connects to your bank.",
      "Your location, contacts, photos or microphone",
      "Advertising IDs, analytics or usage tracking",
    ],

    permissions: [],

    services: [
      {
        id: "unsplash",
        why: "A few images on the welcome screens are loaded from Unsplash's servers. When an image loads, Unsplash receives standard technical details such as your IP address and device type, as with any website. None of your SpendSense data is sent.",
      },
      { id: "google-play-review" },
      { id: "apple-review" },
    ],

    ads: false,
    analytics: false,
    tracking: false,

    minimumAge: 13,

    retention:
      "Your data stays on your device until you delete it. Deleting the app, or clearing its data in your phone's settings, removes everything permanently. Because we never receive a copy, we can't recover it for you.",
  },
};
