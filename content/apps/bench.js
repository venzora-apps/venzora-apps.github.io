// Facts from the app's own project (Desktop/Work/React-Native-Apps/Playing-Time): docs/PLAN.md, marketing/play-store-release.md
// and src/app/privacy.tsx, which says the same as the policy below. Change both, and the date in both.
export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "Bench",
  slug: "bench",
  tagline: "Say who came. Your phone tells you who goes on, who comes off, and when.",
  category: "Sports",
  accent: "#131316",
  theme: { highlight: "#86E3AE" },

  // ── How the app is shown ──────────────────────────────────────────────────
  pitch: "The same minutes for everybody.",
  lede: "For coaches of youth teams who want to watch the game, and not the clock.",
  points: [
    "The plan is made before you start, and everybody plays the same time.",
    "When it is time to change, your phone whistles and shows who goes on and who comes off.",
    "Works offline. No account, no ads, nothing locked.",
  ],
  ui: { screen: "#0F0F11", surface: "#1C1C1F", text: "#FFFFFF", muted: "#A7A7AD", primary: "#D7263D", onPrimary: "#FFFFFF", secondary: "#86E3AE", success: "#86E3AE", line: "#2C2C30" },
  showcase: [],
  howItWorks: [
    { title: "Say who came", text: "Type your team once. Before a game, tap who is missing." },
    { title: "Press start", text: "The app has planned all changes, so that everybody plays the same minutes." },
    { title: "Change when it whistles", text: "Red comes off, green goes on. One press when they have changed." },
    { title: "See the minutes", text: "Send them to the parents, save a PDF, and see who starts next time." },
  ],
  icon: "icons/bench.png",
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  stores: { googlePlay: "", appStore: "" },
  price: "Free",
  order: 20,
  featured: false,

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "Bench is a playing time app that helps coaches of youth teams give every player the same minutes by planning all substitutions and calling each one on time.",
    "You say who came and press start. A big clock counts down to the next change. When it is time, the phone whistles and turns into a board: red comes off, green goes on, one press for all. If you press late, the minutes are still right. If somebody comes late, is hurt or has to leave, the plan is made new and stays fair.",
    "Everything works offline and stays on your phone. There is no account, and the app is free. It is made for adults who coach, and a first name or a nickname is enough for each player.",
  ],
  features: [
    { title: "A fair plan", text: "All changes are planned before the game. You see how long everybody will play." },
    { title: "A board for the change", text: "Red comes off, green goes on, with names and numbers. One press when they have changed." },
    { title: "A whistle on time", text: "Also when your phone is locked, with the names in the message." },
    { title: "Made for real games", text: "Somebody came late, is hurt or leaves, extra time, another goalkeeper, a change pressed too late. And Undo." },
    { title: "Minutes for everybody", text: "One list after the game. Send it to the parents with or without names, or save it as a PDF." },
    { title: "Stats", text: "Who has played more and who less this season, and who starts next time." },
    { title: "Calendar", text: "Games and practices with the place and the time, and a reminder if you want one." },
    { title: "Several sports", text: "Soccer, indoor soccer, basketball, ice hockey, field hockey, or another sport with your own numbers." },
  ],
  screenshots: [
    { src: "screenshots/bench/01.jpg", caption: "Who goes on, who comes off" },
    { src: "screenshots/bench/02.jpg", caption: "The time until the next change" },
    { src: "screenshots/bench/03.jpg", caption: "How long everybody plays" },
    { src: "screenshots/bench/04.jpg", caption: "Minutes after the game" },
    { src: "screenshots/bench/05.jpg", caption: "Stats for the season" },
  ],

  faq: [
    { q: "Is there a free playing time app without ads?", a: "Yes. {app} is free, has no ads and nothing to buy inside the app. Your teams and games are never locked." },
    { q: "Does {app} work offline?", a: "Yes. The plan, the whistle and the PDF are made on your phone, and nothing needs the internet. It works on a field without a signal too." },
    { q: "Does it whistle when my phone is locked?", a: "Yes, if you allow notifications. The message has the names of who goes on and who comes off." },
    { q: "What if I press too late?", a: "The minutes stay right. You can say that they changed earlier, and the next changes move with it." },
    { q: "Which sports can I use {app} for?", a: "Soccer, indoor soccer, basketball, ice hockey and field hockey. You can also set up another sport with your own number of players and minutes. Baseball and softball count innings, so they are not in the app." },
    { q: "Who can see the names of my players?", a: "Only you. The names stay on your phone, and we never receive them. A first name or a nickname is enough." },
    { q: "What happens to my team if I change my phone?", a: "Use Save a copy in Settings. It makes one file with your teams and games, and you can bring it back on the new phone. We have no copy." },
  ],

  // ── Privacy policy ────────────────────────────────────────────────────────
  // Matches Bench 1.0.0: src/data/ (what is saved), app.json (permissions). The app makes no network requests.
  privacy: {
    effectiveDate: "2027-01-01",
    lastUpdated: "2027-01-01",

    // The iPhone app is Aivana LLC's.
    publishers: { appStore: "Aivana LLC" },

    summary:
      "{app} works without a connection. The names and games are saved only on your phone. We never receive them, so we can't see, sell or share them.",
    storage: "device",
    phoneBackup: false, // iPhone backups hold it, Google's don't: said in "Phone backups" below
    account: { required: false },

    collected: [
      { data: "Your teams: the names you type, shirt numbers, where somebody likes to play, and who came to a game", why: "To plan who plays when.", where: "Only on your device" },
      { data: "Your games: minutes, goals, the other team, and the day and place you type", why: "To show the minutes, the stats and the calendar.", where: "Only on your device" },
      { data: "Your settings, like the whistle", why: "To remember your choices.", where: "Only on your device" },
    ],
    uses: [
      "To share out the minutes and call each change on time.",
      "To make the message for the parents, a PDF, or a copy of everything, when you ask for it.",
    ],
    notCollected: [
      "An account, name, email address or phone number",
      "A birthday, a photo or an address of a player: {app} never asks for them",
      "Where you are, or your contacts",
      "Sound, photos or anything from the camera",
      "Advertising IDs, analytics, crash reports or usage tracking",
    ],
    permissions: [
      { name: "Notifications", why: "For the whistle on the locked phone and the reminder before a game. They are set on the phone itself and come from no server." },
      { name: "Exact alarms (Android)", why: "So that the whistle comes at the right minute when the phone is locked." },
      { name: "Start with the phone (Android)", why: "So that planned whistles and reminders are still there after the phone was switched off." },
      { name: "Vibration (Android)", why: "For the phone in your pocket, and for small touch feedback." },
    ],
    services: [],
    ads: false,
    analytics: false,
    tracking: false,
    minimumAge: 18,

    retention:
      "Your teams and games stay on your device until you delete them. You can delete a player, a game or a whole team whenever you want. Deleting the app removes everything. Because we never receive a copy, we can't recover it for you.",

    security:
      "Your teams are kept in {app}'s private storage on your device, which other apps can't read. Your phone's own lock protects them.",

    extraSections: [
      {
        title: "Children",
        paragraphs: ["{app} is made for adults who coach a team. It is not made for children, and it collects nothing from anyone. A first name or a nickname is enough for each player."],
      },
      {
        title: "When something leaves your phone",
        paragraphs: ["Only when you send a message to the parents, save a PDF, or save a copy yourself. It goes where you choose, and from then on it is in your hands. The message has no names in it unless you choose that. The copy is not locked with a password."],
      },
      {
        title: "Phone backups",
        paragraphs: ["If you back up your iPhone with iCloud or a computer, that backup holds your teams too, and only you can open it. On Android your teams are left out of Google's phone backup, so use **Save a copy** for a second one."],
      },
      {
        title: "Saying the names out loud",
        paragraphs: ["If you turn on \"Say the names\", your phone's own voice reads them. {app} doesn't listen and has no access to the microphone. On Android you choose that voice in your phone's settings, and its maker has its own privacy policy."],
      },
    ],
  },
};
