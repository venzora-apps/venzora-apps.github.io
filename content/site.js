// ─────────────────────────────────────────────────────────────────────────────
//  Your details. These appear on every page and in every privacy policy.
//  After changing anything, run:  npm run build
// ─────────────────────────────────────────────────────────────────────────────

export default {
  // The web address the site lives at. For GitHub Pages this is
  // https://<your-github-username>.github.io  (no slash at the end).
  url: "https://venzora-apps.github.io",

  // The name you publish under: the site's name, and the developer named in
  // every privacy policy. Use exactly the name on your Play Store account.
  brand: "Venzora",

  // You, the person behind it. Shown in the "Made by" section, because people
  // trust apps more when they can see who made them.
  developer: "Saleem Ishaq",

  // The email people (and Google / Apple reviewers) can reach you at.
  // Every privacy policy and support button uses this.
  email: "saleem.machlovi@gmail.com",

  // The "Write to me" box. Clicking your email address or Contact opens a
  // small form; messages arrive in your inbox through FormSubmit (free, no
  // account: formsubmit.co). The first message sends you an "Activate Form"
  // email: click it once. FormSubmit then emails you a random string; put it
  // in place of your address at the end of this link so the address isn't in
  // the form. Set it to "" to turn the box off: email links then open the
  // visitor's own email app instead.
  contactForm: "https://formsubmit.co/ajax/saleem.machlovi@gmail.com",

  // ── Testers (Google Play closed testing) ──────────────────────────────────
  // While an app is in closed testing, only people on its testers list can
  // install it. One Google Group can be that list for all your apps:
  //   1. groups.google.com → Create group. Set "Who can join group" to
  //      "Anyone can join", and "Who can see members" to "Group managers",
  //      so testers can't see each other's email addresses.
  //   2. Play Console → the app → Test and release → Testing → Closed testing
  //      → Testers → Google Groups: add the group's email
  //      (name@googlegroups.com). Do this for each app.
  //   3. Paste the group's link below, and give each app in testing its
  //      package name in its own file:  testing: "com.venzora.myapp"
  // Each app's page then shows the steps (join the group, become a tester,
  // install), and /test/ lists every app open for testers: that's the one
  // link to share. Leave group "" to hide all of it.
  testers: {
    // The group's link, like https://groups.google.com/g/venzora-testers
    // (its email, venzora-testers@googlegroups.com, works too).
    group: "https://groups.google.com/g/venzora-app-testers",
    // Shown under the steps. {app} is the app's name. **bold** works.
    ask: "**Please keep {app} for at least 14 days.** Google needs 12 testers for 14 days in a row before a new app can go public, so every tester counts.",
  },

  // ── Home page ─────────────────────────────────────────────────────────────
  // The kinds of apps you make. Each kind that has at least one app becomes a
  // coloured sticker in the big heading, linking to its apps on "All apps".
  // A kind with no apps yet is listed under "on the way" instead, and moves
  // into the heading by itself once you add an app with that category.
  //   name:  must match the category written in an app's file
  //          (SpendSense says category: "Finance").
  //   word:  how it reads in the heading.
  //   icon:  moon, heart, coin, people, tools, book, leaf, spark, wave, plane, sport, game or sleep.
  //   color: the sticker's colour. Text on it turns dark or white by itself.
  categories: [
    { name: "Faith", word: "faith", icon: "moon", color: "#0E9384" },
    { name: "Health", word: "health", icon: "heart", color: "#E8475F" },
    { name: "Sleep", word: "sleep", icon: "sleep", color: "#272D6E" },
    { name: "Finance", word: "money", icon: "coin", color: "#7C5CFC" },
    { name: "Social", word: "friends", icon: "people", color: "#2563EB" },
    { name: "Outdoors", word: "fishing trips", icon: "wave", color: "#2F8F5B" },
    { name: "Travel", word: "flights", icon: "plane", color: "#274C68" },
    { name: "Astrology", word: "stargazing", icon: "spark", color: "#8A3E6B" },
    { name: "Sports", word: "training", icon: "sport", color: "#17803D" },
    { name: "Games", word: "free time", icon: "game", color: "#D63AB8" },
    { name: "Utilities", word: "everyday tasks", icon: "tools", color: "#FFB020" },
  ],

  // The big heading. {categories} is replaced by the stickers above.
  headline: "Private apps for your {categories}.",

  // The paragraph under it: why someone should pick your apps. **bold** works.
  intro:
    "{brand} makes small, focused apps for Android and iPhone. Each one does one job well, keeps your data private, and is looked after by the person who built it.",

  // The "Made by" section: a few sentences about you, in your own words.
  about: [
    "I'm {developer}, the independent developer behind {brand}. I design, build and support every app on this site myself.",
    "I make small apps that respect your time and your data: no ads, no tracking, and privacy policies written in plain English. When you email, it's me who reads it and me who replies.",
  ],
  // Optional: a square photo of you in assets/ (for example "me.jpg").
  // Leave "" to show your initials instead.
  photo: "",

  // How quickly you usually reply, shown next to your email.
  replyTime: "I usually reply within a couple of days.",

  // Optional: where you're based. Leave "" to hide it.
  location: "",

  // Your company, exactly as registered (SECP certificate of incorporation),
  // and its address. Shown in the footer, the contact sections, the "Write to
  // me" box and every privacy policy. Leave company "" to hide both.
  company: "VENZORA LABS (SMC-PRIVATE) LIMITED",
  address: {
    street: "House No. 1, Street No. 1, The North Lab, Tramri Alipur",
    city: "Islamabad",
    postcode: "44000",
    country: "Pakistan",
  },
};
