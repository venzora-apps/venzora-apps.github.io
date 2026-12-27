// ─────────────────────────────────────────────────────────────────────────────
//  TEMPLATE for a new app. Don't edit this file directly. Run:
//
//      npm run new -- "My App Name"
//
//  That copies this file to content/apps/my-app-name.js for you to fill in.
//  Files starting with "_" are ignored by the build.
//
//  In any text you can write {app}, {developer} or {email}; they're replaced
//  for you. **double stars** make bold text, and [text](https://link) makes a link.
// ─────────────────────────────────────────────────────────────────────────────

export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "__NAME__",
  // The web address part: site.com/<slug>/  and  site.com/<slug>/privacy/
  // Lowercase letters, numbers and dashes only. Don't change it after you've
  // put the privacy link in the Play Console / App Store, or the link breaks.
  slug: "__SLUG__",
  tagline: "One sentence that says what the app does.", // used in search results and link previews
  // Use one of the names in "categories" in content/site.js (Faith, Health,
  // Sleep, Finance, Social, Outdoors, Games, Utilities) so the home page's stickers link to it.
  category: "Utilities",
  accent: "#2563EB", // The app's main colour (a hex colour). Its section is tinted with it.
  // A second colour for small fills: the tick boxes, the circle behind the
  // phone. A warm colour that goes with the accent works best.
  theme: { highlight: "#F59E0B" },

  // ── The app's section on the home page (and the top of its own page) ──────
  // The big line. Speak to what the person gets, not what the app is.
  pitch: "A short, bold promise in a few words.",
  // One sentence under it, saying something the pitch didn't.
  lede: "Who it's for, and the moment they'd reach for it.",
  // Three short reasons to try it. Each one a fact, not a boast.
  points: [
    "What it does for you, in plain words.",
    "What makes it different.",
    "How it treats your data.",
  ],

  // Optional: a working demo inside the phone. Two kinds so far:
  //   { type: "hours-calculator", item: "Sneakers", price: 120, hourlyRate: 25, returnRate: 10, years: 10 }
  //   { type: "activity-feed", approved: "Message after Request to join.",
  //     items: [{ title: "…", tags: ["Walk", { text: "Women only", color: "#BE185D" }], when: "Today, 6:30 PM",
  //               distance: "2.1 km", host: "Ayesha", trust: 92, going: 3, size: 6 }] }
  // Leave it out to show the first screenshot, or the app icon.
  // demo: { type: "hours-calculator", item: "…", price: 0, hourlyRate: 0, returnRate: 0, years: 0 },

  // The colours of the app's own screens, used to draw the demo and cards.
  // screen = phone background, surface = card background, text, muted =
  // secondary text, primary = main button, onPrimary = text on it,
  // secondary = big numbers, success = progress bars, line = 1px borders.
  ui: { screen: "#F8FAFC", surface: "#FFFFFF", text: "#0F172A", muted: "#64748B", primary: "#2563EB", onPrimary: "#FFFFFF", secondary: "#F59E0B", success: "#16A34A", line: "#E2E8F0" },
  // Optional: up to 2 cards that float beside the phone. Use real wording
  // from the app. Three kinds:
  //   { type: "card", tag: "Label", aside: "$120", title: "…", big: "5 hours", text: "…",
  //     people: ["A", "B"], footer: "2 going", buttons: ["Main", "Other"] }
  //   { type: "progress", title: "Goal", value: 62, aside: "62%", text: "…" }
  //     (add current and goal, e.g. current: 1240, goal: 2000, and the
  //      hours-calculator's Skip & Save button fills it up)
  //   { type: "notification", title: "…", text: "…", time: "now" }
  // Every field except type and title is optional.
  showcase: [
    // { type: "notification", title: "Welcome", text: "Your first task is ready." },
  ],
  // Optional: up to 4 short steps, shown as "How it works" on the app page.
  howItWorks: [
    // { title: "Sign up", text: "Create an account in a few seconds." },
  ],
  // Put the icon (square PNG or JPG, 512×512 is ideal) in assets/icons/
  // and write its path here. Leave "" to use a letter icon.
  icon: "",
  // "available", "coming-soon", "beta" or "in-development"
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  // Once the app is live, paste its store link, or just its id:
  //   googlePlay: "com.venzora.myapp"   (or the full play.google.com link)
  //   appStore:   "6761335499"          (or the full apps.apple.com link)
  // The buttons then open the store page directly (on a phone, the store
  // app), with the visitor's own store first, and "Coming soon" goes away.
  // Empty = "Coming soon" buttons and a "Get early access" email.
  stores: { googlePlay: "", appStore: "" },
  // While the app is in closed testing on Google Play, its package name, like
  // "com.venzora.myapp". The app's page then shows how to become a tester
  // (set up the group in content/site.js → testers). Remove it, or put the
  // Play link in stores, once the app is public.
  testing: "",
  // Optional: shown in "At a glance". Write "Free" only if nothing is for sale.
  price: "",
  order: 10, // Lower numbers show first
  // Show it on the home page as one of your best apps. Every app is always
  // listed on the "All apps" page.
  featured: false,

  // ── App page ──────────────────────────────────────────────────────────────
  // Start with one sentence AI assistants and search engines can quote:
  // "<App> is a <kind of app> that helps <who> <do what> by <how>."
  // Use the same words as the store listing.
  description: [
    "{app} is a … app that helps … by …",
    "Second paragraph: what makes it good.",
  ],
  features: [
    { title: "Feature one", text: "What it does, in one sentence." },
    { title: "Feature two", text: "What it does, in one sentence." },
    { title: "Feature three", text: "What it does, in one sentence." },
  ],
  // Real screens from the app, shown as a row you can swipe on the app page.
  // The first one also fills the phone on the home page (unless there's a
  // demo). Put them in assets/screenshots/<slug>/: JPEG, about 640px wide.
  // A caption says what the screen shows, in a few words.
  screenshots: [
    // { src: "screenshots/my-app/01.jpg", caption: "Today's plan at a glance" },
  ],

  // Questions people type into Google or ask ChatGPT, answered on the app
  // page (and given to search engines and AI assistants). Write the question
  // the way a person would ask it, and start the answer with a plain yes, no
  // or fact that names the app. 5 to 7 is plenty. Only what's true.
  faq: [
    // { q: "Does {app} work offline?", a: "Yes. {app} keeps everything on your phone, so it works without internet." },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  privacy: {
    effectiveDate: "2026-01-01", // When this policy started (YYYY-MM-DD)
    lastUpdated: "", // Change this date whenever you edit the policy

    // One or two sentences shown in the box at the top of the policy.
    summary: "{app} keeps your data on your device. We don't collect, sell or share it.",

    // Where does the user's data live?
    //   "device" = only on the phone   "cloud" = on your server / Firebase etc.
    //   "both"   = some on the phone, some in the cloud
    storage: "device",

    // Optional: who publishes the app on each store, when it isn't the name
    // in content/site.js (brand), e.g. { appStore: "Other Company LLC" }.
    // The policy then names both publishers.
    // publishers: { googlePlay: "", appStore: "" },

    // Does the user have to create an account?
    // If required is true, a "Delete your account" page is made automatically
    // (Google Play asks for this link).
    account: {
      required: false,
      // inApp: "Open Settings → Account → Delete account.",   // if the app has a delete button
      // deleted: ["Your profile", "Your posts"],               // what gets deleted
      // kept: ["Purchase records, as required by tax law"],    // what you must keep, and why
      // days: 30,                                              // how long deletion takes
    },

    // Every kind of information the app collects. Be honest and complete:
    // this must match what you declare in Play Console "Data safety" and
    // App Store Connect "App Privacy".
    collected: [
      { data: "Example: Email address", why: "To create your account.", where: "On your device" },
    ],

    // What you use the information for, one line each. Leave out to reuse the
    // "why" lines from the list above.
    uses: [
      "To create your account and keep it secure.",
    ],

    // Optional: things you want to say you do NOT collect.
    notCollected: ["Your location", "Your contacts"],

    // Device permissions the app asks for, and why.
    permissions: [
      // { name: "Camera", why: "To take a profile photo." },
    ],

    // Third-party services (ids from content/services.js).
    services: [],

    ads: false, // Does the app show ads?
    analytics: false, // Does it use analytics (Firebase Analytics etc.)?
    tracking: false, // Does it track users across other companies' apps/websites?

    minimumAge: 13, // 13 for most apps, 18 for dating/meetup/gambling-style apps, 0 = all ages (only if it collects nothing)

    // Optional custom text. Leave out to use sensible defaults.
    // retention: "How long you keep data.",
    // security: "How you protect data.",
    // phoneBackup: false, // only if the app keeps its data out of iCloud and Google phone backups
    // serverLocation: "the United States",

    // Optional extra sections, shown after "How we share information".
    extraSections: [
      // { title: "Section title", paragraphs: ["Text…"], list: ["Point one", "Point two"] },
    ],
  },
};
