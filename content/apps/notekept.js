// Facts from the app's own project (Desktop/React-Native-Apps/Custody-Log): docs/SPEC.md, marketing/play-store-release.md
// and src/app/privacy.tsx, which says the same as the policy below. Change both, and the date in both.
// Never write "court-approved", "admissible", "evidence" or "proof" here. The app makes no legal promises.
export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "Notekept",
  slug: "notekept",
  tagline: "A private, dated journal of your child's care, with a clear PDF for your lawyer.",
  category: "Utilities",
  accent: "#5C4A12", // a dark ochre that goes with the legal-pad yellow and can be read on white
  theme: { highlight: "#FFDC55" }, // the yellow of the pad and the app icon

  // ── How the app is shown ──────────────────────────────────────────────────
  pitch: "Write it down while it's fresh.",
  lede: "For separated parents whose lawyer said to write everything down.",
  points: [
    "Dated notes and photos about your child's care, in under a minute.",
    "Turns them into a clear, numbered PDF you can hand to your lawyer.",
    "Everything stays on your phone. No account, no ads, no cost.",
  ],
  ui: { screen: "#F2F1ED", surface: "#FDFCFA", text: "#26241F", muted: "#5F5B52", primary: "#26241F", onPrimary: "#FDFCFA", secondary: "#FFDC55", success: "#3E6B4F", line: "#DEDBD3" },
  showcase: [],
  howItWorks: [
    { title: "Write what happened", text: "In your own words, with the date, the time and which child." },
    { title: "Add what you have", text: "Photos, screenshots and files. The originals are kept as they are." },
    { title: "Keep a backup", text: "One file, locked with a password you choose, saved where you want." },
    { title: "Make the PDF", text: "Pick the dates and types, look at it first, then share it." },
  ],
  icon: "icons/notekept.png",
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  stores: { googlePlay: "", appStore: "" },
  // In closed testing on Google Play: the package name (see testers in content/site.js).
  testing: "com.venzora.notekept",
  price: "Free",
  order: 12,
  featured: false,

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "Notekept is a private custody journal that helps separated parents keep a dated record of their child's care by saving notes and photos on their phone and turning them into a clear PDF.",
    "Write an entry when something happens: a late pickup, a call, a school meeting, a good afternoon. Months later you have a numbered record in order, instead of loose messages and photos.",
    "It is your own record. The other parent doesn't join it and isn't told about it. Notekept is completely free, works fully offline and has no account. It is not legal advice.",
  ],
  features: [
    { title: "Quick entries", text: "What happened, when, which child and what kind of entry. Your draft is saved if you stop halfway." },
    { title: "Photos and files", text: "Add pictures, screenshots and documents to any entry." },
    { title: "History that stays", text: "Change an entry and the earlier version is kept. Delete one and a line stays to say so." },
    { title: "Find anything", text: "Search your words, or filter by date, child and type." },
    { title: "A PDF you can hand over", text: "Numbered entries, photos with matching numbers and page numbers, with a preview first." },
    { title: "Its own passcode", text: "Separate from your phone's, with Face ID or fingerprint if you want it." },
    { title: "Backups you hold", text: "One file with a password. Restore it on a new phone, iPhone or Android." },
    { title: "Never locked in", text: "Make a plain copy that opens on any computer without the app." },
  ],
  screenshots: [
    { src: "screenshots/notekept/01.jpg", caption: "The record, newest first" },
    { src: "screenshots/notekept/02.jpg", caption: "Writing an entry" },
    { src: "screenshots/notekept/03.jpg", caption: "One entry with its photo" },
    { src: "screenshots/notekept/04.jpg", caption: "Choosing what goes in the PDF" },
    { src: "screenshots/notekept/05.jpg", caption: "Dark mode" },
  ],

  faq: [
    { q: "Is there a free app to keep a custody journal?", a: "Yes. {app} is completely free, with nothing to buy inside the app and no limit on entries." },
    { q: "Does the other parent know I use {app}?", a: "{app} never tells anyone. There is no account and no shared calendar, and the other parent doesn't join. The app's name and icon can still be seen on your phone, so set a passcode in the app and keep your phone's own lock on." },
    { q: "Will a court accept my {app} record?", a: "That is up to the court, so {app} makes no promise about it. It keeps your notes dated, in order and easy to read. Ask your lawyer how they would like to receive them." },
    { q: "Does {app} work offline?", a: "Yes. Everything is saved on your phone and nothing needs the internet." },
    { q: "What happens if I lose my phone?", a: "The record is only on your phone, so it is lost with the phone unless you made a backup. {app} saves one file, locked with a password, that you keep somewhere else and can restore on a new iPhone or Android phone. We have no copy." },
    { q: "Can I get my record out of {app}?", a: "Yes. Besides the PDF, you can make a plain copy with your entries as text and as a spreadsheet, and your original photos. It opens on any computer." },
    { q: "Can someone see that I visited this page?", a: "They can if they use the same browser, because it is in the browser's history. If that worries you, delete this visit from the history or use a private window." },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  // Matches Notekept 1.0.0: src/data/ (what is saved), app.json (permissions). The app makes no network requests.
  privacy: {
    effectiveDate: "2026-12-27",
    lastUpdated: "2026-12-27",

    // The iPhone app is Aivana LLC's.
    publishers: { appStore: "Aivana LLC" },

    summary:
      "{app} works without a connection. What you write, and every photo and file you add, is saved only on your phone. We never receive it, so we can't see it, sell it or share it.",
    storage: "device",
    phoneBackup: false, // the record is left out of iCloud and Google phone backups
    account: { required: false },

    collected: [
      { data: "Your entries: the words, the type, the date and time, an amount if you add one, and the earlier versions", why: "To keep your record and its history.", where: "Only on your device" },
      { data: "The names you type for your children, and your own name and a case number if you add them", why: "To say who an entry is about, and for the first page of the PDF.", where: "Only on your device" },
      { data: "The photos and files you choose, exactly as they are. An original photo can carry the place it was taken", why: "To keep them with the entry they belong to.", where: "Only on your device" },
      { data: "Your settings, and a scrambled form of your passcode and recovery code. The codes themselves are never saved", why: "To remember your choices and keep other people out.", where: "Only on your device" },
    ],
    uses: [
      "To show, search and filter your record.",
      "To make the PDF, the backup and the plain copy when you ask for them.",
      "To lock the app, if you set a passcode.",
    ],
    notCollected: [
      "An account, email address or phone number",
      "Where you are, or your contacts",
      "Advertising IDs, analytics, crash reports or usage tracking",
    ],
    permissions: [
      { name: "Camera", why: "Only when you take a photo for an entry." },
      { name: "Face ID or fingerprint", why: "Only if you turn it on. Your phone checks it and tells the app yes or no. The app never sees your face or finger." },
      { name: "Vibration (Android)", why: "For small touch feedback." },
    ],
    services: [],
    ads: false,
    analytics: false,
    tracking: false,
    minimumAge: 18,

    retention:
      "Your record stays on your device until you delete it. Deleting an entry removes its words, photos and earlier versions, and one line stays with its number and when it was deleted. In Settings, **Erase everything** removes the whole record. Deleting the app does the same. Because we never receive a copy, we can't recover it for you.",

    security:
      "Your record is kept in {app}'s private storage on your device, which other apps can't read. You can set a passcode for the app itself, but your phone's own lock is what protects the files underneath, so keep that on too. The record is left out of iCloud and Google phone backups, so the backup file you make yourself is the only second copy.",

    extraSections: [
      {
        title: "When something leaves your phone",
        paragraphs: ["Only when you save or share a PDF, a backup or a copy yourself. It goes where you choose, and from then on it is in your hands."],
        list: [
          "Photos in the PDF don't carry the place they were taken. The backup and the copy hold the original photos, which can.",
          "A backup is locked with the password you give it. A PDF and a copy are not locked.",
          "The record is left out of iCloud and Google phone backups.",
        ],
      },
      {
        title: "Photos and files",
        paragraphs: ["You choose photos and files in your phone's own window. {app} sees only the ones you pick."],
      },
      {
        title: "What people write about children",
        paragraphs: ["{app} is made for adults. What a parent writes about a child stays on the parent's phone, like everything else, and we never receive it."],
      },
      {
        title: "Not legal advice",
        paragraphs: ["{app} helps you write things down and hand them over. It is not a lawyer, and it can't tell you what a court will accept. Dates and times come from your phone's clock and from what you type."],
      },
    ],
  },
};
