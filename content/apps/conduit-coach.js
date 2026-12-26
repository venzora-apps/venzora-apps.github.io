// Facts from the app's own project (Desktop/React-Native-Apps/Electrician-Toolkit):
// src/tools.ts, src/maths/, app.json and marketing/play-store-release.md (the Play listing).
// Rules from that project: never "best", "code compliant" or "approved", and don't name the
// electrical code: its name and tables are protected.
export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "Conduit Coach",
  slug: "conduit-coach",
  tagline: "A conduit bending calculator that shows where to mark the pipe, one step at a time.",
  category: "Utilities",
  accent: "#8A6200", // a darker cut of the app's safety yellow, so it reads on white
  theme: { highlight: "#FFC629" }, // the yellow on the app icon

  // ── How the app is shown ──────────────────────────────────────────────────
  pitch: "Know where to mark the pipe.",
  lede: "For electricians and apprentices who want the marks for a bend in seconds, in tape fractions, with no signal.",
  points: [
    "Eight conduit bends, each with its marks and a picture for every step.",
    "Conduit fill, box fill, voltage drop and Ohm's law in the same app.",
    "Every tool is open. No account, no ads and no tracking.",
  ],
  // The app's light theme (src/theme/tokens.ts).
  ui: { screen: "#EBECEE", surface: "#FFFFFF", text: "#17181B", muted: "#5A5F67", primary: "#FFC629", onPrimary: "#17181B", secondary: "#17181B", success: "#2E7D4F", line: "#E3E5E8" },
  showcase: [],
  howItWorks: [
    { title: "Pick the bend", text: "Choose from eight, such as an offset, a 90° stub-up or a saddle." },
    { title: "Type your measurements", text: "Whole inches and fractions, the way your tape reads." },
    { title: "Mark the pipe", text: "The marks show on a drawing of the pipe, to the nearest 1/16 inch." },
    { title: "Follow the steps", text: "Each step has its own picture: where the mark goes and which way the bender faces." },
  ],
  icon: "icons/conduit-coach.png",
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  price: "Free", // no ads, no purchases, no subscription
  stores: { googlePlay: "", appStore: "" },
  // Once the closed test is running with the testers group added in Play Console:
  //   testing: "com.venzora.conduitcoach",
  order: 8,
  featured: false,

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "Conduit Coach is a conduit bending calculator that shows electricians and apprentices where to mark the pipe, then walks through each bend one picture at a time.",
    "It covers eight bends in 1/2, 3/4, 1 and 1 1/4 inch EMT: 90° stub-up, offset, back-to-back, 3-point saddle, 4-point saddle, kicked 90, rolling offset and parallel offsets. You set the take-up cast on your own bender, and choose trade or exact multipliers.",
    "Four wiring tools sit beside the bends: conduit fill, box fill, voltage drop and Ohm's law. Results can be saved to a job with a note, so you can find them again on site.",
    "Everything works with no signal. There's no account, no ads and nothing to buy. Make one test bend with your own bender before a full run: the app helps with the arithmetic, and doesn't replace your local electrical code, your inspector or your training.",
  ],
  features: [
    { title: "Eight conduit bends", text: "90° stub-up, offset, back-to-back, 3-point and 4-point saddles, kicked 90, rolling offset and parallel offsets." },
    { title: "A picture for every step", text: "Where the mark goes, which way the bender faces and how far to bend." },
    { title: "Tape fractions", text: "Answers to the nearest 1/16 inch, not decimals." },
    { title: "Your bender's take-up", text: "Set it for each pipe size, because it differs by maker." },
    { title: "Trade or exact", text: "Use the rounded multipliers printed on benders, or the exact ones." },
    { title: "Conduit fill", text: "How full the pipe is, how many more wires fit and the smallest size that works." },
    { title: "Box fill", text: "The space your wires, grounds, devices and clamps need, in cubic inches." },
    { title: "Voltage drop", text: "Volts lost, percent and the smallest wire inside your limit, in copper or aluminum." },
    { title: "Saved jobs", text: "Keep results together by job, with a note for each one." },
  ],
  faq: [
    { q: "Is there a conduit bending app with no ads?", a: "Yes. Conduit Coach has no ads, no account and nothing to buy. Every bend and every wiring tool is open from the first launch." },
    { q: "Does Conduit Coach work offline?", a: "Yes. Conduit Coach does all of its maths on your phone, so it works with no signal." },
    { q: "Which conduit bends can Conduit Coach calculate?", a: "Conduit Coach covers eight: 90° stub-up, offset, back-to-back 90s, 3-point saddle, 4-point saddle, kicked 90, rolling offset and parallel offsets." },
    { q: "What pipe sizes does Conduit Coach support?", a: "Conduit Coach works with 1/2, 3/4, 1 and 1 1/4 inch EMT." },
    { q: "Does Conduit Coach give answers in fractions?", a: "Yes. Conduit Coach shows marks as tape fractions, to the nearest 1/16 inch." },
    { q: "Can an apprentice use Conduit Coach to learn bending?", a: "Yes. Conduit Coach splits each bend into short steps, and every step has a picture. It isn't a course and has no exam questions." },
    { q: "Does Conduit Coach collect my data?", a: "No. Your jobs, notes and measurements stay on your phone. The app has no account, no analytics and no tracking." },
  ],
  screenshots: [
    { src: "screenshots/conduit-coach/01.jpg", caption: "An offset, with its two marks in tape fractions" },
    { src: "screenshots/conduit-coach/02.jpg", caption: "One step of a bend, with the bender on the mark" },
    { src: "screenshots/conduit-coach/03.jpg", caption: "The bends to pick from" },
    { src: "screenshots/conduit-coach/04.jpg", caption: "Conduit fill, and how many more wires fit" },
    { src: "screenshots/conduit-coach/05.jpg", caption: "Voltage drop compared for four wire sizes" },
    { src: "screenshots/conduit-coach/06.jpg", caption: "The box space your wires and devices need" },
    { src: "screenshots/conduit-coach/07.jpg", caption: "Results saved with the job" },
    { src: "screenshots/conduit-coach/08.jpg", caption: "The dark look, on a 3-point saddle" },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  // The app makes no network requests of its own. The only outside service is the phone's
  // own rating prompt (src/lib/review.ts).
  privacy: {
    effectiveDate: "2026-12-26",
    lastUpdated: "",

    // The iPhone app will be Aivana LLC's.
    publishers: { appStore: "Aivana LLC" },

    summary:
      "{app} collects no personal data. There's no account, no ads, no analytics and no tracking. Your jobs, notes and measurements stay on your phone, and the app sends them nowhere.",

    storage: "device",

    account: { required: false },

    collected: [
      { data: "The measurements you type, your pipe size, your bender's take-up and your answers to the setup questions", why: "To work out your answers, and to show the same numbers next time.", where: "Only on your device" },
      { data: "Jobs you save, with their names and notes", why: "So you can open a result again later.", where: "Only on your device" },
      { data: "The days you opened the app, and how many results you saved", why: "To choose a fair moment to ask for a rating, and not to ask too often.", where: "Only on your device" },
    ],

    uses: [
      "To work out and draw your bends and wiring answers on your phone.",
      "To keep the jobs you save.",
      "To decide when to ask for a rating.",
    ],

    notCollected: [
      "An account, name, email address or phone number",
      "Your location, contacts, photos or files",
      "Advertising IDs, analytics, crash reports or usage tracking",
      "Payment details. There are no purchases or subscriptions.",
    ],

    permissions: [
      { name: "Vibration (Android)", why: "For small touch feedback." },
      { name: "Internet (Android)", why: "Part of the toolkit the app is built with. The app itself sends nothing over the internet." },
    ],

    services: [{ id: "google-play-review" }, { id: "apple-review" }],

    ads: false,
    analytics: false,
    tracking: false,

    minimumAge: 13,

    retention:
      "Your data stays on your device until you delete it. You can delete a saved result or a whole job on the Jobs page. Deleting the app erases everything it has stored. Because we never receive a copy, we can't recover it for you. On Android, your phone's own backup may include app data if you have device backup turned on; that backup belongs to you and we cannot see it.",

    extraSections: [
      {
        title: "Use the numbers with care",
        paragraphs: [
          "{app} helps with arithmetic. It does not replace your local electrical code, your inspector or your training. Make a test bend with your own bender before a full run.",
        ],
      },
    ],
  },
};
