// ─────────────────────────────────────────────────────────────────────────────
//  Third-party services your apps might use.
//
//  In an app file, list the ones that app uses by their id, e.g.
//      services: ["firebase-analytics", "admob"]
//  or give your own reason:
//      services: [{ id: "google-maps", why: "To show activity locations on a map." }]
//
//  A service that isn't here can be written straight into the app file:
//      services: [{ name: "Acme API", policy: "https://acme.com/privacy", why: "..." }]
//  or added below so every app can use it.
// ─────────────────────────────────────────────────────────────────────────────

export default {
  // ── Google ───────────────────────────────────────────────────────────────
  admob: {
    name: "Google AdMob",
    policy: "https://policies.google.com/technologies/ads",
    why: "To show ads. AdMob may use your device's advertising ID and approximate location to choose ads.",
  },
  "firebase-analytics": {
    name: "Google Analytics for Firebase",
    policy: "https://firebase.google.com/support/privacy",
    why: "To understand, in aggregate, how the app is used so we can improve it.",
  },
  "firebase-crashlytics": {
    name: "Firebase Crashlytics",
    policy: "https://firebase.google.com/support/privacy",
    why: "To receive crash reports (device model, OS version, and what the app was doing when it crashed) so we can fix bugs.",
  },
  "firebase-auth": {
    name: "Firebase Authentication",
    policy: "https://firebase.google.com/support/privacy",
    why: "To let you sign in securely.",
  },
  "firebase-firestore": {
    name: "Cloud Firestore (Firebase)",
    policy: "https://firebase.google.com/support/privacy",
    why: "To store your account data in the cloud.",
  },
  "firebase-messaging": {
    name: "Firebase Cloud Messaging",
    policy: "https://firebase.google.com/support/privacy",
    why: "To deliver push notifications to your device.",
  },
  "google-maps": {
    name: "Google Maps Platform",
    policy: "https://policies.google.com/privacy",
    why: "To display maps inside the app.",
  },
  "google-gemini": {
    name: "Google Gemini API",
    policy: "https://policies.google.com/privacy",
    why: "To process content with Google's AI models.",
  },
  "google-sign-in": {
    name: "Sign in with Google",
    policy: "https://policies.google.com/privacy",
    why: "To let you sign in with your Google account. We receive your name, email address and profile photo.",
  },
  "google-play-billing": {
    name: "Google Play Billing",
    policy: "https://policies.google.com/privacy",
    why: "To process in-app purchases on Android. Google handles your payment details; we never see them.",
  },
  "google-play-review": {
    name: "Google Play In-App Review",
    policy: "https://policies.google.com/privacy",
    why: "To let you rate the app without leaving it. Your review is handled by Google Play.",
  },

  // ── Apple ────────────────────────────────────────────────────────────────
  "apple-maps": {
    name: "Apple Maps (MapKit)",
    policy: "https://www.apple.com/legal/privacy/",
    why: "To display maps inside the app on iPhone.",
  },
  "apple-iap": {
    name: "Apple In-App Purchase",
    policy: "https://www.apple.com/legal/privacy/",
    why: "To process in-app purchases on iPhone. Apple handles your payment details; we never see them.",
  },
  "apple-sign-in": {
    name: "Sign in with Apple",
    policy: "https://www.apple.com/legal/privacy/",
    why: "To let you sign in with your Apple ID. You can choose to hide your email address.",
  },
  "apple-review": {
    name: "App Store ratings prompt (StoreKit)",
    policy: "https://www.apple.com/legal/privacy/",
    why: "To let you rate the app without leaving it. Your rating is handled by Apple.",
  },

  // ── Hosting, databases & infrastructure ──────────────────────────────────
  "expo-push": {
    name: "Expo Push Notifications",
    policy: "https://expo.dev/privacy",
    why: "To deliver push notifications. Expo passes a device token and the notification text to Apple or Google for delivery.",
  },
  "expo-updates": {
    name: "Expo Updates (EAS Update)",
    policy: "https://expo.dev/privacy",
    why: "To download app updates. Expo receives basic technical details such as app version and platform.",
  },
  "mongodb-atlas": {
    name: "MongoDB Atlas",
    policy: "https://www.mongodb.com/legal/privacy-policy",
    why: "To host our database.",
  },
  render: {
    name: "Render",
    policy: "https://render.com/privacy",
    why: "To host our server.",
  },
  supabase: {
    name: "Supabase",
    policy: "https://supabase.com/privacy",
    why: "To store your account data and let you sign in.",
  },
  revenuecat: {
    name: "RevenueCat",
    policy: "https://www.revenuecat.com/privacy",
    why: "To manage subscriptions and check what you've purchased.",
  },
  sentry: {
    name: "Sentry",
    policy: "https://sentry.io/privacy/",
    why: "To receive error and crash reports so we can fix bugs.",
  },
  onesignal: {
    name: "OneSignal",
    policy: "https://onesignal.com/privacy_policy",
    why: "To send push notifications.",
  },
  openai: {
    name: "OpenAI API",
    policy: "https://openai.com/policies/privacy-policy",
    why: "To process content with OpenAI's AI models.",
  },
  unsplash: {
    name: "Unsplash",
    policy: "https://unsplash.com/privacy",
    why: "Some images in the app are loaded from Unsplash's servers.",
  },
};
