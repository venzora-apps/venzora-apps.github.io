// Facts from the app's own project (Desktop/Work/React-Native-Apps/Quilt-Calculator): docs/PLAN.md, docs/SOURCES.md, marketing/play-store-release.md
// and src/app/privacy.tsx, which says the same as the policy below. Change both, and the date in both.
export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "Quilt",
  slug: "quilt",
  tagline: "Type how big your quilt is. Get the fabric, the cuts and every sewing step.",
  category: "Utilities",
  accent: "#1F6B52",
  theme: { highlight: "#D59B33" },

  // ── How the app is shown ──────────────────────────────────────────────────
  pitch: "Make your own quilt.",
  lede: "For people who sew, and for those who never made a quilt before.",
  points: [
    "Type a size, choose a pattern, and see how much fabric to buy.",
    "See how to make it, from the folded fabric to the last stitch, or look at the numbers only.",
    "Works offline. No account, no ads, nothing locked.",
  ],
  ui: { screen: "#F5F5F5", surface: "#FFFFFF", text: "#111111", muted: "#5F5F5F", primary: "#1F6B52", onPrimary: "#FFFFFF", secondary: "#D59B33", success: "#1F6B52", line: "#E2E2E2" },
  showcase: [],
  howItWorks: [
    { title: "Type the size", text: "Baby, sofa, twin, queen or king. Or your own measurements." },
    { title: "Choose a pattern", text: "Star, squares, nine patch, pinwheel or rail fence, with the fabrics and the border you like." },
    { title: "Buy the fabric", text: "Every fabric in yards or metres, rounded up to what a shop cuts, with a list to tick." },
    { title: "Make it part by part", text: "Cut, sew the blocks, join them, and bind the edge. It goes on where you stopped." },
  ],
  icon: "icons/quilt.png",
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  stores: { googlePlay: "", appStore: "" },
  price: "Free",
  order: 18,
  featured: false,

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "Quilt is a quilting calculator that helps people make their own quilt by turning one size into the fabric to buy, the pieces to cut and a guide for the whole work.",
    "Most quilt calculators stop at the yardage. Quilt goes on from there: how to fold the fabric, where to cut, how to sew each block, and how to bind the edge. One step at a time, with a picture that shows the movement. Your phone can read it out loud while your hands are busy.",
    "Everything works offline and stays on your phone. There is no account, and the app is free.",
  ],
  features: [
    { title: "Fabric that is enough", text: "Every piece is laid out on the real width of the fabric, and the result is rounded up to what a shop cuts." },
    { title: "See the cuts first", text: "Tap a fabric to see how all its pieces lie on it, before you cut anything." },
    { title: "A guide for the whole work", text: "Up to eleven parts, from the folded fabric to the last stitch. Close the app, and it goes on where you stopped." },
    { title: "Few presses", text: "Once for each kind of cut, not once for each piece." },
    { title: "Only the numbers", text: "Sewn before? All lengths stand on one page. Tap one to see how it is done." },
    { title: "Read out loud", text: "Hear the next step while your hands are busy." },
    { title: "Five patterns", text: "Star, squares, nine patch, pinwheel and rail fence, in the fabrics you choose." },
    { title: "Ten small calculators", text: "Backing, binding, border, batting, half-square triangles, flying geese, setting triangles, and more." },
    { title: "Inches or centimetres", text: "¼ in seams or 0.75 cm seams, with round block sizes for each ruler. A quilt keeps the ruler it was begun with." },
  ],
  screenshots: [
    { src: "screenshots/quilt/01.jpg", caption: "Your quilt, and the fabric it needs" },
    { src: "screenshots/quilt/02.jpg", caption: "It shows you every step" },
    { src: "screenshots/quilt/03.jpg", caption: "How the pieces lie on the fabric" },
    { src: "screenshots/quilt/04.jpg", caption: "The whole work, part by part" },
    { src: "screenshots/quilt/05.jpg", caption: "Ten small calculators" },
  ],

  faq: [
    { q: "Is there a free quilt calculator without ads?", a: "Yes. {app} is free, has no ads and nothing to buy inside the app. Your quilts are never locked." },
    { q: "Does {app} work offline?", a: "Yes. The sums happen on your phone and nothing needs the internet, so it works in a fabric shop without a signal too." },
    { q: "Can a beginner use {app}?", a: "Yes. The guide begins with ironing and folding the fabric and ends with the last stitch. Every page is one thing to do, with a picture. Start with a baby size and the pattern Squares." },
    { q: "Are the seams included in the numbers?", a: "Yes. Every length to cut has the seam on each side: ¼ in, or 0.75 cm if you measure in centimetres." },
    { q: "Why is my quilt not exactly the size I typed?", a: "{app} uses whole blocks. It takes the number of blocks that comes closest and shows you the real size. Another block size or border brings it closer." },
    { q: "Does {app} work with centimetres and metres?", a: "Yes. Choose centimetres for your ruler and metres for your shop. Blocks and seams then get round metric sizes." },
    { q: "What happens to my quilts if I change my phone?", a: "Use Save a copy in Settings. It makes one file with your quilts, and you can bring it back on the new phone. We have no copy." },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  // Matches Quilt 1.0.0: src/data/ (what is saved), app.json (permissions). The app makes no network requests.
  privacy: {
    effectiveDate: "2026-12-31",
    lastUpdated: "2026-12-31",

    // The iPhone app is Aivana LLC's.
    publishers: { appStore: "Aivana LLC" },

    summary:
      "{app} works without a connection. Your quilts are saved only on your phone. We never receive them, so we can't see, sell or share them.",
    storage: "device",
    phoneBackup: false, // iPhone backups hold it, Google's don't: said in "Phone backups" below
    account: { required: false },

    collected: [
      { data: "Your quilts: their names, the sizes and fabrics you choose, what you ticked and how far you are with the work", why: "To count the fabric and the cuts, and to go on where you stopped.", where: "Only on your device" },
      { data: "Your settings, like inches or centimetres", why: "To remember your choices.", where: "Only on your device" },
    ],
    uses: [
      "To work out the fabric, the pieces to cut and the steps.",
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
      "Your quilts stay on your device until you delete them. You can delete a quilt whenever you want. Deleting the app removes everything. Because we never receive a copy, we can't recover it for you.",

    security:
      "Your quilts are kept in {app}'s private storage on your device, which other apps can't read. Your phone's own lock protects them.",

    extraSections: [
      {
        title: "When something leaves your phone",
        paragraphs: ["Only when you share or print a page, or save a copy yourself. It goes where you choose, and from then on it is in your hands. The copy is not locked with a password."],
      },
      {
        title: "Phone backups",
        paragraphs: ["If you back up your iPhone with iCloud or a computer, that backup holds your quilts too, and only you can open it. On Android your quilts are left out of Google's phone backup, so use **Save a copy** for a second one."],
      },
      {
        title: "Reading out loud",
        paragraphs: ["Your phone's own voice reads the steps. {app} doesn't listen and has no access to the microphone. On Android you choose that voice in your phone's settings, and its maker has its own privacy policy."],
      },
    ],
  },
};
