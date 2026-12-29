// Facts from the app's own project (Desktop/Work/React-Native-Apps/Watch-Accuracy-Checker): docs/PLAN.md, marketing/play-store-release.md
// and src/app/privacy.tsx, which says the same as the policy below. Change both, and the date in both.
export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "Ticktrue",
  slug: "ticktrue",
  tagline: "Lay your watch against the phone, and see how many seconds a day it gains or loses.",
  category: "Utilities",
  accent: "#8A5A14",
  theme: { highlight: "#33271E" },

  // ── How the app is shown ──────────────────────────────────────────────────
  pitch: "Is your watch fast or slow?",
  lede: "For people who love mechanical watches.",
  points: [
    "Lay your watch against the phone. It listens to the ticking and counts what it gains or loses in a day.",
    "One large number with what it means, and an honest answer when it can't hear the watch.",
    "Works offline. No account, no ads, nothing locked. The sound is never saved.",
  ],
  ui: { screen: "#33271E", surface: "#4F3D30", text: "#FFF8EE", muted: "#E3D7C9", primary: "#FBEFDD", onPrimary: "#2A1D12", secondary: "#F0C27A", success: "#A6DBA4", line: "#5C4A3C" },
  showcase: [],
  howItWorks: [
    { title: "Take a photo", text: "Of your watch, so you see at once which one is which. You can skip this." },
    { title: "Put it against the phone", text: "The crown touches the middle of the lower edge, in a quiet room." },
    { title: "Let it listen", text: "Usually about a minute. It stops by itself when it is sure." },
    { title: "Read one number", text: "+4.8 means that your watch gains 4.8 seconds in a day." },
  ],
  icon: "icons/ticktrue.png",
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  stores: { googlePlay: "", appStore: "" },
  price: "Free",
  order: 16,
  featured: false,

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "Ticktrue is a timegrapher app that helps people with mechanical watches find out how well their watch keeps time by listening to the ticking.",
    "Lay the watch against the lower edge of your phone. After a short while you see how many seconds it gains or loses in a day, how sure the app is, and whether that is very good, normal, or something for a watchmaker. When the room is too loud or the watch too quiet, the app says so instead of showing a made-up number.",
    "Every watch with a second hand can also be checked by eye, with three taps today and three tomorrow. There is no account, nothing leaves your phone, and the app is free.",
  ],
  features: [
    { title: "One clear number", text: "Seconds a day, with what it means: very good, normal, too slow or too fast." },
    { title: "Honest", text: "It shows a number only when it is sure, and always says how far off it could be." },
    { title: "By eye", text: "Tap when the second hand is on 12, 3 and 6. Do it again a day later. Works for quartz watches too." },
    { title: "Tick and tock", text: "See how many times your watch beats in an hour, and how even it is." },
    { title: "When to set it again", text: "It says how far off your watch is after a week, and in how many days it is a minute off." },
    { title: "Every check kept", text: "A chart shows how a watch changes over the months." },
    { title: "Set the time", text: "A countdown says which time to set and when to push the crown in." },
    { title: "Your own photos", text: "A photo of each watch fills the page. It stays on your phone." },
    { title: "Reminders", text: "Once a month, or for the second look by eye. Only if you switch them on." },
    { title: "Private", text: "The microphone is on only while you listen. The sound is never saved." },
  ],
  screenshots: [
    { src: "screenshots/ticktrue/01.jpg", caption: "One number, and what it means" },
    { src: "screenshots/ticktrue/02.jpg", caption: "Listening to the watch" },
    { src: "screenshots/ticktrue/03.jpg", caption: "Your own watch fills the page" },
    { src: "screenshots/ticktrue/04.jpg", caption: "Check it by eye" },
    { src: "screenshots/ticktrue/05.jpg", caption: "Set the time to the second" },
  ],

  faq: [
    { q: "Can a phone really measure how accurate a watch is?", a: "Often, yes. A mechanical watch ticks 5 to 10 times a second, and over a minute those ticks show its speed very exactly. The microphone has to hear them, so a quiet room helps, and some watches are too quiet for a phone. {app} tells you when it can't hear yours." },
    { q: "What is a timegrapher?", a: "A machine that listens to a watch and shows how fast it runs. {app} does the main part of that with the microphone of your phone: seconds a day, beats an hour, and how even tick and tock are. It does not measure amplitude." },
    { q: "How many seconds a day are normal for an automatic watch?", a: "Many good automatic watches stay between −35 and +45 seconds a day, which is what Seiko promises for its usual ones. The Swiss office COSC asks −4 to +6 seconds a day of the best movements." },
    { q: "Does {app} work with quartz watches?", a: "By eye, yes. Tap when the second hand is on 12, 3 and 6, and do the same some days later. Listening is only for mechanical watches." },
    { q: "Does {app} record or save the sound?", a: "No. The sound is turned into a curve of how loud it is, and forgotten at once. Nothing is saved or sent, and the Android app has no internet permission at all." },
    { q: "Is there a free timegrapher app without ads?", a: "Yes. {app} is free, has no ads and nothing to buy inside the app. No part of it is locked." },
    { q: "Why do I get a different number each time?", a: "A watch runs a little faster or slower when it lies another way, when it is cold, or when it is not fully wound. Compare checks where the watch lies the same way." },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  // Matches Ticktrue 1.0.0: modules/watch-ear (what is heard and what is kept), src/data/ (photos.ts, remind.ts), app.json (permissions). The app makes no network requests.
  privacy: {
    effectiveDate: "2026-12-30",
    lastUpdated: "2026-12-30",

    // The iPhone app is Aivana LLC's.
    publishers: { appStore: "Aivana LLC" },

    summary:
      "{app} works without a connection. It listens to your watch, and the sound never leaves the phone. It isn't even saved. We receive nothing, so we can't see, sell or share it.",
    storage: "device",
    phoneBackup: false, // iPhone backups hold the watches, Google's don't: said in "Phone backups" below
    account: { required: false },

    collected: [
      { data: "What the microphone hears, while the page “Listen” is open", why: "To work out how your watch runs.", where: "Turned into a curve of how loud it is, in your phone's memory. The sound is forgotten at once, the curve when you close the page" },
      { data: "Your watches: the names you type, and the results you keep", why: "To show you how each watch runs and how it changes.", where: "Only on your device" },
      { data: "Photos of your watches, if you take or choose one", why: "To show you at once which watch is which.", where: "Only on your device. The app sees only the photo you take or choose, and keeps the part around the watch" },
      { data: "Your settings, and how exact your phone's clock for sound is", why: "To remember your choices and to correct the results.", where: "Only on your device" },
    ],
    uses: [
      "To count the ticks of your watch and compare them with your phone's clock.",
      "To show the results you kept, with their dates.",
    ],
    notCollected: [
      "The sound itself. It is never saved and never sent",
      "An account, name, email address or phone number",
      "Other photos on your phone, your contacts, or where you are",
      "Advertising IDs, analytics, crash reports or usage tracking",
    ],
    permissions: [
      { name: "Microphone", why: "To hear the ticking of your watch, only while the page “Listen” is open in front of you. You can say no and still check your watches by eye." },
      { name: "Camera", why: "Only when you tap “Take a photo”. You can say no, choose a photo you already have, or use no photo at all." },
      { name: "Notifications", why: "Only if you switch on a reminder. Your phone keeps the reminders itself, and nothing goes online for them." },
      { name: "Storage (Android 9 and older)", why: "These versions need it to open the camera. The app reads nothing else with it." },
      { name: "Vibration (Android)", why: "For small touch feedback, and to tap every second when you set a watch." },
    ],
    services: [],
    ads: false,
    analytics: false,
    tracking: false,
    minimumAge: 13,

    retention:
      "Your watches and results stay on your phone until you delete them, or remove the app. Because we never receive a copy, we can't recover anything for you. You can save a copy as a file yourself.",

    security:
      "Your watches are in the app's own private storage, which other apps can't read. A copy you save goes where you choose, and is not locked with a password. It holds the photos of your watches, and no sound.",

    extraSections: [
      {
        title: "When something leaves your phone",
        paragraphs: ["Only when you save a copy of your watches yourself. It goes where you choose."],
      },
      {
        title: "Phone backups",
        paragraphs: ["If you back up your iPhone with iCloud or a computer, that backup holds your watches in {app} too. On Android the app is left out of Google's phone backup, so use “Save a copy” for a second one."],
      },
    ],
  },
};
