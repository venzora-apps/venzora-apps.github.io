// Facts from the app's own project (Desktop/Work/React-Native-Apps/Recipe-Cost-Calculator): docs/PLAN.md, marketing/play-store-release.md
// and src/app/privacy.tsx, which says the same as the policy below. Change both, and the date in both.
export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "Pennywhisk",
  slug: "pennywhisk",
  tagline: "What to charge for what you bake, and what you earn for an hour of work.",
  category: "Finance",
  accent: "#B93420", // the app's red, a little darker so small words can be read on white
  theme: { highlight: "#F4B9A8" },

  // ── How the app is shown ──────────────────────────────────────────────────
  pitch: "Know what to charge.",
  lede: "For people who bake at home and sell it.",
  points: [
    "Type a recipe and see what one piece costs, and a price that pays you for your time.",
    "Change one grocery price and see which of your prices are too low now.",
    "Works offline. No account, no ads, no cost.",
  ],
  ui: { screen: "#F5F5F5", surface: "#FFFFFF", text: "#111111", muted: "#5F5F5F", primary: "#D4402B", onPrimary: "#FFFFFF", secondary: "#F4B9A8", success: "#2E7D4F", line: "#E2E2E2" },
  showcase: [],
  howItWorks: [
    { title: "Say what your hour is worth", text: "You choose the amount once. Every price counts your time." },
    { title: "Add a recipe", text: "Type it line by line, or paste a whole one. Cups become grams for you." },
    { title: "Put in what you pay", text: "Each grocery has one price, and every recipe uses it." },
    { title: "See your price", text: "What it costs, what to charge and what is yours." },
  ],
  icon: "icons/pennywhisk.png",
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  stores: { googlePlay: "", appStore: "" },
  price: "Free",
  order: 13,
  featured: false,

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "Pennywhisk is a recipe cost calculator that helps people who bake at home and sell it set a price by adding up ingredients, packing, the oven and their own time.",
    "Butter gets dearer, and a price that was fine last month may not pay you anymore. Change the price of butter once, and Pennywhisk shows which of your bakes are too cheap now, with a new price for each. It never changes a price by itself.",
    "Everything works offline and stays on your phone. There is no account, and the app is free.",
  ],
  features: [
    { title: "A price with your time in it", text: "Choose what an hour of your work should pay. The price covers it." },
    { title: "Prices that are too low", text: "Change one grocery and see every bake that no longer pays you enough." },
    { title: "Paste a recipe", text: "Copy the ingredients from anywhere. The app finds the amounts and names what it doesn't know." },
    { title: "Cups, ounces and grams", text: "A cup of flour weighs less than a cup of sugar. The app knows the difference." },
    { title: "Orders", text: "Someone wants 36? See the total, the batches, the hours and what to buy." },
    { title: "Nothing hidden", text: "When a grocery has no price yet, the app names it instead of counting it as zero." },
    { title: "Your photos", text: "Put a photo of your own bake on its recipe." },
    { title: "A copy you keep", text: "Save everything in one file and bring it back on a new phone." },
  ],
  screenshots: [
    { src: "screenshots/pennywhisk/02.jpg", caption: "What to charge, and what is yours" },
    { src: "screenshots/pennywhisk/01.jpg", caption: "Butter got dearer: these prices are too low now" },
    { src: "screenshots/pennywhisk/03.jpg", caption: "Your bakes and their prices" },
    { src: "screenshots/pennywhisk/04.jpg", caption: "Typing a recipe" },
    { src: "screenshots/pennywhisk/05.jpg", caption: "Dark mode" },
  ],

  faq: [
    { q: "Is there a free app to work out what to charge for baked goods?", a: "Yes. {app} is free, with nothing to buy inside the app. It adds up your ingredients, packing, oven and time, and suggests a price for one piece." },
    { q: "Does {app} work offline?", a: "Yes. Your recipes and prices are saved on your phone and nothing needs the internet." },
    { q: "Does {app} know what groceries cost in my shop?", a: "No. It starts with example prices so you can try it, and marks them as examples. Type what you pay, once for each grocery, and every recipe uses it." },
    { q: "Can {app} turn cups into grams?", a: "Yes. Each grocery has its own weight for a cup. When {app} doesn't know the weight of something, it asks you instead of guessing." },
    { q: "Are taxes in the price?", a: "No. {app} doesn't add sales tax or income tax. Ask someone who knows the rules where you live." },
    { q: "What happens to my recipes if I change my phone?", a: "Use Save a copy in Settings. It makes one file with your recipes, prices and photos, and you can bring it back on the new phone. We have no copy." },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  // Matches Pennywhisk 1.0.0: src/data/ (what is saved), app.json (permissions). The app makes no network requests.
  privacy: {
    effectiveDate: "2026-12-28",
    lastUpdated: "2026-12-28",

    // The iPhone app is Aivana LLC's.
    publishers: { appStore: "Aivana LLC" },

    summary:
      "{app} works without a connection. Your recipes, prices and photos are saved only on your phone. We never receive them, so we can't see, sell or share them.",
    storage: "device",
    phoneBackup: false, // iPhone backups hold it, Google's don't: said in "Phone backups" below
    account: { required: false },

    collected: [
      { data: "Your recipes, what you pay for your groceries, your prices, how long you work and what an hour should pay", why: "To work out what a bake costs and what to charge.", where: "Only on your device" },
      { data: "The photos you choose. The app makes a smaller copy, without the place where the photo was taken", why: "To show them on your recipes.", where: "Only on your device" },
      { data: "Your settings, like the currency", why: "To remember your choices.", where: "Only on your device" },
    ],
    uses: [
      "To work out costs, prices and orders.",
      "To show which prices are too low when a grocery gets dearer.",
      "To make a copy of everything when you ask for one.",
    ],
    notCollected: [
      "An account, name, email address or phone number",
      "Where you are, or your contacts",
      "Advertising IDs, analytics, crash reports or usage tracking",
    ],
    permissions: [
      { name: "Camera", why: "Only when you take a photo for a recipe." },
      { name: "Vibration (Android)", why: "For small touch feedback." },
    ],
    services: [],
    ads: false,
    analytics: false,
    tracking: false,
    minimumAge: 18,

    retention:
      "Your recipes stay on your device until you delete them. You can delete a recipe, a price or a photo whenever you want. Deleting the app removes everything. Because we never receive a copy, we can't recover it for you.",

    security:
      "Your recipes are kept in {app}'s private storage on your device, which other apps can't read. Your phone's own lock protects them.",

    extraSections: [
      {
        title: "When something leaves your phone",
        paragraphs: ["Only when you send a price or save a copy yourself. It goes where you choose, and from then on it is in your hands. The copy is not locked with a password."],
      },
      {
        title: "Phone backups",
        paragraphs: ["If you back up your iPhone with iCloud or a computer, that backup holds your recipes too, and only you can open it. On Android your recipes are left out of Google's phone backup, so use **Save a copy** for a second one."],
      },
      {
        title: "Photos",
        paragraphs: ["You choose a photo in your phone's own window. {app} sees only the one you pick."],
      },
    ],
  },
};
