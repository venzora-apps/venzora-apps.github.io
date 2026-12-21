export default {
  // ── Basics ────────────────────────────────────────────────────────────────
  name: "JoinDo",
  slug: "joindo",
  tagline: "Find verified people nearby to join your next walk, match or trip.",
  lede: "Pick a walk, a match or a day trip. Ask to join, and meet the group once the host says yes.",
  category: "Social",
  accent: "#2563EB",
  // A second colour, used for fills and highlights (never for text).
  theme: { highlight: "#FCD34D" },

  // ── How the app is shown ──────────────────────────────────────────────────
  pitch: "Find people to go with. Real, verified, nearby.",
  points: [
    "Everyone confirms their identity with their CNIC.",
    "Hosts approve who joins, and each group gets its own chat.",
    "Women-only activities, and report or block in a tap.",
  ],
  // The working demo inside the phone: an activity feed you can request to join.
  demo: {
    type: "activity-feed",
    approved: "Ayesha approved your request. See you at 6:30!",
    items: [
      { title: "Evening walk at Clifton Beach", tags: ["Walk", { text: "Women only", color: "#BE185D" }], when: "Today, 6:30 PM", distance: "2.1 km", host: "Ayesha", trust: 92, going: 3, size: 6 },
      { title: "Cricket in the park", tags: ["Sports"], when: "Sat, 4:00 PM", distance: "3.4 km", host: "Hamza", trust: 88, going: 9, size: 12 },
      { title: "Day trip to Thatta", tags: ["Trip"], when: "Sun, 7:00 AM", distance: "5.0 km", host: "Sana", trust: 95, going: 4, size: 8 },
    ],
  },
  // Colours of the app's own screens (the blueprint palette).
  ui: { screen: "#F8FAFC", surface: "#FFFFFF", text: "#0F172A", muted: "#64748B", primary: "#2563EB", onPrimary: "#FFFFFF", secondary: "#F59E0B", success: "#16A34A", line: "#E2E8F0" },
  // Cards that float around the phone.
  showcase: [
    { type: "progress", title: "Trust Score", value: 92, aside: "92", text: "Verified · 14 activities completed" },
    { type: "notification", title: "Request approved", text: "Your request to join Evening walk at Clifton Beach was approved." },
  ],
  // Shown as steps on the app page.
  howItWorks: [
    { title: "Verify once", text: "Sign up and confirm your identity with your CNIC." },
    { title: "Find or host", text: "Browse activities near you, or post your own." },
    { title: "Get approved", text: "The host approves who joins, then the group can chat." },
    { title: "Meet and rate", text: "After the activity, rate each other to build Trust Scores." },
  ],
  icon: "", // Add the real icon to assets/icons/ and put "icons/joindo.png" here
  status: "coming-soon",
  platforms: ["Android", "iOS"],
  stores: { googlePlay: "", appStore: "" },
  order: 6,
  featured: false, // listed on "All apps"; true = also on the home page

  // ── App page ──────────────────────────────────────────────────────────────
  description: [
    "JoinDo helps you find people near you who want to do the same things: a cricket match, an evening walk, a shopping trip or a weekend tour.",
    "Safety comes first. Every member verifies their identity with their CNIC before joining. Hosts approve who comes along, and every profile shows a Trust Score built from punctuality, ratings and completed activities.",
    "Women can make their activities visible to women only, and anyone can report or block another user at any time.",
  ],
  features: [
    { title: "Verified members", text: "Everyone confirms their identity with their CNIC when they sign up." },
    { title: "Activity feed", text: "Browse what's happening nearby and filter by category, distance, time and who can join." },
    { title: "Host an activity", text: "Pick a time, drop a pin on the map, set the group size and choose who can join." },
    { title: "Join requests", text: "Hosts approve or decline each request, so you always know who's coming." },
    { title: "Trust Score", text: "A 0–100 score from punctuality, peer ratings and completed activities." },
    { title: "Group chat", text: "Every activity has its own chat, open only to approved participants." },
    { title: "Women-only activities", text: "Women can make an activity visible only to other women." },
    { title: "Report & block", text: "Report a user or incident in a few taps, and block anyone you don't want to see." },
  ],
  screenshots: [],

  // ── Privacy policy ────────────────────────────────────────────────────────
  privacy: {
    effectiveDate: "2026-12-18",
    lastUpdated: "",

    summary:
      "JoinDo needs an account and a one-time identity check to keep meetups safe. Your CNIC details are stored encrypted, your contact details are never shown to other users, and we never sell your data.",

    storage: "cloud",

    account: {
      required: true,
      deleted: [
        "Your profile: name, photo, bio, city, interests and gender",
        "Your email address, phone number and password",
        "Your encrypted identity record and masked CNIC number (unless a safety report requires us to keep it, as explained below)",
        "Activities you host, your join requests and your notification tokens",
      ],
      kept: [
        "Reports made about you or by you, and the encrypted identity record linked to them, for up to 90 days, or longer if the law requires, so we can deal with safety issues and legal requests",
        "Messages you sent in group chats may be kept, without your name, so the conversation still makes sense to other participants",
      ],
      days: 30,
    },

    collected: [
      { data: "Name, email address, phone number and password", why: "To create your account and let you sign in. Your password is stored as a one-way hash, never as plain text.", where: "Our servers" },
      { data: "Photos of the front and back of your CNIC", why: "Used once, at sign-up, to check that your identity is real. They are sent to Google's Gemini API for this check and are not kept on our servers afterwards.", where: "Processed, not stored" },
      { data: "Identity details from your CNIC: CNIC number, full name, father's or husband's name, date of birth, gender and addresses", why: "To verify you and to hold people accountable if there's a safety incident. Stored **encrypted**; other users only ever see a masked CNIC number, if anything.", where: "Our servers (encrypted)" },
      { data: "Profile: photo, bio, city, interests and gender", why: "To show other members who you are.", where: "Our servers" },
      { data: "Activities you post or join, including the meetup place you choose on the map", why: "To run the activity feed and join requests.", where: "Our servers" },
      { data: "Messages in activity group chats", why: "To let approved participants coordinate.", where: "Our servers" },
      { data: "Ratings, Trust Score, reports and blocks", why: "To keep the community safe and calculate Trust Scores.", where: "Our servers" },
      { data: "Your current location, only when you tap to use it in the map picker", why: "To centre the map so you can choose a meetup place. We don't track your location in the background.", where: "Used on your device; only the place you pick is saved" },
      { data: "Push notification token and device platform", why: "To send you notifications about requests, approvals and reminders.", where: "Our servers" },
    ],

    uses: [
      "To create your account, sign you in and keep it secure.",
      "To verify your identity once at sign-up, and to hold people accountable if there's a safety incident.",
      "To show your profile to other members.",
      "To run activities, join requests and group chats.",
      "To calculate Trust Scores and handle reports and blocks.",
      "To send you notifications about requests, approvals, messages and reminders.",
      "To answer your support requests and meet our legal obligations.",
    ],

    notCollected: [
      "Your location in the background",
      "Your contacts",
      "Advertising IDs, analytics or tracking across other apps",
    ],

    permissions: [
      { name: "Camera", why: "To photograph your CNIC for verification and take a profile photo." },
      { name: "Photos", why: "To choose your CNIC images or profile photo from your gallery." },
      { name: "Location (while using the app)", why: "To centre the map on where you are when you pick a meetup place." },
      { name: "Notifications", why: "To tell you about join requests, approvals, messages and reminders." },
    ],

    services: [
      { id: "google-gemini", why: "To read and check your CNIC images during sign-up. The images and the details read from them are sent to Google for processing." },
      { id: "google-maps", why: "To show maps and let you pick meetup places on Android." },
      { id: "apple-maps", why: "To show maps and let you pick meetup places on iPhone." },
      { id: "expo-push" },
      { id: "mongodb-atlas", why: "To store account, activity and chat data in our database." },
      { id: "render", why: "To run the JoinDo server that the app talks to." },
    ],

    ads: false,
    analytics: false,
    tracking: false,

    minimumAge: 18,

    security:
      "All traffic between the app and our server is encrypted with HTTPS. Passwords are stored as one-way hashes. Your full identity record is encrypted with a secret key that only the server holds, and it can only be decrypted through a restricted admin process. No system is perfectly secure, but we work hard to protect your information.",

    retention:
      "We keep your account information for as long as your account is open. When you delete your account, we delete your personal information within 30 days, except where we need to keep something for safety or legal reasons, as explained in the Deleting your data section.",

    serverLocation: "the United States or other countries where our hosting providers operate",

    extraSections: [
      {
        title: "What other members can see",
        paragraphs: ["To help people decide who to meet, some of your profile is visible to other JoinDo members:"],
        list: [
          "**Visible:** your name, profile photo, Trust Score, city, gender, bio, interests, the activities you host, and your messages in group chats you've been approved to join.",
          "**Never visible:** your email address, phone number, date of birth, password, CNIC images or identity details.",
        ],
      },
      {
        title: "Safety, reports and law enforcement",
        paragraphs: [
          "If someone reports a serious safety incident, we may review the report and the related activity and chat information. Where the law requires it, or where it's needed to protect someone's safety, we may decrypt the reported user's identity record and share it with the police or other authorities.",
          "We only do this for genuine safety or legal reasons. We never share identity information with other users.",
        ],
      },
    ],
  },
};
