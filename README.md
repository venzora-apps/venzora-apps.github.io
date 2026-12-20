# Venzora: app website

The Venzora website: a home page with the featured apps, an "All apps" page, and for every app:

- an **app page**: what it does, store links, support (use it as the *Support URL* / *Marketing URL*)
- a **privacy policy page** (use it as the *Privacy Policy URL* in Google Play Console and App Store Connect)
- a **delete-account page**, if the app has accounts (Google Play asks for this URL)

It's plain HTML and CSS, hosted free on GitHub Pages. No server, no database, no paid domain, nothing to renew.

## Add a new app (about 5 minutes)

```bash
npm run new -- "My App Name"
```

1. Open the file it creates in `content/apps/` and fill it in. Every field has a comment explaining it.
2. Put the app icon (square PNG, 512×512) in `assets/icons/` and set `icon: "icons/my-app.png"`.
3. Check it: `npm run preview`, then open <http://localhost:4321>.
4. Publish:

   ```bash
   git add -A
   git commit -m "Add My App Name"
   git push
   ```

   The site updates about a minute later. The build prints the exact URLs to paste into the Play Console and App Store Connect.

You need [Node.js](https://nodejs.org) 18 or newer. There's nothing to install: no `npm install`, no packages.

## Change something

| To change… | Edit |
|---|---|
| The site's name (Venzora), your name, email, headline, intro, "about me", photo | `content/site.js` |
| The kinds of apps in the big heading (the coloured stickers) | `categories` in `content/site.js` |
| Which apps appear on the home page | `featured: true` in `content/apps/<app>.js` (every app is always on the "All apps" page) |
| An app's page or privacy policy | `content/apps/<app>.js` |
| An app's big line, sentence and three reasons on the home page | `pitch`, `lede` and `points` in `content/apps/<app>.js` |
| An app's colours on the site | `accent` and `theme.highlight` in `content/apps/<app>.js` |
| The working demo inside the phone | `demo` (and its colours, `ui`) in `content/apps/<app>.js` |
| The cards floating beside the phone | `showcase` in `content/apps/<app>.js` |
| The "How it works" steps on an app's page | `howItWorks` in `content/apps/<app>.js` |
| Screenshots (the swipeable row on an app's page, and the phone on the home page) | `screenshots` in `content/apps/<app>.js`, images in `assets/screenshots/<app>/` |
| "Questions people ask" on an app's page | `faq` in `content/apps/<app>.js` |
| The "Become a tester" steps and the `/test/` page, while apps are in closed testing | `testers` in `content/site.js` (the Google Group), and `testing` in `content/apps/<app>.js` (the app's Play package name) |
| Store buttons, once an app is live | `stores` in `content/apps/<app>.js`: paste the link, or just the Play package name / App Store id |
| Third-party services (Firebase, AdMob…) | `content/services.js` |
| Colours, fonts, layout | `assets/styles.css` |

After any change, run `npm run build` (or `npm run preview`), then commit and push. **Don't edit `docs/` by hand**: it's regenerated on every build.

When you change a privacy policy, set `lastUpdated` in that app's file to today's date.

## Being found by Google, ChatGPT and other AI assistants

The build does the technical part for you on every page:

- `robots.txt` welcomes search engines and the crawlers AI assistants use (ChatGPT, Claude, Perplexity, Gemini, Apple, Bing).
- `llms.txt` is a plain-text summary of every app, its facts and its questions, for AI assistants.
- Each app page carries structured data (schema.org `MobileApplication` and `FAQPage`) built from the same facts as the page. No ratings are ever added unless they're real.

The words are your part. They matter most:

- Start each app's `description` with "*App* is a *kind of app* that helps *who* *do what* by *how*." Use the same wording in the Play Store and App Store listings.
- Fill `faq` with the questions people really ask ("Is there a … app that …?", "Does … work offline?"), each answered with a plain yes, no or fact that names the app.
- Once, after publishing: add the site to [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters) (ChatGPT search leans on Bing), and submit `sitemap.xml` in both. Put each app's page in the store listing's website field.

## Keep it accurate

A privacy policy is a legal statement. Whatever you write in an app's file must match:

- what the app really does (check every SDK and API it uses), and
- what you declare in **Play Console → App content → Data safety** and **App Store Connect → App Privacy**.

If you add a library that collects data (analytics, ads, crash reporting, sign-in), add it to the app's `services` list and `collected` list, and update `lastUpdated`.

## How it's hosted

- The site lives at <https://venzora-apps.github.io>. It's served from the public repository `venzora-apps/venzora-apps.github.io`, which belongs to the free GitHub organisation `venzora-apps`. (The name `venzora` was already taken on GitHub.)
- The repository's `docs/` folder is published by GitHub Pages (Settings → Pages → *Deploy from a branch* → `main` / `docs`).
- No GitHub Actions or build servers are involved, so nothing can expire or break on GitHub's side. Pages stays up as long as the repository exists and is public.
- Fonts (Bricolage Grotesque and Schibsted Grotesk, SIL Open Font License) are stored in the repo, so the site doesn't depend on any outside service and doesn't send visitors' data anywhere.
- To use your own domain later, add it under Settings → Pages → Custom domain, then change `url` in `content/site.js`.

## Files

```
content/
  site.js            your details
  services.js        third-party services and their privacy links
  apps/
    _template.js     starting point for new apps (used by `npm run new`)
    spendsense.js
    joindo.js
assets/              styles, fonts, icons (copied into docs/)
build.js             turns content/ into the website in docs/
new-app.js           `npm run new` helper
docs/                the generated website (what GitHub Pages serves)
```
