// Facts from the app's own project (Desktop/React-Native-Apps/GLP1-Tracker):
// docs/store/privacy-policy.md (the policy text, Dec 9, 2026), docs/play/data-safety.md
// and docs/play/app-content.md (Play answers and the release build's permissions),
// docs/play/store-listing.md (the listing), docs/M4-WIDGETS.md, src/config.ts and app.json.
// Copy rules from that project: no drug brand names (generic names like tirzepatide
// are fine), never a dose suggestion, no promised results, and the app is always a
// personal log, not a medical device. US dates, no em dashes, no exclamation marks.
export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "GLP-1 Tracker",
  slug: "glp-1-tracker",
  tagline: "A private log for your weekly GLP-1 shots, weight, side effects and food.",
  category: "Health",
  accent: "#1F4F9A", // Harbour blue, the app's default theme (src/theme/palette.ts)
  theme: { highlight: "#E8892F" }, // Harbour's protein orange

  // ── How the app is shown ──────────────────────────────────────────────────
  pitch: "Know when your next shot is due, and where it goes.",
  lede: "For anyone on a weekly GLP-1 medicine. Log the dose you were prescribed and the site you used, and the countdown takes it from there.",
  points: [
    "Log each shot's medication, dose and injection site, and see the site you used least recently.",
    "Track weight, side effects, protein, fiber and water, and share a PDF with your doctor.",
    "No account, no ads and no internet needed. Everything stays on your phone.",
  ],
  // The Harbour theme, light (src/theme/palette.ts).
  ui: { screen: "#F0F3F8", surface: "#FDFDFD", text: "#0A1A33", muted: "#75797F", primary: "#16243C", onPrimary: "#FFFFFF", secondary: "#1F4F9A", success: "#1E963C", line: "#EBEDF1" },
  showcase: [
    // The weigh-in reminder, word for word (src/engine/notificationPlan.ts).
    { type: "notification", title: "Weigh-in", text: "Time for your weekly weigh-in." },
    { type: "card", tag: "Use next", title: "Stomach upper right", text: "Next in the rotation, last used Nov 11." },
  ],
  howItWorks: [
    { title: "Set up your shot", text: "Pick the GLP-1 medicine you take, such as tirzepatide or semaglutide, or add your own. Enter the dose you were prescribed and your shot day." },
    { title: "Log each shot", text: "Record the date, dose and injection site. The body map shows the site you used least recently." },
    { title: "Track the rest", text: "Log weight, side effects, protein, fiber and water against goals you set." },
    { title: "Share with your doctor", text: "Make a one-page PDF of your shots, doses, sites, side effects and weight." },
  ],
  icon: "icons/glp-1-tracker.png",
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  price: "Free", // no ads, no purchases, no subscription
  // Google Play: com.venzora.glp1tracker, not uploaded yet as of 2026-12-23.
  stores: { googlePlay: "", appStore: "" },
  // Once a closed test is running with the testers group added in Play Console:
  //   testing: "com.venzora.glp1tracker",
  // Not before: Play shows "app not available" for a test that isn't running yet.
  order: 7,
  featured: false,

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "GLP-1 Tracker is a shot tracker that helps people on a weekly GLP-1 medicine, such as tirzepatide or semaglutide, keep a simple, private log of their shots, weight, side effects and food, with a countdown to the next shot and reminders on their phone.",
    "Log the date, the medication, the dose you were prescribed and where you injected. The app shows the site you used least recently, so you can rotate calmly, and a quiet check asks before you log a second shot too soon.",
    "Track your weight and see your change over time, note side effects and how strong they felt, and log food, protein, fiber and water against goals you set. The Shots tab can draw an estimated level curve from the shots you log and your medication's published half-life. It is always labeled Estimated, and it is not a blood test.",
    "There's no account, no ads and no tracking, and GLP-1 Tracker works without an internet connection. Everything stays on your phone. It is a personal log, not a medical device: it does not diagnose, treat, cure or prevent any medical condition, it never suggests or calculates a dose, and it doesn't change your treatment.",
  ],
  features: [
    { title: "Shot log", text: "Date, time, medication, dose and injection site, with optional pain, side effects and notes." },
    { title: "Site rotation", text: "A body map shows when you last used each site, and which one is next." },
    { title: "Countdown and reminders", text: "A ring counts down to your next shot. Reminders come from your phone, so they work offline." },
    { title: "A second-shot check", text: "A quiet check asks before you log a second shot too soon." },
    { title: "Weight and progress", text: "Your change over time, your weekly average and how far you are from your goal." },
    { title: "Side effects", text: "Note what you felt and how strong it was." },
    { title: "Protein, fiber and water", text: "Log food from a built-in list of over 200 common foods, against daily goals you set." },
    { title: "Estimated level", text: "A curve drawn from your shots and the medication's published half-life, always labeled Estimated." },
    { title: "Doctor report", text: "A one-page PDF of your shots, doses, sites, side effects and weight, for your next visit." },
    { title: "Progress photos", text: "Add photos that stay in the app on your phone." },
    { title: "App lock", text: "Face ID on iPhone. Fingerprint, face or screen lock on Android." },
    { title: "Backup file", text: "Export your records to a file you keep, and import it on a new phone." },
    { title: "iPhone widget", text: "Your countdown on the Home Screen and Lock Screen." },
    { title: "Light or dark", text: "Light or dark mode, and four color themes." },
  ],
  // Captures from the Android release build with brand-free sample data
  // (marketing/play/raw, Dec 23, 2026).
  screenshots: [
    { src: "screenshots/glp-1-tracker/01.jpg", caption: "A countdown to your next shot" },
    { src: "screenshots/glp-1-tracker/02.jpg", caption: "Log the dose and the site" },
    { src: "screenshots/glp-1-tracker/03.jpg", caption: "An estimated level, clearly labeled" },
    { src: "screenshots/glp-1-tracker/04.jpg", caption: "Your weight over time" },
    { src: "screenshots/glp-1-tracker/05.jpg", caption: "Protein, water and fiber for today" },
    { src: "screenshots/glp-1-tracker/06.jpg", caption: "A PDF report for your doctor" },
  ],
  faq: [
    {
      q: "Is there a GLP-1 tracker app that works without an account?",
      a: "Yes. GLP-1 Tracker needs no account and no internet connection. Everything you log, from shots and doses to weight and food, stays on your phone.",
    },
    {
      q: "Can GLP-1 Tracker remind me when my next shot is due?",
      a: "Yes. Pick your shot day and time, and GLP-1 Tracker reminds you then. Reminders are scheduled on your phone, so they work offline, and the Today screen counts down to your next shot.",
    },
    {
      q: "How do I keep track of my injection sites?",
      a: "GLP-1 Tracker shows a body map with six sites, four on the stomach and one on each thigh, and the date you last used each one. It points to the site you used least recently.",
    },
    {
      q: "Does GLP-1 Tracker tell me what dose to take?",
      a: "No. GLP-1 Tracker never suggests or calculates a dose. You enter the dose you were prescribed. Please ask your prescriber about your dose.",
    },
    {
      q: "What is the estimated level in GLP-1 Tracker?",
      a: "It's a curve drawn from the shots you log and your medication's published half-life, and it's always labeled Estimated. It is not a blood test, your real level differs, and it's never used to suggest a dose.",
    },
    {
      q: "Can I share my GLP-1 shot log with my doctor?",
      a: "Yes. GLP-1 Tracker makes a one-page PDF of your shots, doses, injection sites, side effects and weight for the dates you pick, and you share it the way you choose.",
    },
    {
      q: "Does GLP-1 Tracker collect my health data?",
      a: "No. GLP-1 Tracker sends nothing off your phone. There's no account, server, analytics or ads, and it doesn't connect to Apple Health or Health Connect. Deleting the app deletes its data, so export a backup first if you want to keep it.",
    },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  // Matches docs/store/privacy-policy.md in the app's project and the Play
  // Data safety answer there: no data collected or shared.
  privacy: {
    effectiveDate: "2026-12-23",
    lastUpdated: "",

    summary:
      "{app} keeps everything on your phone. There's no account, no server, no analytics, no ads and no tracking, and we never receive your shots, weight, food, notes or photos.",

    storage: "device",

    account: { required: false },

    collected: [
      { data: "Your shots: date and time, medication, the dose you enter, injection site, and any pain score, side effects or note", why: "To keep your shot log, count down to your next shot and show which site to use next." },
      { data: "Your medication, shot day and the dose changes you record", why: "To plan your schedule and reminders." },
      { data: "Weight entries, goal weight and height", why: "To show your progress and BMI." },
      { data: "Side effects you log, and how strong they felt", why: "To keep a record you can share with your doctor." },
      { data: "Food, protein, fiber and water entries, and your daily goals", why: "To show your daily totals." },
      { data: "Progress photos you choose to add", why: "To keep them next to your progress, in the app's own files." },
      { data: "Settings, such as units, reminders, theme and the app lock", why: "To remember your choices." },
    ],

    uses: [
      "To keep your log, count down to your next shot and show which injection site to use next.",
      "To show your weight, food and water against the goals you set.",
      "To schedule the reminders you turn on, on your phone.",
      "To make a PDF report or a backup file, only when you ask for one.",
    ],

    notCollected: [
      "An account, name, email address or phone number",
      "Your location or contacts",
      "Anything from your microphone. {app} can't use it.",
      "Data from Apple Health or Health Connect. {app} doesn't connect to either.",
      "Advertising IDs, analytics, crash reports or usage tracking",
      "Payment details. There are no purchases or subscriptions.",
    ],

    permissions: [
      { name: "Notifications", why: "For the shot and weigh-in reminders you turn on. They're scheduled on your phone, not sent from a server." },
      { name: "Alarms & reminders (Android)", why: "Optional, so reminders arrive at their exact minute. You turn it on in Settings with **Allow on-time reminders**." },
      { name: "Run at startup (Android)", why: "To plan your reminders again after your phone restarts." },
      { name: "Camera", why: "Only when you choose to take a progress photo. The photo stays in the app on your phone." },
      { name: "Photos", why: "When you add a progress photo from your library, you pick it in your phone's own photo picker, so the app sees only the photos you choose." },
      { name: "Face ID, fingerprint or screen lock", why: "Only if you turn on the app lock. Your phone does the check and tells the app only whether it passed." },
    ],

    services: [],

    ads: false,
    analytics: false,
    tracking: false,

    // For adults who have been prescribed a medication (Play target audience: 18 and over).
    minimumAge: 18,

    security:
      "Your data is kept in {app}'s private storage on your phone, which other apps can't read. For more privacy, turn on the app lock in Settings: Face ID on iPhone, or fingerprint, face or screen lock on Android. Your phone does the checking, and the app never receives, sees or stores your face, fingerprint or screen lock. We also recommend a screen lock on your phone and keeping its software up to date.",

    retention:
      "Your data stays on your phone until you delete it. You can delete any entry in the app, and in Settings, **Erase all data** removes every shot, weight, food entry, photo and setting. Deleting the app does the same. Because we never receive a copy, we can't recover it for you, so make a backup first if you might want it.",

    extraSections: [
      {
        title: "Your health information",
        paragraphs: [
          "The shots, doses, weight, side effects and food you log are about your health, so {app} keeps them on your phone and nowhere else. We never receive them, and the app doesn't read from or write to Apple Health or Health Connect.",
        ],
      },
      {
        title: "Backups and the doctor report",
        paragraphs: [
          "In Settings, **Back up** makes one file with your records (photos aren't included). On the Progress tab, **Doctor report** makes a PDF of your shots, doses, sites, side effects and weight for the dates you pick. Each file is made only when you ask for it.",
          "The app hands the file to your phone's share sheet, and you decide where it goes, such as Files, email or Drive. Once you share it, the app or service you chose handles it under its own rules. **Import a backup** reads a file you pick on your phone, and asks before it replaces anything.",
        ],
      },
      {
        title: "The iPhone widget",
        paragraphs: [
          "If you add the widget, it shows your shot countdown on your Home Screen or Lock Screen, and can show your medication, dose, next injection site and weight change. It reads them from secure storage on your phone, and nothing leaves the device.",
          "Anyone who can see your screen can see the widget. With the Face ID lock on, the widget shows only the countdown and the time, and the details stay in the app.",
        ],
      },
      {
        title: "No internet connection",
        paragraphs: [
          "{app} makes no network requests with your information: there's no account, no server and no cloud sync, and the food list is built in, so everything works offline. On Android, the framework and notification library the app is built with declare internet access, but the app sends nothing.",
          "A few buttons open other apps: **Privacy policy** opens the policy in your browser, **Support** opens your own mail app, and **Rate** opens the store. The store's own rating prompt may also appear, and Apple or Google handle it. What happens next is up to you and that app.",
        ],
      },
      {
        title: "Not medical advice",
        paragraphs: [
          "{app} is a personal log. It is not a medical device and does not diagnose, treat, cure or prevent any medical condition. It doesn't give medical advice, never suggests or calculates a dose, and doesn't change your treatment.",
          "The estimated level is a model drawn from the shots you log and the medication's published half-life. It is not a measurement, and your real level differs. Talk to your doctor before making medical decisions.",
        ],
      },
    ],
  },
};
