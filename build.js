#!/usr/bin/env node
/**
 * Builds the website into docs/, the folder GitHub Pages serves.
 *
 *   npm run build      build once
 *   npm run preview    build, then open http://localhost:4321 to look at it
 *
 * Everything in docs/ is generated: edit content/ and assets/ instead.
 * No dependencies: only Node.js (version 18 or newer) is needed.
 */
import fs from "node:fs";
import path from "node:path";
import http from "node:http";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(ROOT, "docs");
const ASSETS = path.join(ROOT, "assets");
const APPS_DIR = path.join(ROOT, "content", "apps");

const load = async (file) => (await import(pathToFileURL(file).href)).default;

const site = await load(path.join(ROOT, "content", "site.js"));
const SERVICES = await load(path.join(ROOT, "content", "services.js"));
// The testers group can be written as its email (name@googlegroups.com) or its link.
if (site.testers?.group) {
  const g = String(site.testers.group).trim();
  site.testers.group = /^[^@\s]+@googlegroups\.com$/i.test(g) ? `https://groups.google.com/g/${g.split("@")[0]}` : g;
}
const apps = [];
for (const f of fs.readdirSync(APPS_DIR).filter((f) => f.endsWith(".js") && !f.startsWith("_"))) {
  const app = await load(path.join(APPS_DIR, f));
  app._file = `content/apps/${f}`;
  apps.push(app);
}
apps.sort((a, b) => (a.order ?? 100) - (b.order ?? 100) || a.name.localeCompare(b.name));

// Tidy what the app files allow to be written more than one way.
for (const a of apps) {
  // A screenshot is "path" or { src: "path", caption: "What it shows" }.
  a.screenshots = (a.screenshots || []).map((s) => (typeof s === "string" ? { src: s, caption: "" } : { caption: "", ...s }));
  // A store can be the full link, or just the Play package / App Store id.
  const s = { ...(a.stores || {}) };
  if (s.googlePlay && !/^https?:/.test(s.googlePlay)) s.googlePlay = `https://play.google.com/store/apps/details?id=${encodeURIComponent(s.googlePlay.trim())}`;
  if (s.appStore && !/^https?:/.test(s.appStore)) s.appStore = `https://apps.apple.com/app/id${String(s.appStore).trim().replace(/^id/i, "")}`;
  a.stores = s;
  // Once a store link is in, the app is out: no more "Coming soon".
  if ((s.googlePlay || s.appStore) && (!a.status || a.status === "coming-soon")) a.status = "available";
  // In closed testing on Google Play (testing: "com.venzora.app"), until it's public there.
  const pkg = String(a.testing || "").trim();
  a.test = site.testers?.group && pkg && !s.googlePlay
    ? { optIn: `https://play.google.com/apps/testing/${encodeURIComponent(pkg)}`, install: `https://play.google.com/store/apps/details?id=${encodeURIComponent(pkg)}` }
    : null;
  if (a.test && (!a.status || a.status === "coming-soon")) a.status = "testing";
  a.faq = a.faq || [];
}

site.url = String(site.url || "").replace(/\/+$/, "");
const SITE_PATH = (() => {
  try { return new URL(site.url).pathname.replace(/\/?$/, "/"); } catch { return "/"; }
})();
const VERSION = Date.now().toString(36);

// ── Checks ──────────────────────────────────────────────────────────────────
const problems = [];
const warnings = [];
const ICON_NAMES = ["moon", "heart", "coin", "people", "tools", "book", "leaf", "spark", "wave", "plane", "sport", "game", "sleep"];
const CAT_NAMES = (site.categories || []).map((c) => c.name);
const DATE = /^\d{4}-\d{2}-\d{2}$/;
const need = (ok, file, msg) => { if (!ok) problems.push(`${file}: ${msg}`); };

need(/^https?:\/\/\S+$/.test(site.url), "content/site.js", "url must be the full web address, like https://yourname.github.io");
need(site.brand, "content/site.js", "brand (the name you publish under) is missing");
need(site.developer, "content/site.js", "developer (your name) is missing");
for (const c of site.categories || []) {
  need(c.name && c.word, "content/site.js", "every category needs a name and a word");
  need(/^#[0-9a-f]{6}$/i.test(c.color || ""), "content/site.js", `category "${c.name}" needs a color like "#0E9384"`);
  need(!c.icon || ICON_NAMES.includes(c.icon), "content/site.js", `category "${c.name}": icon must be one of ${ICON_NAMES.join(", ")}`);
}
need(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(site.email || ""), "content/site.js", "email is missing or isn't a valid address");
need(!site.contactForm || /^https:\/\/\S+$/.test(site.contactForm), "content/site.js", 'contactForm must be a link starting with https://, or "" to turn the box off');
need(!site.testers?.group || /^https:\/\/\S+$/.test(site.testers.group), "content/site.js", 'testers.group must be the group\'s link, like https://groups.google.com/g/venzora-testers, or "" to hide the testing steps');
if (/@example\.(com|org|net)$/i.test(site.email || "")) {
  warnings.push(`content/site.js: email is still the placeholder "${site.email}". Put your real address in before you publish.`);
}
const seen = new Set();
for (const a of apps) {
  const f = a._file, p = a.privacy || {};
  need(a.name, f, "name is missing");
  need(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(a.slug || ""), f, `slug "${a.slug}" must use only lowercase letters, numbers and dashes`);
  need(!["assets", "apps"].includes(a.slug), f, `slug can't be "${a.slug}": that address is used by the site`);
  need(!seen.has(a.slug), f, `slug "${a.slug}" is already used by another app`);
  seen.add(a.slug);
  need(a.tagline, f, "tagline is missing");
  need(Array.isArray(a.description) && a.description.length, f, "description needs at least one paragraph");
  need(!a.accent || /^#[0-9a-f]{6}$/i.test(a.accent), f, 'accent must be a colour like "#2563EB"');
  if (a.icon) need(fs.existsSync(path.join(ASSETS, a.icon)), f, `icon not found at assets/${a.icon}`);
  for (const s of a.screenshots) need(s.src && fs.existsSync(path.join(ASSETS, s.src)), f, `screenshot not found at assets/${s.src}`);
  for (const q of a.faq) need(q && q.q && q.a, f, "every faq item needs a question (q) and an answer (a)");
  if (a.category && CAT_NAMES.length) need(CAT_NAMES.includes(a.category), f, `category "${a.category}" isn't one of the categories in content/site.js (${CAT_NAMES.join(", ")})`);
  need(a.privacy, f, "privacy section is missing");
  need(DATE.test(p.effectiveDate || ""), f, "privacy.effectiveDate must be a date like 2026-12-18");
  if (p.lastUpdated) need(DATE.test(p.lastUpdated), f, "privacy.lastUpdated must be a date like 2026-12-18, or empty");
  need(["device", "cloud", "both"].includes(p.storage), f, 'privacy.storage must be "device", "cloud" or "both"');
  need(Array.isArray(p.collected), f, "privacy.collected must be a list (use [] if the app collects nothing)");
  for (const s of p.services || []) {
    const id = typeof s === "string" ? s : s.id;
    if (id && !SERVICES[id]) problems.push(`${f}: unknown service "${id}". Add it to content/services.js, or write it as { name, policy, why }.`);
    if (!id && !(s.name && s.policy)) problems.push(`${f}: a custom service needs a name and a policy link`);
  }
  need(!a.showcase || Array.isArray(a.showcase), f, "showcase must be a list");
  for (const s of a.showcase || []) {
    need(["card", "progress", "notification"].includes(s.type), f, `showcase type "${s.type}" must be "card", "progress" or "notification"`);
    need(s.title, f, "every showcase item needs a title");
  }
  if (a.demo) need(["hours-calculator", "activity-feed"].includes(a.demo.type), f, `demo type "${a.demo.type}" must be "hours-calculator" or "activity-feed"`);
  if (a.testing) {
    need(/^[a-zA-Z][\w]*(\.[a-zA-Z][\w]*)+$/.test(String(a.testing).trim()), f, `testing must be the app's Play package name, like "com.venzora.myapp"`);
    if (!site.testers?.group) warnings.push(`${f}: testing is set, but testers.group in content/site.js is empty, so the tester steps are hidden.`);
  }
}
if (problems.length) {
  console.error("\n✖ The site wasn't built. Please fix:\n");
  for (const p of problems) console.error("  • " + p);
  console.error("");
  process.exit(1);
}

// ── Helpers ─────────────────────────────────────────────────────────────────
const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** The company's name as HTML, with "(SMC-PRIVATE)" kept on one line. */
const companyName = () => esc(site.company).replace(/\([^)]*\)/g, (m) => `<span class="nw">${m}</span>`);
/** The company's address as lines: street, then city and postcode, then country. */
const addressLines = () => {
  const a = site.address || {};
  return [a.street, [a.city, a.postcode].filter(Boolean).join(" "), a.country].filter(Boolean);
};
/** The company's name and address as an <address>: a line each, or (short) the street, then city and country together. */
const postal = (cls, short) => {
  if (!site.company) return "";
  const [street, ...rest] = addressLines().map(esc);
  const lines = short ? [street, rest.join(", ")] : [street, ...rest];
  return `<address class="${cls}"><strong>${companyName()}</strong><br>${lines.filter(Boolean).join("<br>")}</address>`;
};

const fill = (text, app) =>
  String(text ?? "")
    .replaceAll("{app}", app?.name ?? "")
    .replaceAll("{brand}", site.brand)
    .replaceAll("{developer}", site.developer)
    .replaceAll("{email}", site.email);

/** Plain text → safe HTML, with **bold** and [links](https://…). */
const md = (text, app) =>
  esc(fill(text, app))
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(((?:https?:\/\/|mailto:)[^)\s]+)\)/g, '<a href="$2">$1</a>');

const fmtDate = (iso) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

const initials = (name) =>
  String(name).split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");

const mailto = (subject, body = "") =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

/** Pixel size of a PNG or JPEG, read from its header. */
function imageSize(file) {
  try {
    const b = fs.readFileSync(path.join(ASSETS, file));
    if (b[0] === 0x89 && b.toString("ascii", 1, 4) === "PNG") return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
    for (let i = 2; i + 9 < b.length; ) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1];
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return { w: b.readUInt16BE(i + 7), h: b.readUInt16BE(i + 5) };
      i += 2 + b.readUInt16BE(i + 2);
    }
  } catch {}
  return null;
}
/** Structured data for search engines and AI assistants. */
const ldScript = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;
/** Text without the **bold** and [link](…) marks. */
const plain = (text, app) => fill(text, app).replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");

const joinAnd = (list) => (list.length < 2 ? list.join("") : `${list.slice(0, -1).join(", ")} and ${list.at(-1)}`);

const accentOf = (app) => app.accent || app.theme?.accent || "#15161A";

/** The app's highlight colour (theme.highlight), used for fills, never for text. */
const hiOf = (app) => app.theme?.highlight || accentOf(app);
const appStyle = (app) => `--accent:${accentOf(app)};--hi:${hiOf(app)}`;

const STATUS = {
  available: "Available now",
  "coming-soon": "Coming soon",
  testing: "Testing on Android",
  beta: "In beta",
  "in-development": "In development",
};

const metaLine = (app) =>
  [app.category, (app.platforms || []).length ? joinAnd(app.platforms) : "", STATUS[app.status] || ""].filter(Boolean).join(" · ");

const resolveServices = (list = []) =>
  list.map((s) => {
    const entry = typeof s === "string" ? { id: s } : s;
    const base = entry.id ? SERVICES[entry.id] : {};
    return { ...base, ...entry, why: entry.why || base.why };
  });

const svg = {
  tick: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  play: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4.2v15.6c0 .8.9 1.3 1.6.8l12-7.8c.6-.4.6-1.3 0-1.7l-12-7.8C6.9 2.9 6 3.4 6 4.2Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="2.5" width="11" height="19" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M10.5 18.5h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M3 12h18M12 3c2.5 2.7 3.5 5.7 3.5 9s-1 6.3-3.5 9c-2.5-2.7-3.5-5.7-3.5-9s1-6.3 3.5-9Z" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`,
};
/**
 * size: a number of pixels, or a CSS length such as "0.9em".
 * name: a view-transition name, so the icon glides from one page to the next.
 */
function appIcon(app, base, size, name) {
  const px = typeof size === "number";
  const style = `--size:${px ? size + "px" : size};--accent:${accentOf(app)}${name ? `;view-transition-name:${name}` : ""}`;
  if (app.icon) {
    return `<img class="icon" src="${base}assets/${esc(app.icon)}" alt=""${px ? ` width="${size}" height="${size}"` : ""} style="${style}">`;
  }
  return `<span class="icon icon--letter" style="${style}" aria-hidden="true">${esc(app.name.trim()[0] || "?")}</span>`;
}

/** The Venzora mark: a V whose second stroke ends in a sun. Also the favicon. */
const brandMark = (size) =>
  `<svg class="brand-mark" viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true"><rect width="64" height="64" rx="18" fill="#1b1838"/><path d="M15 19 31.5 46 41 29.5" fill="none" stroke="#fff" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="47" cy="19.5" r="7" fill="#ffcb47"/></svg>`;

// ── Kinds of apps (site.categories) ─────────────────────────────────────────
const slugify = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const CATS = (site.categories || []).map((c) => ({ ...c, id: slugify(c.name) }));
const appsIn = (id) => apps.filter((a) => slugify(a.category || "") === id);
/** Kinds with at least one app. The rest are shown as "on the way". */
const MADE = CATS.filter((c) => appsIn(c.id).length);
const HERO_CATS = MADE.length >= 2 ? MADE : CATS;

/** Dark or white text, whichever reads better on a colour. */
const luminance = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255].map((v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const textOn = (hex) => (1.05 / (luminance(hex) + 0.05) >= 3 ? "#ffffff" : "#1b1838");

const ICONS = {
  moon: `<path d="M20 14.6A8.2 8.2 0 0 1 9.4 4a8.2 8.2 0 1 0 10.6 10.6Z"/>`,
  heart: `<path d="M12 20.2s-7.6-4.6-7.6-10.4A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.6 2.6c0 5.8-7.6 10.4-7.6 10.4Z"/>`,
  coin: `<circle cx="12" cy="12" r="8.5"/><path d="M14.6 9.4c-.4-.9-1.4-1.4-2.6-1.4-1.6 0-2.7.8-2.7 2s1.2 1.7 2.7 2c1.5.3 2.7.8 2.7 2s-1.1 2-2.7 2c-1.2 0-2.2-.5-2.7-1.4M12 6.4V8M12 16v1.6"/>`,
  people: `<circle cx="9" cy="8.6" r="3.1"/><path d="M3.4 19.2c.6-3.1 2.8-5 5.6-5s5 1.9 5.6 5M15.4 5.7a3 3 0 0 1 0 5.8M17.2 14.4c1.9.5 3.1 2.1 3.5 4.8"/>`,
  tools: `<path d="M14.8 4.3a4.6 4.6 0 0 0-5.6 6L4.4 15.1a2 2 0 0 0 2.8 2.8l4.8-4.8a4.6 4.6 0 0 0 6-5.6l-2.7 2.7-2.5-.5-.5-2.5 2.5-2.9Z"/>`,
  book: `<path d="M4 5.5c2.7-.9 5.4-.6 8 1.1 2.6-1.7 5.3-2 8-1.1v13c-2.7-.9-5.4-.6-8 1.1-2.6-1.7-5.3-2-8-1.1v-13ZM12 6.6v13"/>`,
  leaf: `<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14ZM5 19l7-7"/>`,
  spark: `<path d="M12 3.5l2 6.5 6.5 2-6.5 2-2 6.5-2-6.5-6.5-2 6.5-2Z"/>`,
  plane: `<path d="M20.5 3.5 3.5 10.200l6.800 3.300 3.300 6.800ZM20.5 3.5l-10.200 10"/>`,
  wave: `<path d="M3 9.5c1.5-1.6 3-1.6 4.5 0s3 1.6 4.5 0 3-1.6 4.5 0 3 1.6 4.5 0M3 15.5c1.5-1.6 3-1.6 4.5 0s3 1.6 4.5 0 3-1.6 4.5 0 3 1.6 4.5 0"/>`,
  sport: `<path d="M7.2 7v10M4.2 9.2v5.6M16.8 7v10M19.8 9.2v5.6M7.2 12h9.6"/>`,
  game: `<rect x="2.8" y="7" width="18.4" height="11" rx="5.5"/><path d="M7.5 10.6v3.8M5.6 12.5h3.8"/><circle cx="15.6" cy="11.4" r=".6"/><circle cx="17.6" cy="13.6" r=".6"/>`,
  sleep: `<path d="M3.5 6.5h7.5l-7.5 9h7.5M14 11.5h6l-6 7h6"/>`,
};
const catIcon = (name) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.spark}</svg>`;

const TILTS = [-3, 2.5, -2, 3, -2.5];
/** A kind of app as a coloured sticker. As a link, it opens those apps. */
function sticker(c, i, base, link = true) {
  const tag = link ? "a" : "span";
  const href = `${base}apps/${appsIn(c.id).length ? `#${c.id}` : "#in-the-works"}`;
  return `<${tag} class="sticker"${link ? ` href="${href}"` : ""} style="--c:${c.color};--on:${textOn(c.color)};--i:${i};--tilt:${TILTS[i % TILTS.length]}deg"><span class="sticker-icon">${catIcon(c.icon)}</span>${esc(c.word)}</${tag}>`;
}
/** "a, b, c and d", keeping each sticker together with the comma after it. */
function stickerList(cats, base, link, start = 0, end = "") {
  return cats
    .map((c, i) => {
      const last = i === cats.length - 1;
      const s = sticker(c, start + i, base, link);
      if (last) return `<span class="nw">${s}${end}</span>`;
      return i === cats.length - 2 ? `${s} <span class="w" style="--i:${start + i}"><span>and</span></span>` : `<span class="nw">${s},</span>`;
    })
    .join(" ");
}

// ── Page shell ──────────────────────────────────────────────────────────────
function page({ title, description, base, urlPath, body, accent, image, jsonld }) {
  const home = base || "./";
  const canonical = site.url + "/" + urlPath;
  const clean = apps.length && apps.every((a) => !a.privacy.ads && !a.privacy.tracking);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:type" content="website">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(canonical)}">
${image ? `<meta property="og:image" content="${esc(site.url + "/assets/" + image)}">\n` : ""}<meta name="theme-color" content="#ffffff">
<meta name="color-scheme" content="light">
<link rel="icon" href="${base}assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${base}assets/fonts/bricolage-grotesque.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${base}assets/fonts/schibsted-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${base}assets/styles.css?v=${VERSION}">
<script src="${base}assets/site.js?v=${VERSION}" defer></script>
${jsonld ? ldScript(jsonld) + "\n" : ""}</head>
<body${accent ? ` style="--accent:${accent}"` : ""}>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap">
    <a class="site-name" href="${home}">${brandMark(34)}${esc(site.brand)}</a>
    <nav class="site-nav" aria-label="Main">
      <a href="${base}apps/">All apps</a>
      ${testApps().length ? `<a class="nav-test" href="${base}test/">Test apps</a>` : ""}
      <a href="${home}#privacy">Privacy</a>
      <a class="nav-cta" href="${home}#contact" data-contact>Contact</a>
    </nav>
  </div>
</header>
<main id="main">
${body}
</main>
${writeDialog()}
<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      <a class="site-name" href="${home}">${brandMark(34)}${esc(site.brand)}</a>
      <p>Simple, private apps for Android and iPhone.${clean ? " No ads, no tracking." : ""}</p>
    </div>
    <nav aria-label="Apps"><h2>Apps</h2><ul>${apps.map((a) => `<li><a href="${base}${a.slug}/">${esc(a.name)}</a></li>`).join("")}<li><a href="${base}apps/">All apps</a></li>${testApps().length ? `<li><a href="${base}test/">Become a tester</a></li>` : ""}</ul></nav>
    <nav aria-label="Privacy policies"><h2>Privacy</h2><ul>${apps
      .map((a) => `<li><a href="${base}${a.slug}/privacy/">${esc(a.name)} privacy policy</a></li>${a.privacy.account?.required ? `<li><a href="${base}${a.slug}/delete-account/">Delete a ${esc(a.name)} account</a></li>` : ""}`)
      .join("")}</ul></nav>
    <div><h2>Contact</h2><p><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></p>${postal("footer-address")}</div>
  </div>
  <div class="wrap footer-base"><p>© <span data-year>${new Date().getFullYear()}</span> ${site.company ? companyName() : esc(site.brand) + (site.location ? ", " + esc(site.location) : "")}</p></div>
</footer>
</body>
</html>
`;
}

// ── Pieces shared by the pages ──────────────────────────────────────────────

/** The "Write to me" box. Opened by links marked data-contact (see site.js). */
function writeDialog() {
  if (!site.contactForm) return "";
  const close = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>`;
  const tick = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  // Laid out like a short email (To, From, About, then the message), so it's
  // clear where the words go and who reads them.
  return `<dialog class="write" id="write" aria-labelledby="write-title" data-endpoint="${esc(site.contactForm)}" data-email="${esc(site.email)}" data-brand="${esc(site.brand)}">
  <button class="write-close" type="button" data-close aria-label="Close">${close}</button>
  <form class="write-form" novalidate>
    <h2 id="write-title">Write to me</h2>
    <p class="write-lede">I read every message myself. ${esc(site.replyTime || "")}</p>
    <div class="compose">
      <p class="compose-row"><span class="compose-key">To</span><span class="compose-to">${esc(site.email)}</span></p>
      <label class="compose-row"><span class="compose-key">From</span><input type="email" name="email" autocomplete="email" inputmode="email" required placeholder="Your email, so I can reply" aria-describedby="write-note"></label>
      <label class="compose-row"><span class="compose-key">About</span><input type="text" name="about" maxlength="120" autocomplete="off" placeholder="Optional"></label>
      <label class="compose-body"><span class="vh">Your message</span><textarea name="message" rows="6" maxlength="5000" required placeholder="Your message"></textarea></label>
    </div>
    <label class="hp" aria-hidden="true">Leave this empty <input type="text" name="_honey" tabindex="-1" autocomplete="off"></label>
    <p class="write-status" role="alert"></p>
    <div class="write-actions">
      <button class="btn btn--solid" type="submit" data-send>Send message</button>
      <p class="write-alt">or use <a data-gmail href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=${encodeURIComponent(site.email)}" target="_blank" rel="noopener">Gmail</a> or <a data-mailto href="mailto:${esc(site.email)}">your email app</a></p>
    </div>
    <p class="write-note" id="write-note">Your email is only used to reply to you. Messages reach me through <a href="https://formsubmit.co" target="_blank" rel="noopener">FormSubmit</a>, which deletes its copy after 30 days.</p>
    ${postal("write-address", true)}
  </form>
  <div class="write-done" hidden>
    <p class="write-state" data-state="sending" role="status"><span class="write-state-icon" aria-hidden="true">${tick}</span><span data-state-text>Sending…</span></p>
    <h2 tabindex="-1">Thanks for writing.</h2>
    <p>I'll reply to <strong data-sent-to></strong>. ${esc(site.replyTime || "")}</p>
    <p class="write-done-actions"><button class="btn btn--line" type="button" data-close>Close</button></p>
  </div>
</dialog>`;
}

/** Splits a heading into words so they can rise in one after another. */
const words = (text) =>
  esc(text)
    .split(/\s+/)
    .filter(Boolean)
    .map((w, i) => `<span class="w" style="--i:${i}"><span>${w}</span></span>`)
    .join(" ");

/** "Finance · Android and iOS · Coming soon" */
const metaHtml = (app) =>
  [esc(app.category || ""), esc(joinAnd(app.platforms || [])), STATUS[app.status] ? esc(STATUS[app.status]) : ""].filter(Boolean).join(" · ");

/** Store buttons when the app is out, the tester steps while it's in testing, otherwise an honest "early access" email. */
function primaryCta(app, base = "", isPage = false) {
  const s = app.stores || {};
  if (s.googlePlay || s.appStore || s.web) return storeButtons(app);
  if (app.test) return `<a class="btn btn--solid magnetic" href="${isPage ? "" : `${base}${app.slug}/`}#test">Become a tester</a>`;
  const first = String(site.developer).trim().split(/\s+/)[0];
  const body = `Hi ${first},\n\nI'd like to try ${app.name} before it launches.\nMy phone: Android / iPhone (delete one)\n\nThanks!`;
  const note = `I'd like to try ${app.name} before it launches. My phone is an Android / iPhone (delete one).`;
  return `<a class="btn btn--solid magnetic" href="${esc(mailto(`Early access: ${app.name}`, body))}" data-contact data-topic="${esc(`Early access: ${app.name}`)}" data-message="${esc(note)}">Get early access</a>`;
}

// The app's own colours, for the screens drawn in HTML (app.ui).
const UI_VARS = { screen: "screen", surface: "surface", text: "text", muted: "muted", primary: "primary", onPrimary: "on-primary", secondary: "secondary", success: "success", line: "line" };
const uiStyle = (app) =>
  Object.entries(app.ui || {})
    .filter(([k, v]) => UI_VARS[k] && v)
    .map(([k, v]) => `--u-${UI_VARS[k]}:${v}`)
    .join(";");

const list = (v) => (v == null ? [] : [].concat(v));
const chip = (c) => {
  const o = typeof c === "string" ? { text: c } : c;
  return `<span class="u-chip"${o.color ? ` style="--c:${esc(o.color)}"` : ""}>${esc(o.text)}</span>`;
};

// Small cards from the app's interface (app.showcase), floating beside the phone.
const FRAGMENTS = {
  card: (f) => {
    const tags = list(f.tags ?? f.tag);
    const top = tags.length || f.aside
      ? `<div class="u-row"><span class="u-chips">${tags.map(chip).join("")}</span>${f.aside ? `<span class="u-aside">${esc(f.aside)}</span>` : ""}</div>`
      : "";
    return `<div class="frag">${top}<p class="u-title">${esc(f.title)}</p>${f.big ? `<p class="u-big">${esc(f.big)}</p>` : ""}${f.text ? `<p class="u-text">${esc(f.text)}</p>` : ""}</div>`;
  },
  progress: (f) => {
    const v = Math.max(0, Math.min(100, Number(f.value) || 0));
    const goal = Number(f.goal) > 0 ? ` data-goal="${Number(f.goal)}" data-current="${Number(f.current) || 0}"` : "";
    return `<div class="frag frag--progress"${goal}><div class="u-row"><p class="u-title">${esc(f.title)}</p><span class="u-aside" data-progress-label>${esc(f.aside ?? v + "%")}</span></div><div class="u-bar"><span style="width:${v}%"></span></div>${f.text ? `<p class="u-text" data-progress-text>${esc(f.text)}</p>` : ""}</div>`;
  },
  notification: (f, app, base) =>
    `<div class="frag frag--note" data-note>${appIcon(app, base, 38)}<div><p class="u-head"><span>${esc(app.name)}</span><span>${esc(f.time || "now")}</span></p><p class="u-title">${esc(f.title)}</p>${f.text ? `<p class="u-text">${esc(f.text)}</p>` : ""}</div></div>`,
};

// What's on the phone's screen: a small working version of the app (app.demo).
const fmtNum = (n) => Math.round(n).toLocaleString("en-US");
const workTime = (hours) => {
  // Same rounding as SpendSense: 8-hour work days, then whole hours.
  if (hours < 1) return `${Math.max(1, Math.round(hours * 60))} minutes`;
  const whole = Math.round(hours);
  const days = Math.floor(whole / 8);
  const rest = whole % 8;
  const parts = [];
  if (days) parts.push(`${days} work day${days === 1 ? "" : "s"}`);
  if (rest) parts.push(`${rest} hour${rest === 1 ? "" : "s"}`);
  return parts.join(" and ") || "0 hours";
};
const statusBar = `<div class="scr-status" aria-hidden="true"><span>9:41</span><span class="scr-icons"><i></i><i></i><b></b></span></div>`;

const SCREENS = {
  "hours-calculator": (app) => {
    const d = app.demo;
    const price = d.price ?? 120, rate = d.hourlyRate ?? 25, ret = d.returnRate ?? 10, years = d.years ?? 10;
    return `
          <div class="scr scr--calc">
            ${statusBar}
            <p class="scr-title">Analyzer</p>
            <form class="calc" data-calc data-return="${ret}" data-years="${years}" aria-label="Try ${esc(app.name)}: what does it cost in hours?">
              <div class="scr-fields">
                <label>Price<input name="price" type="number" inputmode="decimal" min="0" step="any" value="${price}"></label>
                <label>You earn per hour<input name="rate" type="number" inputmode="decimal" min="0" step="any" value="${rate}"></label>
              </div>
              <div class="scr-card">
                <div class="u-row"><span class="u-chip">Cost in labour</span><span class="u-aside">${esc(d.item || "")}</span></div>
                <p class="scr-big" aria-live="polite"><output name="hours">${workTime(price / rate)}</output></p>
                <p class="u-text">of work to pay for this</p>
                <p class="scr-sub">Invested at ${ret}% a year instead: <output name="future">$${fmtNum(price * Math.pow(1 + ret / 100, years))}</output> in ${years} years</p>
              </div>
              <div class="u-buttons">
                <button type="button" class="u-btn u-btn--main" data-skip>Skip &amp; Save</button>
                <button type="button" class="u-btn" data-proceed>Proceed</button>
              </div>
            </form>
            <p class="scr-toast" data-toast role="status"></p>
          </div>`;
  },
  "activity-feed": (app) => {
    const d = app.demo;
    const items = (d.items || []).map(
      (it, i) => `
              <li class="act">
                <div class="u-row"><span class="u-chips">${list(it.tags).map(chip).join("")}</span><span class="u-aside">${esc(it.distance || "")}</span></div>
                <p class="u-title">${esc(it.title)}</p>
                <p class="u-text">${esc(it.when || "")}${it.host ? ` · Hosted by ${esc(it.host)}` : ""}</p>
                <div class="act-foot">
                  <span class="u-people"><span class="u-faces" aria-hidden="true">${[it.host, "S", "H"].filter(Boolean).slice(0, 3).map((p) => `<span>${esc(String(p)[0])}</span>`).join("")}</span><span class="u-text"><span data-going>${Number(it.going) || 0}</span> of ${Number(it.size) || 0} going</span></span>
                  ${it.trust ? `<span class="act-trust">Trust ${Number(it.trust)}</span>` : ""}
                </div>
                <button type="button" class="u-btn u-btn--main" data-join data-host="${esc(it.host || "The host")}"${i === 0 && d.approved ? ` data-approved="${esc(d.approved)}"` : ""}>Request to join</button>
              </li>`
    );
    return `
          <div class="scr scr--feed">
            ${statusBar}
            <p class="scr-title">Nearby</p>
            <div class="scr-tabs" aria-hidden="true"><span class="is-on">All</span><span>Walk</span><span>Sports</span><span>Trips</span></div>
            <ul class="scr-feed" aria-label="Activities near you (example)">${items.join("")}
            </ul>
            <p class="scr-toast" data-toast role="status"></p>
          </div>`;
  },
};

function phoneScreen(app, base) {
  if (SCREENS[app.demo?.type]) return SCREENS[app.demo.type](app);
  const first = app.screenshots[0];
  if (first) return `<img class="scr-shot" src="${base}assets/${esc(first.src)}" alt="${esc(first.caption ? `${app.name}: ${first.caption}` : `${app.name} screenshot`)}">`;
  return `<div class="scr scr--splash">${appIcon(app, base, 96)}<p>${esc(app.name)}</p></div>`;
}

/** The phone, the app's working screen inside it, and cards floating around it. */
function deviceStage(app, base) {
  const floats = (app.showcase || []).filter((f) => FRAGMENTS[f.type]).slice(0, 2);
  return `
      <div class="app-stage" data-stage>
        <div class="backdrop" aria-hidden="true"></div>
        <div class="scene" data-tilt style="${esc(uiStyle(app))}">
          <div class="phone">
            <div class="phone-screen">${phoneScreen(app, base)}
            </div>
          </div>${floats
            .map((f, i) => `
          <div class="float float--${i ? "b" : "a"}" aria-hidden="true">${FRAGMENTS[f.type](f, app, base)}</div>`)
            .join("")}
        </div>
      </div>`;
}

// ── Home page ───────────────────────────────────────────────────────────────
/** One big section per app: what it does for you, beside a working phone. */
function appSection(app, base, i, { headingLevel = 2, isPage = false } = {}) {
  const slug = app.slug;
  const h = `h${headingLevel}`;
  const points = (app.points || []).length ? `<ul class="points">${app.points.map((p) => `<li>${md(p, app)}</li>`).join("")}</ul>` : "";
  const identity = isPage
    ? `<p class="crumb"><a href="${base}apps/">← All apps</a></p>
      <div class="app-name">
        ${appIcon(app, base, 76, `icon-${slug}`)}
        <h1 style="view-transition-name:name-${slug}">${esc(app.name)}</h1>
      </div>
      <p class="pitch pitch--sub">${esc(app.pitch || app.tagline)}</p>`
    : `<a class="app-id" href="${base}${slug}/">${appIcon(app, base, 52, `icon-${slug}`)}<span><strong style="view-transition-name:name-${slug}">${esc(app.name)}</strong><small>${metaHtml(app)}</small></span></a>
      <${h} class="pitch" id="pitch-${slug}">${esc(app.pitch || app.tagline)}</${h}>`;
  return `
<section class="app-sec${i % 2 ? " app-sec--flip" : ""}${isPage ? " app-sec--page" : ""}" id="${isPage ? "top" : slug}" style="--accent:${accentOf(app)};--hi:${hiOf(app)};view-transition-name:sec-${slug}"${isPage ? "" : ` aria-labelledby="pitch-${slug}"`}>
  <div class="wrap app-grid">
    <div class="app-copy">
      ${identity}
      <p class="app-lede">${md(isPage ? app.description[0] : app.lede || app.tagline, app)}</p>
      ${points}
      <div class="actions">
        ${primaryCta(app, base, isPage)}
        ${isPage ? `<a class="btn btn--line" href="privacy/">Privacy policy</a>` : `<a class="btn btn--line" href="${base}${slug}/">More about ${esc(app.name)}</a>`}
      </div>
      ${isPage ? `<p class="app-meta">${metaHtml(app)}</p>` : `<p class="app-meta"><a href="${base}${slug}/privacy/">Privacy policy</a>${app.privacy.account?.required ? ` · <a href="${base}${slug}/delete-account/">Delete your account</a>` : ""}</p>`}
    </div>${deviceStage(app, base)}
  </div>
</section>`;
}

/** Only claims that are true for every app. "never" items are struck out. */
function promises() {
  const out = [];
  if (apps.every((a) => !a.privacy.ads)) out.push(["never", "Ads", apps.length <= 2 ? `Not in ${joinAnd(apps.map((a) => a.name))}. Not ever.` : `Not in any of our ${apps.length} apps. Not ever.`]);
  if (apps.every((a) => !a.privacy.tracking)) out.push(["never", "Tracking", "Nothing follows you around other apps or websites."]);
  out.push(["never", "Data sales", "Your data isn't for sale, to anyone, at any price."]);
  out.push(["always", "Delete anytime", "Remove your data whenever you like, free of charge."]);
  return out;
}
// Hand-drawn marks. A seeded random number generator draws the same
// wobbles on every build.
const rng = (seed) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
const fx = (n) => n.toFixed(1);
// Marks are drawn in a box 100 units tall (1em) and as wide as the word, so
// lines keep their thickness and draw on evenly.
const wordWidth = (word) => Math.round(String(word).length * 45 + 20);
/** A crayon line crossed through a word, there and back again. */
function strikePath(seed, w) {
  const r = rng(seed);
  const j = (v, spread) => fx(v + (r() - 0.5) * spread);
  const x = (f, spread) => j(f * w, spread);
  return `M${x(0.01, 6)} ${j(58, 10)} C${x(0.27, 30)} ${j(46, 12)} ${x(0.63, 30)} ${j(68, 12)} ${x(0.98, 6)} ${j(50, 10)}` +
    ` C${x(1.004, 2)} ${j(54, 4)} ${x(1.0, 2)} ${j(60, 4)} ${x(0.97, 4)} ${j(63, 6)}` +
    ` C${x(0.66, 30)} ${j(78, 10)} ${x(0.36, 30)} ${j(56, 10)} ${x(0.03, 6)} ${j(70, 8)}`;
}
/** Crayon colouring-in: a zigzag back and forth across the whole word. */
function hatchPath(seed, w) {
  const r = rng(seed);
  const n = Math.round(w / 9);
  let d = "";
  for (let k = 0; k <= n; k++) {
    const x = 2 + ((w - 4) * k) / n + (r() - 0.5) * 4;
    const top = k % 2 === 0;
    d += `${k ? " L" : "M"}${fx(top ? x + 4 : x - 4)} ${fx(top ? 4 + r() * 8 : 90 + r() * 8)}`;
  }
  return d;
}
/** A quick loop drawn around a word, overshooting where it ends. */
function loopPath(w, h) {
  const X = (f) => fx(f * w);
  const Y = (f) => fx(f * h);
  return `M${X(0.11)} ${Y(0.14)} C${X(0.4)} ${Y(-0.02)} ${X(0.87)} ${Y(0)} ${X(0.975)} ${Y(0.34)}` +
    ` C${X(1.04)} ${Y(0.62)} ${X(0.79)} ${Y(0.96)} ${X(0.47)} ${Y(0.97)}` +
    ` C${X(0.2)} ${Y(0.98)} ${X(0.02)} ${Y(0.82)} ${X(0.023)} ${Y(0.52)}` +
    ` C${X(0.027)} ${Y(0.26)} ${X(0.17)} ${Y(0.12)} ${X(0.39)} ${Y(0.08)} C${X(0.53)} ${Y(0.06)} ${X(0.65)} ${Y(0.09)} ${X(0.71)} ${Y(0.13)}`;
}
const scrawl = (kind, d, w, h = 100) =>
  `<svg class="scrawl scrawl--${kind}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path pathLength="1" d="${d}"/></svg>`;
/** The texture that makes a line look like crayon on paper. */
const CRAYON = `<svg class="vh" width="0" height="0" aria-hidden="true" focusable="false"><filter id="crayon" x="-5%" y="-40%" width="110%" height="180%"><feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="2" seed="4" result="wobble"/><feDisplacementMap in="SourceGraphic" in2="wobble" scale="6" xChannelSelector="R" yChannelSelector="G" result="rough"/><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="9" result="grain"/><feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -3.6 0 0 0 2.9" result="holes"/><feComposite in="rough" in2="holes" operator="in"/></filter></svg>`;
function promiseHtml([kind, word, text], i) {
  const w = wordWidth(word);
  if (kind === "never") {
    return `<li class="promise"><h3><span class="vh">No </span><s class="strike">${esc(word)}${scrawl("strike", strikePath(i * 7919 + 13, w), w)}</s></h3><p>${esc(text)}</p></li>`;
  }
  // The loop's box is 0.3em wider on each side and 0.24em taller top and bottom.
  const lw = w + 60, lh = 148;
  return `<li class="promise"><h3><span class="mark">${scrawl("hatch", hatchPath(i * 104729 + 7, w), w)}${esc(word)}${scrawl("loop", loopPath(lw, lh), lw, lh)}</span></h3><p>${esc(text)}</p></li>`;
}

function faqItems() {
  const testing = testApps();
  const soon = apps.filter((a) => !a.test && !(a.stores?.googlePlay || a.stores?.appStore));
  const items = [];
  if (testing.length || soon.length) {
    const t = testing.length > 1;
    items.push([
      "When can I download the apps?",
      [
        testing.length && `${esc(joinAnd(testing.map((a) => a.name)))} ${t ? "are" : "is"} being tested on Google Play, and you can install ${t ? "them" : "it"} on Android today: <a href="test/">become a tester</a>.`,
        soon.length && `${esc(joinAnd(soon.map((a) => a.name)))} ${soon.length > 1 ? "are" : "is"} coming soon to Google Play and the App Store. If you'd like to try ${soon.length > 1 ? "one" : "it"} early, <a href="mailto:${esc(site.email)}">email me</a> and I'll send you an invite.`,
      ].filter(Boolean).join(" "),
    ]);
  }
  items.push([
    "Do the apps show ads or sell my data?",
    `No. ${apps.every((a) => !a.privacy.ads) ? "None of the apps show ads, and none" : "None"} of them sell your data. Each app's privacy policy lists exactly what it collects and why.`,
  ]);
  const where = { device: "keeps everything on your phone; nothing is sent to me", cloud: "keeps your account on its servers so it works across devices", both: "keeps some data on your phone and your account on its servers" };
  items.push(["Where is my data kept?", apps.map((a) => `<b>${esc(a.name)}</b> ${a.privacy.kept ? esc(a.privacy.kept) : where[a.privacy.storage]}. <a href="${a.slug}/privacy/">Read the ${esc(a.name)} policy</a>.`).join(" ")]);
  items.push([
    "How do I delete my data?",
    apps
      .map((a) =>
        a.privacy.account?.required
          ? `For <b>${esc(a.name)}</b>, follow the steps on the <a href="${a.slug}/delete-account/">delete your account</a> page.`
          : a.privacy.storage === "device"
            ? `For <b>${esc(a.name)}</b>, delete the app: its data lives only on your phone.`
            : `For <b>${esc(a.name)}</b>, <a href="mailto:${esc(site.email)}">email me</a>.`
      )
      .join(" "),
  ]);
  items.push(["How do I get help?", `Email <a href="mailto:${esc(site.email)}">${esc(site.email)}</a>. ${esc(site.replyTime || "")}`]);
  return items;
}

/** Let a long address wrap after the @, never in the middle of a word. */
const breakAtSign = (email) => esc(email).replace("@", "@<wbr>");

/** The headline, with each kind of app as a sticker in place of {categories}. */
function heroTitle(base) {
  const text = fill(site.headline || "Apps for {categories}.");
  if (!text.includes("{categories}") || !HERO_CATS.length) return words(text.replace("{categories}", "everyday life"));
  const [before, after = ""] = text.split("{categories}");
  const n = before.trim().split(/\s+/).filter(Boolean).length;
  return `${words(before)} ${stickerList(HERO_CATS, base, true, n, esc(after))}`;
}
/** The headline as plain words, for the page title. */
const plainHeadline = () => fill(site.headline || "").replace("{categories}", joinAnd(HERO_CATS.map((c) => c.word)));

const featuredApps = () => (apps.some((a) => a.featured) ? apps.filter((a) => a.featured) : apps);

function homePage() {
  const base = "";
  const photo = site.photo
    ? `<img class="maker-photo" src="assets/${esc(site.photo)}" alt="${esc(site.developer)}" width="200" height="200">`
    : `<span class="maker-photo maker-photo--initials" aria-hidden="true">${esc(initials(site.developer))}</span>`;

  const policyRows = apps
    .map(
      (a) => `
        <tr>
          <td><span>${appIcon(a, base, 32)}${esc(a.name)}</span></td>
          <td><span class="links"><a href="${a.slug}/privacy/">Privacy policy</a>${a.privacy.account?.required ? `<a href="${a.slug}/delete-account/">Delete your account</a>` : ""}</span></td>
          <td>Updated ${fmtDate(a.privacy.lastUpdated || a.privacy.effectiveDate)}</td>
        </tr>`
    )
    .join("");

  const body = `
<section class="hero" aria-labelledby="hero-title">
  <div class="wrap">
    <h1 id="hero-title" class="hero-title">${heroTitle(base)}</h1>
    <div class="hero-foot">
      <p class="hero-intro">${md(site.intro)}</p>
      <p class="actions"><a class="btn btn--solid magnetic" href="apps/">See all apps</a><a class="btn btn--line" href="#privacy">Our privacy promise</a></p>
    </div>
  </div>
</section>

<section id="apps" aria-labelledby="featured-title">
  <div class="wrap featured-head">
    <h2 class="sec-title" id="featured-title">Featured apps</h2>
    <a class="btn btn--line" href="apps/">See all apps</a>
  </div>${featuredApps().map((a, i) => appSection(a, base, i, { headingLevel: 3 })).join("")}${moreApps(base)}
</section>

<section class="trust" id="privacy" aria-labelledby="privacy-title">
  <div class="wrap">
    <div class="sec-head">
      <h2 class="sec-title" id="privacy-title">Your data stays yours.</h2>
      <p class="sec-lede">Every app here follows the same rules, and each one has a privacy policy in plain English that says exactly what it collects and why.</p>
    </div>
    ${CRAYON}
    <ul class="promises">${promises().map(promiseHtml).join("")}</ul>
    <table class="doc-table">
      <caption>Privacy documents</caption>
      <thead><tr><th scope="col">App</th><th scope="col">Documents</th><th scope="col">Last updated</th></tr></thead>
      <tbody>${policyRows}
      </tbody>
    </table>
  </div>
</section>

<section class="maker" aria-labelledby="maker-title">
  <div class="wrap maker-grid">
    ${photo}
    <div>
      <h2 class="sec-title" id="maker-title">Made by one person, who reads every email.</h2>
      ${(site.about || []).map((p) => `<p>${md(p)}</p>`).join("")}
    </div>
  </div>
</section>

<section class="faq" aria-labelledby="faq-title">
  <div class="wrap faq-grid">
    <div class="faq-side">
      <h2 class="sec-title" id="faq-title">Questions</h2>
      <p>Not here? <a href="mailto:${esc(site.email)}" data-contact>Email me</a> and I'll answer it myself.</p>
    </div>
    <div class="faq-list">${faqItems().map(([q, a]) => `<details><summary>${esc(q)}</summary><div><p>${a}</p></div></details>`).join("")}</div>
  </div>
</section>

<section class="contact" id="contact" aria-labelledby="contact-title">
  <div class="wrap">
    <h2 id="contact-title">Questions, ideas or a bug to report?</h2>
    <a class="big-mail magnetic" href="mailto:${esc(site.email)}" data-contact>${breakAtSign(site.email)}</a>
    <p>${esc(site.replyTime || "")}</p>
    ${postal("contact-address", true)}
  </div>
</section>`;

  return page({
    title: `${site.brand}: ${plainHeadline()}`,
    description: md(site.intro).replace(/<[^>]+>/g, ""),
    base,
    urlPath: "",
    body,
    jsonld: siteLd(),
  });
}

/** The apps that aren't featured, as small cards under the featured ones. */
function moreApps(base) {
  const shown = featuredApps();
  const rest = apps.filter((a) => !shown.includes(a));
  if (!rest.length) return "";
  return `
  <div class="wrap more-apps">
    <h3 class="more-title">More from ${esc(site.brand)}</h3>
    <ul class="more-grid">${rest
      .map(
        (a) => `<li style="${appStyle(a)}"><a class="more-card" href="${base}${a.slug}/">${appIcon(a, base, 64, `icon-${a.slug}`)}<span><strong style="view-transition-name:name-${a.slug}">${esc(a.name)}</strong><span class="more-pitch">${esc(a.pitch || a.tagline)}</span><small>${metaHtml(a)}</small></span></a></li>`
      )
      .join("")}</ul>
  </div>`;
}

// ── Structured data (schema.org JSON-LD) ────────────────────────────────────
// No ratings or reviews: only facts the pages already state.
const ORG = () => ({
  "@type": "Organization",
  "@id": `${site.url}/#org`,
  name: site.brand,
  url: `${site.url}/`,
  logo: `${site.url}/assets/favicon.svg`,
  email: site.email,
  founder: { "@type": "Person", name: site.developer },
  ...(site.company && {
    legalName: site.company,
    address: { "@type": "PostalAddress", streetAddress: site.address?.street, addressLocality: site.address?.city, postalCode: site.address?.postcode, addressCountry: site.address?.country },
  }),
});
function siteLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      ORG(),
      { "@type": "WebSite", "@id": `${site.url}/#site`, name: site.brand, url: `${site.url}/`, publisher: { "@id": `${site.url}/#org` }, description: plain(site.intro) },
      {
        "@type": "ItemList",
        name: `Apps by ${site.brand}`,
        itemListElement: apps.map((a, i) => ({ "@type": "ListItem", position: i + 1, url: `${site.url}/${a.slug}/`, name: a.name })),
      },
    ],
  };
}
const SCHEMA_CATEGORY = { faith: "LifestyleApplication", health: "HealthApplication", finance: "FinanceApplication", social: "SocialNetworkingApplication", outdoors: "SportsApplication", games: "GameApplication", utilities: "UtilitiesApplication" };
function appLd(app) {
  const url = `${site.url}/${app.slug}/`;
  const node = {
    "@type": "MobileApplication",
    "@id": `${url}#app`,
    name: app.name,
    url,
    description: plain(app.description[0], app),
    applicationCategory: app.schemaCategory || SCHEMA_CATEGORY[slugify(app.category || "")] || "UtilitiesApplication",
    operatingSystem: joinAnd(app.platforms || []),
    publisher: { "@id": `${site.url}/#org` },
    author: { "@id": `${site.url}/#org` },
  };
  if (app.icon) node.image = `${site.url}/assets/${app.icon}`;
  if (app.screenshots.length) node.screenshot = app.screenshots.map((s) => `${site.url}/assets/${s.src}`);
  if (/^free\b/i.test(app.price || "")) node.offers = { "@type": "Offer", price: "0", priceCurrency: "USD" };
  const stores = [app.stores.googlePlay, app.stores.appStore].filter(Boolean);
  if (stores.length) { node.installUrl = stores[0]; node.sameAs = stores; }
  if ((app.features || []).length) node.featureList = app.features.map((f) => plain(f.title, app));
  const graph = [ORG(), node];
  if (app.faq.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      about: { "@id": `${url}#app` },
      mainEntity: app.faq.map((f) => ({ "@type": "Question", name: plain(f.q, app), acceptedAnswer: { "@type": "Answer", text: plain(f.a, app) } })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

// ── All apps ────────────────────────────────────────────────────────────────
function appsPage() {
  const base = "../";
  // The categories that have apps, in the order of site.categories, then any others.
  const groups = [];
  for (const c of CATS) if (appsIn(c.id).length) groups.push({ id: c.id, name: c.name });
  for (const a of apps) {
    const id = slugify(a.category || "");
    if (id && !groups.some((g) => g.id === id)) groups.push({ id, name: a.category });
  }
  const filters = groups.length > 1
    ? `<div class="filters" role="group" aria-label="Show apps by kind" data-filters hidden>
      <button type="button" class="filter" data-filter="all" aria-pressed="true">All <span>${apps.length}</span></button>
      ${groups.map((g) => `<button type="button" class="filter" data-filter="${g.id}" aria-pressed="false">${esc(g.name)} <span>${appsIn(g.id).length}</span></button>`).join("\n      ")}
    </div>`
    : "";

  const rows = apps
    .map(
      (a) => `
    <li class="shelf-row" data-cat="${slugify(a.category || "")}" style="${appStyle(a)}">
      <a class="shelf-link" href="${base}${a.slug}/">
        ${appIcon(a, base, 96, `icon-${a.slug}`)}
        <span>
          <span class="shelf-name" style="view-transition-name:name-${a.slug}">${esc(a.name)}</span>
          <span class="shelf-pitch">${esc(a.pitch || a.tagline)}</span>
          <span class="shelf-meta">${metaHtml(a)}</span>
        </span>
      </a>
      <div class="shelf-actions">
        ${primaryCta(a, base)}
        <a class="text-link" href="${base}${a.slug}/privacy/">Privacy policy</a>
      </div>
    </li>`
    )
    .join("");

  const coming = CATS.filter((c) => !appsIn(c.id).length);
  const first = String(site.developer).trim().split(/\s+/)[0];
  const works = coming.length
    ? `
<section class="works" id="in-the-works" aria-labelledby="works-title">
  <div class="wrap">
    <div class="works-inner">
      <h2 class="sec-title" id="works-title">In the works</h2>
      <p class="works-line">Apps for your ${stickerList(coming, base, false)} are on the way.</p>
      <p class="actions"><a class="btn btn--solid magnetic" data-contact data-topic="New apps" data-message="${esc(`Please let me know when your next app is out. I'm most interested in: ${joinAnd(coming.map((c) => c.word))}.`)}" href="${esc(mailto(`Tell me about new ${site.brand} apps`, `Hi ${first},\n\nPlease let me know when your next app is out. I'm most interested in: ${joinAnd(coming.map((c) => c.word))} (delete any you don't want).\n\nThanks!`))}">Tell me when they're out</a></p>
    </div>
  </div>
</section>`
    : "";

  const body = `
<section class="list-hero" aria-labelledby="apps-title">
  <div class="wrap">
    <p class="crumb"><a href="${base}">← Home</a></p>
    <h1 id="apps-title">All apps</h1>
    <p class="sec-lede">Every app ${esc(site.brand)} has made, out now or on the way. Each one has its own page and its own privacy policy.</p>
    ${filters}
  </div>
</section>

<section class="wrap shelf-wrap" aria-label="Apps">
  <ul class="shelf" data-shelf>${rows}
  </ul>
</section>
${works}
<section class="contact" id="contact" aria-labelledby="contact-title">
  <div class="wrap">
    <h2 id="contact-title">Got an idea for an app?</h2>
    <a class="big-mail magnetic" href="mailto:${esc(site.email)}" data-contact>${breakAtSign(site.email)}</a>
    <p>${esc(site.replyTime || "")}</p>
    ${postal("contact-address", true)}
  </div>
</section>`;

  return page({
    title: `All apps: ${site.brand}`,
    description: `Every app from ${site.brand}: ${apps.map((a) => `${a.name}, ${a.tagline.replace(/\.$/, "").toLowerCase()}`).join("; ")}.`.slice(0, 300),
    base,
    urlPath: "apps/",
    body,
  });
}

// ── App page ────────────────────────────────────────────────────────────────
function factRows(app) {
  const p = app.privacy;
  const services = resolveServices(p.services);
  return [
    ["Where your data is kept", { device: "Only on your device", cloud: "On our servers", both: "On your device and on our servers" }[p.storage]],
    ["Account", p.account?.required ? "Required" : "Not needed"],
    ["Ads", p.ads ? "Yes" : "None"],
    ["Analytics", p.analytics ? "Yes" : "None"],
    ["Tracking across other apps", p.tracking ? "Yes" : "No"],
    ["Sold to anyone", "Never"],
    ["Third-party services", !services.length ? "None" : services.length <= 2 ? services.map((s) => s.name).join(", ") : `${services.length}, all named in the policy`],
  ];
}
const factsList = (rows) => `<dl class="facts">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;

function storeButtons(app) {
  const s = app.stores || {};
  const plats = app.platforms || [];
  const btn = (url, small, big, icon) =>
    url
      ? `<a class="store" href="${esc(url)}" data-store="${big === "Google Play" ? "android" : big === "App Store" ? "ios" : "web"}" target="_blank" rel="noopener">${icon}<span><small>${small}</small>${big}</span></a>`
      : `<span class="store store--soon">${icon}<span><small>Coming soon to</small>${big}</span></span>`;
  const out = [];
  if (plats.includes("Android") || s.googlePlay) out.push(btn(s.googlePlay, "Get it on", "Google Play", svg.play));
  if (plats.includes("iOS") || s.appStore) out.push(btn(s.appStore, "Download on the", "App Store", svg.phone));
  if (s.web) out.push(btn(s.web, "Open in your", "Browser", svg.globe));
  return out.length ? `<div class="store-row">${out.join("")}</div>` : "";
}

// ── Testers ─────────────────────────────────────────────────────────────────
// While an app is in closed testing on Google Play, people get it in three
// steps: join the testers group (once, for every app), become a tester of the
// app, and install it. Each step is a card with a small picture of the page
// its link opens, and a drawn arrow leads to the next card. Opening a step's
// link ticks it off (assets/site.js).
const testApps = () => apps.filter((a) => a.test);

const stepLink = (url, label, key, cls = "btn btn--line") =>
  `<a class="${cls}" href="${esc(url)}" target="_blank" rel="noopener" data-step="${esc(key)}">${label}</a>`;
const playBadge = (url, key, small = false) =>
  `<a class="store${small ? " store--sm" : ""}" href="${esc(url)}" target="_blank" rel="noopener" data-step="${esc(key)}">${svg.play}<span><small>Get it on</small>Google Play</span></a>`;

/** The group's name, from its link (…/g/venzora-app-testers). */
const groupName = () => decodeURIComponent(String(site.testers.group).replace(/[?#].*$/, "").replace(/\/+$/, "").split("/").pop() || "testers");

/** A hand-drawn arrow from one card down to the next. */
const ARROW = `<svg class="tarrow" viewBox="0 0 60 84" aria-hidden="true" focusable="false"><path pathLength="1" d="M29 5c-8 13 9 25 1 40s6 19 1 33"/><path pathLength="1" d="M17 63l14 16 12-17"/></svg>`;

// Small pictures of the page each link opens, with the button to press.
const POINTER = `<svg class="tm-pointer" viewBox="0 0 16 22" aria-hidden="true"><path d="M1.5 1.5v15.2l4.1-3.6 2.9 6.6 3-1.3-2.9-6.5 5.4-.3Z" fill="#fff" stroke="#1b1838" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
// A picture with a link opens the same page as its step's button, so tapping
// the button in the picture works too (it's hidden from screen readers and Tab).
const mockFrame = (url, inner, go) => {
  const tag = go ? "a" : "div";
  const attrs = go ? ` href="${esc(go.url)}" target="_blank" rel="noopener" tabindex="-1" data-step="${esc(go.key)}"` : "";
  return `
          <${tag} class="tmock"${attrs} aria-hidden="true"><p class="tm-url"><span>${url}</span></p><div class="tm-body">${inner}</div></${tag}>`;
};
/** The app's icon and name, or (for all apps at once) the brand mark and a blank line. */
const mockApp = (app, base) =>
  app
    ? `<p class="tm-app">${appIcon(app, base, 40)}<span><b>${esc(app.name)}</b><small>${esc(site.brand)}</small></span></p>`
    : `<p class="tm-app">${brandMark(40)}<span><i class="tm-bar"></i><small>${esc(site.brand)}</small></span></p>`;
const mockGroup = () =>
  mockFrame(
    "groups.google.com",
    `<p class="tm-app"><span class="tm-avatar">${esc(groupName()[0].toUpperCase())}</span><span><b>${esc(groupName())}</b><small>Google Group</small></span></p><p class="tm-btn tm-btn--blue">Join group${POINTER}</p>`,
    { url: site.testers.group, key: "group" }
  );
const mockOptIn = (app, base) =>
  mockFrame("play.google.com", `${mockApp(app, base)}<p class="tm-btn tm-btn--green">Become a tester${POINTER}</p>`, app && { url: app.test.optIn, key: `${app.slug}-tester` });
const mockInstall = (app, base) =>
  mockFrame("Google Play", `${mockApp(app, base)}<p class="tm-btn tm-btn--green tm-btn--wide">Install${POINTER}</p>`, app && { url: app.test.install, key: `${app.slug}-install` });

/** One step as a card: number, what to do, the link that does it, and a picture of the page it opens. */
const testCard = ({ n, key, title, text, tip = "", action, mock, last = false }) => `
      <li class="tstep${n === 1 ? " is-next" : ""}"${key ? ` data-step-state="${esc(key)}"` : ""}>
        <div class="tcard">
          <div class="tcard-copy">
            <div class="tcard-head"><span class="tstep-n" aria-hidden="true"><span>${n}</span>${svg.tick}</span><h3>${title}</h3></div>
            <p>${text}</p>${tip ? `
            <p class="tcard-tip">${tip}</p>` : ""}
          </div>
          <div class="tcard-do">${action}</div>${mock}
        </div>${last ? "" : ARROW}
      </li>`;

const groupCard = () =>
  testCard({
    n: 1,
    key: "group",
    title: "Join the testers group",
    text: "Press <strong>Join group</strong>. Use the Google account that's on your phone.",
    tip: testApps().length > 1 ? `You only do this once, for every ${esc(site.brand)} app.` : "",
    action: stepLink(site.testers.group, "Open the group", "group", "btn btn--line is-nudge"),
    mock: mockGroup(),
  });
const TRY_AGAIN = "Says you can't join? Wait a few minutes after joining the group, then reload the page.";

/** "On iPhone? …" for apps that aren't on the App Store yet. */
function iphoneLine(list) {
  const later = list.filter((a) => (a.platforms || []).includes("iOS") && !a.stores.appStore);
  if (!later.length) return "";
  const names = joinAnd(later.map((a) => a.name));
  const topic = `${names} on iPhone`;
  return `<p class="test-iphone">On iPhone? ${esc(names)} ${later.length > 1 ? "aren't" : "isn't"} on the App Store yet. <a href="${esc(mailto(topic))}" data-contact data-topic="${esc(topic)}" data-message="${esc(`Please tell me when ${names} ${later.length > 1 ? "are" : "is"} on the App Store.`)}">Tell me when ${later.length > 1 ? "they are" : "it is"}</a>.</p>`;
}

/** The request to stay for 14 days, a feedback button and the iPhone line. */
function testAsk(list, base, app) {
  const topic = app ? `${app.name} test feedback` : "Testing feedback";
  const ask = site.testers.ask ? `<p class="test-ask-text">${md(site.testers.ask, app || { name: list.length > 1 ? "the apps" : list[0].name })}</p>` : "";
  return `
    <div class="test-ask">
      ${ask}
      <p class="actions"><a class="btn btn--line" href="${esc(mailto(topic))}" data-contact data-topic="${esc(topic)}">Send feedback</a>${app ? `<a class="text-link" href="${base}test/#help">Something not working?</a>` : ""}</p>
      ${iphoneLine(list)}
    </div>`;
}

/** The steps on an app's own page, under the top section. */
function testSection(app, base) {
  if (!app.test) return "";
  return `
<section class="wrap block test" id="test" aria-labelledby="test-title" style="${appStyle(app)}">
  ${CRAYON}
  <div class="test-side">
    <h2 class="sec-title" id="test-title">Get ${esc(app.name)} on Android now</h2>
    <p class="sec-lede">${esc(app.name)} is in testing on Google Play. Get it free in three steps.</p>
  </div>
  <div class="test-main">
    <ol class="tflow" data-test-steps>${groupCard()}${testCard({
      n: 2,
      key: `${app.slug}-tester`,
      title: "Become a tester",
      text: "Press <strong>Become a tester</strong>.",
      tip: TRY_AGAIN,
      action: stepLink(app.test.optIn, "Open the test page", `${app.slug}-tester`),
      mock: mockOptIn(app, base),
    })}${testCard({
      n: 3,
      key: `${app.slug}-install`,
      title: "Install it",
      text: "Press <strong>Install</strong> on Google Play. Updates come by themselves.",
      action: playBadge(app.test.install, `${app.slug}-install`),
      mock: mockInstall(app, base),
      last: true,
    })}
    </ol>${testAsk([app], base, app)}
  </div>
</section>`;
}

/** /test/: every app open for testers, on one page. This is the link to share. */
function testPage() {
  const base = "../";
  const list = testApps();
  const one = list.length === 1;
  const names = joinAnd(list.map((a) => a.name));
  /** One row per app inside a card: its icon and name, a tick once done, and the step's link. */
  const rows = (kind, link) => `
            <ul class="tapps">${list
              .map(
                (a) => `
              <li style="${appStyle(a)}" data-step-state="${a.slug}-${kind}"><a class="tapp-id" href="${base}${a.slug}/">${appIcon(a, base, 40, kind === "tester" ? `icon-${a.slug}` : "")}<span>${esc(a.name)}</span></a><span class="tapp-done" aria-hidden="true">${svg.tick}</span>${link(a)}</li>`
              )
              .join("")}
            </ul>`;
  const iphone = list.some((a) => (a.platforms || []).includes("iOS") && !a.stores.appStore);
  const help = [
    [
      "The test page says I can't become a tester",
      "Google only lets in people who are in the testers group. Check that you joined the group with the same Google account the test page is using: the picture at the top right of both pages shows which account it is. Then wait a few minutes and reload the test page.",
    ],
    [
      "Google Play says the app can't be found",
      "Press <strong>Become a tester</strong> on the app's test page first. It can take a few minutes, now and then longer, before the app shows up on Google Play. Also check that the Play Store on your phone uses the same Google account: tap your picture at the top right of the Play Store to switch.",
    ],
    iphone && [
      "Can I test on an iPhone?",
      `Not yet. These tests run on Google Play, so they're for Android phones and tablets. <a href="${esc(mailto("Testing on iPhone"))}" data-contact data-topic="Testing on iPhone">Write to me</a> and I'll tell you when ${one ? "it reaches" : "they reach"} the App Store.`,
    ],
    [
      "Does it cost anything, and what do you see?",
      `It's free. Because I own the testers group, I can see the email address of the Google account you join with. I use it only to let you test ${esc(site.brand)} apps.`,
    ],
    [
      "How do I stop testing?",
      "Open the app's test page and press <strong>Leave the program</strong>, then uninstall the app if you like. You can leave the group from the group's page too.",
    ],
  ].filter(Boolean);

  const body = `
<section class="list-hero" aria-labelledby="test-title">
  <div class="wrap">
    <p class="crumb"><a href="${base}">← Home</a></p>
    <h1 id="test-title">Become a tester</h1>
    <p class="sec-lede">Get ${esc(names)} on your Android phone before ${one ? "it's" : "they're"} public. Free, in three steps.</p>
  </div>
</section>

<section class="wrap test test--page" aria-labelledby="steps-title">
  ${CRAYON}
  <h2 class="vh" id="steps-title">How to become a tester</h2>
  <ol class="tflow" data-test-steps>${groupCard()}${testCard({
    n: 2,
    key: list.map((a) => `${a.slug}-tester`).join(" "),
    title: "Become a tester",
    text: `Press <strong>Become a tester</strong>${one ? "" : " for each app you want"}.`,
    tip: TRY_AGAIN,
    action: rows("tester", (a) => stepLink(a.test.optIn, "Become a tester", `${a.slug}-tester`, "btn btn--line btn--sm")),
    mock: mockOptIn(one ? list[0] : null, base),
  })}${testCard({
    n: 3,
    key: list.map((a) => `${a.slug}-install`).join(" "),
    title: one ? "Install it" : "Install them",
    text: "Press <strong>Install</strong> on Google Play. Updates come by themselves.",
    action: rows("install", (a) => playBadge(a.test.install, `${a.slug}-install`, true)),
    mock: mockInstall(one ? list[0] : null, base),
    last: true,
  })}
  </ol>${testAsk(list, base)}
</section>

<section class="faq faq--app" id="help" aria-labelledby="help-title">
  <div class="wrap faq-grid">
    <div class="faq-side">
      <h2 class="sec-title" id="help-title">If something doesn't work</h2>
      <p>Still stuck? <a href="${esc(mailto("Help with testing"))}" data-contact data-topic="Help with testing">Write to me</a> and I'll sort it out with you.</p>
    </div>
    <div class="faq-list">${help.map(([q, a]) => `<details><summary>${esc(q)}</summary><div><p>${a}</p></div></details>`).join("")}</div>
  </div>
</section>

<section class="contact" id="contact" aria-labelledby="contact-title">
  <div class="wrap">
    <h2 id="contact-title">Found a bug, or have an idea?</h2>
    <a class="big-mail magnetic" href="${esc(mailto("Testing feedback"))}" data-contact data-topic="Testing feedback">${breakAtSign(site.email)}</a>
    <p>${esc(site.replyTime || "")}</p>
    ${postal("contact-address", true)}
  </div>
</section>`;

  return page({
    title: `Become a ${site.brand} tester: ${names} on Android`,
    description: `Get ${names} on Android before ${one ? "it goes" : "they go"} public. Join the testers group, become a tester on Google Play, and install. Free, in about two minutes.`,
    base,
    urlPath: "test/",
    body,
  });
}

function appPage(app) {
  const base = "../";
  const p = app.privacy;
  const rest = app.description.slice(1);

  const steps = app.howItWorks || [];
  const how = steps.length
    ? `
<section class="wrap block how" aria-labelledby="how-title">
  <h2 class="sec-title" id="how-title">How it works</h2>
  <ol class="flow" style="--n:${steps.length}">${steps.map((s) => `<li><strong>${md(s.title, app)}</strong><span>${md(s.text, app)}</span></li>`).join("")}</ol>
</section>`
    : "";

  const features = (app.features || []).length
    ? `
<section class="wrap block" aria-labelledby="features-title">
  <h2 class="sec-title" id="features-title">What you can do</h2>
  <ul class="features">${app.features.map((f) => `<li><h3>${md(f.title, app)}</h3><p>${md(f.text, app)}</p></li>`).join("")}</ul>
</section>`
    : "";

  const shots = app.screenshots.length
    ? `
<section class="block gallery" aria-labelledby="shots-title">
  <div class="wrap gallery-head">
    <h2 class="sec-title" id="shots-title">Inside the app</h2>
    <div class="gallery-nav" data-gallery-nav hidden>
      <button type="button" class="gallery-btn gallery-btn--back" data-dir="-1" aria-label="Previous screenshots">${svg.arrow}</button>
      <button type="button" class="gallery-btn" data-dir="1" aria-label="Next screenshots">${svg.arrow}</button>
    </div>
  </div>
  <ul class="shots" data-shots tabindex="0" aria-label="${esc(app.name)} screenshots">${app.screenshots
    .map((s, i) => {
      const size = imageSize(s.src);
      const alt = s.caption ? `${app.name}: ${s.caption}` : `${app.name} screenshot ${i + 1}`;
      return `<li><figure><img src="${base}assets/${esc(s.src)}"${size ? ` width="${size.w}" height="${size.h}"` : ""} alt="${esc(alt)}" loading="${i < 3 ? "eager" : "lazy"}" decoding="async">${s.caption ? `<figcaption>${esc(s.caption)}</figcaption>` : ""}</figure></li>`;
    })
    .join("")}
  </ul>
</section>`
    : "";

  // Plain facts, in one place, for people skimming and for AI assistants.
  const glance = [
    ["Kind of app", app.category],
    ["Works on", joinAnd((app.platforms || []).map((x) => (x === "iOS" ? "iPhone" : x)))],
    ["Price", app.price],
    ["Account", p.account?.required ? "Needed" : "Not needed"],
    ["Ads", p.ads ? "Yes" : "None"],
    ["Made by", site.brand],
    ["Status", app.stores.googlePlay || app.stores.appStore ? `On ${joinAnd([app.stores.googlePlay && "Google Play", app.stores.appStore && "the App Store"].filter(Boolean))}` : STATUS[app.status]],
  ].filter(([, v]) => v);

  const faq = app.faq.length
    ? `
<section class="faq faq--app" aria-labelledby="faq-title">
  <div class="wrap faq-grid">
    <div class="faq-side">
      <h2 class="sec-title" id="faq-title">Questions people ask</h2>
      <p>Not here? <a href="${esc(mailto(`${app.name} question`))}" data-contact data-topic="${esc(`Question about ${app.name}`)}">Email me</a> and I'll answer it myself.</p>
    </div>
    <div class="faq-list">${app.faq.map((f) => `<details><summary>${md(f.q, app)}</summary><div><p>${md(f.a, app)}</p></div></details>`).join("")}</div>
  </div>
</section>`
    : "";

  const body = `${appSection(app, base, 0, { headingLevel: 1, isPage: true })}
${testSection(app, base)}
${shots}
<section class="wrap block about-wrap" aria-labelledby="about-title">
  <h2 class="vh" id="about-title">About ${esc(app.name)}</h2>
  <div class="about">${rest.map((d) => `<p>${md(d, app)}</p>`).join("")}</div>
  <aside class="glance" aria-labelledby="glance-title">
    <h3 id="glance-title">At a glance</h3>
    ${factsList(glance)}
  </aside>
</section>
${how}
${features}
${faq}
<section class="wrap block" id="privacy-summary" aria-labelledby="privacy-title">
  <div class="privacy-block" style="--accent:${accentOf(app)}">
    <div>
      <h2 class="sec-title" id="privacy-title">Privacy</h2>
      <p class="sec-lede">${md(p.summary || "", app)}</p>
      <p class="actions"><a class="btn btn--solid" href="privacy/">Read the privacy policy</a>${p.account?.required ? `<a class="btn btn--line" href="delete-account/">Delete your account</a>` : ""}</p>
    </div>
    ${factsList(factRows(app))}
  </div>
</section>

<section class="contact contact--app" id="support" aria-labelledby="support-title">
  <div class="wrap">
    <h2 id="support-title">Questions, bugs or ideas for ${esc(app.name)}?</h2>
    <a class="big-mail magnetic" href="${esc(mailto(`${app.name} support`))}" data-contact data-topic="${esc(`${app.name} support`)}">${breakAtSign(site.email)}</a>
    <p>${esc(site.replyTime || "")}</p>
    ${postal("contact-address", true)}
  </div>
</section>`;

  return page({
    title: `${app.name}: ${app.tagline}`,
    description: `${app.tagline} ${app.description[0] || ""}`.slice(0, 300),
    base,
    urlPath: `${app.slug}/`,
    body,
    accent: accentOf(app),
    image: app.icon,
    jsonld: appLd(app),
  });
}

// ── Privacy policy ──────────────────────────────────────────────────────────
/** Who publishes the app, store by store, when a store account isn't the brand's (privacy.publishers). */
function publishedBy(app) {
  const B = esc(site.brand);
  const pub = app.privacy.publishers || {};
  const stores = [
    ["Android", "Google Play", pub.googlePlay],
    ["iOS", "the App Store", pub.appStore],
  ].filter(([plat]) => (app.platforms || []).includes(plat));
  if (!stores.some(([, , who]) => who && who !== site.brand)) return `The App is made and published by ${B} (“we”, “us”, “our”).`;
  const parts = stores.map(([, store, who], i) => (i ? `on ${store} by ${esc(who || site.brand)}` : `On ${store} it’s published by ${esc(who || site.brand)}`));
  return `The App is made by ${B} (“we”, “us”, “our”). ${parts.join(", and ")}. ${stores.length > 1 ? "It works the same way on both, and this policy covers both." : ""}`.trim();
}

function policySections(app) {
  const p = app.privacy;
  const N = esc(app.name);
  const mail = `<a href="mailto:${esc(site.email)}">${esc(site.email)}</a>`;
  const services = resolveServices(p.services);
  const local = p.storage === "device";
  const S = [];
  const add = (id, title, html) => S.push({ id, title, html });
  const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join("")}</ul>`;

  add(
    "overview",
    "Overview",
    `<p>This Privacy Policy explains what information <strong>${N}</strong> (“the App”) collects, how it’s used, and the choices you have. ${publishedBy(app)}</p>
     <p>It applies to the App on ${esc(joinAnd(app.platforms || ["mobile devices"]))}. By using the App you agree to this policy. If you don’t agree, please don’t use the App.</p>`
  );

  // What we collect
  const intro = p.collectedIntro
    ? `<p>${md(p.collectedIntro, app)}</p>`
    : local
      ? `<p>${N} works on your device. The information below is what you enter into the App. It’s saved on your phone and is <strong>never sent to us</strong>, so we can’t see it.</p>`
      : `<p>We collect the information below when you use the App. Most of it you give us directly, for example when you create an account or post something.</p>`;
  const table = p.collected.length
    ? `<table>
        <thead><tr><th scope="col">Information</th><th scope="col">Why</th><th scope="col">Where it’s kept</th></tr></thead>
        <tbody>${p.collected
          .map(
            (c) =>
              `<tr><td>${md(c.data, app)}</td><td data-label="Why">${md(c.why, app)}</td><td data-label="Where it’s kept">${md(
                c.where || (local ? "Only on your device" : "Our servers"),
                app
              )}</td></tr>`
          )
          .join("")}</tbody></table>`
    : `<p>The App does not collect any personal information.</p>`;
  const notCollected = (p.notCollected || []).length
    ? `<p>We do <strong>not</strong> collect:</p>${list(p.notCollected.map((x) => md(x, app)))}`
    : "";
  add("information-we-collect", "Information we collect", (p.collected.length ? intro : "") + table + notCollected);

  // How we use it
  const uses = p.uses?.length ? p.uses : [...new Set(p.collected.map((c) => c.why).filter(Boolean))];
  add(
    "how-we-use-information",
    "How we use your information",
    `${uses.length ? `<p>We use information only to run and improve the App:</p>${list(uses.map((u) => md(u, app)))}` : ""}
     <p>We don’t use your information for advertising, and we don’t make automated decisions about you that have legal or similarly significant effects.</p>
     ${
       local
         ? ""
         : `<p><strong>Legal bases (for users in the EU, UK and similar regions).</strong> We process your information to provide the service you signed up for (performance of a contract), to keep users safe and prevent abuse (legitimate interests), to meet legal obligations, and, where the law requires it, with your consent, for example for camera or location access. You can withdraw consent at any time.</p>`
     }`
  );

  // Permissions
  add(
    "permissions",
    "Device permissions",
    (p.permissions || []).length
      ? `<p>The App asks for these permissions only when a feature needs them. You can refuse, or turn them off later in your phone’s settings; only the related feature will stop working.</p>
         <table>
           <thead><tr><th scope="col">Permission</th><th scope="col">Why it’s needed</th></tr></thead>
           <tbody>${p.permissions.map((x) => `<tr><td>${md(x.name, app)}</td><td data-label="Why">${md(x.why, app)}</td></tr>`).join("")}</tbody>
         </table>`
      : `<p>${N} doesn’t ask for special permissions such as camera, location, contacts or microphone.</p>`
  );

  // Third parties
  add(
    "third-party-services",
    "Third-party services",
    services.length
      ? `<p>The App uses the services below. Each handles data under its own privacy policy, linked here.</p>
         <ul class="services">${services
           .map((s) => `<li><a href="${esc(s.policy)}" target="_blank" rel="noopener">${esc(s.name)}</a><span>${md(s.why, app)}</span></li>`)
           .join("")}</ul>`
      : `<p>The App doesn’t include third-party services or SDKs that collect your personal information.</p>`
  );

  // Ads, analytics, tracking
  add(
    "ads-analytics-tracking",
    "Ads, analytics and tracking",
    list([
      p.ads ? "The App shows ads. See the ad provider above for how ads are chosen." : "<strong>No ads.</strong> The App doesn’t show advertising.",
      p.analytics
        ? "The App uses analytics to understand, in aggregate, how it’s used. See the analytics provider above."
        : "<strong>No analytics.</strong> We don’t collect usage statistics about you.",
      p.tracking
        ? "The App may track you across other companies’ apps or websites, as described above, and will ask your permission where required."
        : "<strong>No tracking.</strong> We don’t track you across other companies’ apps or websites, and we don’t use your device’s advertising ID.",
    ])
  );

  // Sharing
  const sharing = p.sharing?.length
    ? p.sharing.map((x) => md(x, app))
    : local
      ? null
      : [
          "<strong>With service providers</strong> listed under Third-party services, only so they can run the App for us.",
          ...((p.extraSections || []).some((s) => /other (users|members)/i.test(s.title))
            ? ["<strong>With other users</strong>, as described under “What other members can see”."]
            : []),
          "<strong>For legal reasons</strong>, if the law requires it, or to protect the safety, rights or property of our users, the public or us.",
          "<strong>If the App changes hands</strong>, for example in a merger or sale. This policy would continue to apply to your information.",
        ];
  add(
    "sharing",
    "How we share information",
    `<p><strong>We do not sell, rent or trade your personal information.</strong> ${
      sharing ? "We share it only in these cases:</p>" + list(sharing) : "Your information stays on your device, so there is nothing for us to share. The only data that leaves your device is described under Third-party services.</p>"
    }`
  );

  for (const [i, x] of (p.extraSections || []).entries()) {
    add(
      "more-" + (i + 1),
      fill(x.title, app),
      (x.paragraphs || []).map((t) => `<p>${md(t, app)}</p>`).join("") + ((x.list || []).length ? list(x.list.map((t) => md(t, app))) : "")
    );
  }

  // Security
  add(
    "security",
    "How your data is stored and protected",
    `<p>${
      p.security
        ? md(p.security, app)
        : local
          ? `Your data is kept in ${N}’s private storage on your device, which other apps can’t read. Its safety also depends on your device, so we recommend using a screen lock and keeping your phone’s software up to date.`
          : "We use reasonable technical and organisational measures to protect your information, including encrypted connections (HTTPS). No system is perfectly secure, but we work to protect your data."
    }</p>${
      local && p.phoneBackup !== false
        ? `<p>If your phone’s backup is turned on (iCloud on iPhone, Google backup on Android), your phone may include ${N} data in that backup. Backups are handled by Apple or Google under your own account, not by us.</p>`
        : ""
    }`
  );

  // Retention
  add(
    "retention",
    "How long we keep data",
    `<p>${
      p.retention
        ? md(p.retention, app)
        : local
          ? "Your data stays on your device until you delete it."
          : "We keep your information while you use the App and delete it when it’s no longer needed, or when you ask us to."
    }</p>`
  );

  // Rights
  add(
    "your-rights",
    "Your rights and choices",
    local
      ? `<p>Because ${N} keeps your data only on your device, we don’t hold personal information about you. You can view, change or delete everything yourself, in the App.</p>
         <p>If you have any questions about your privacy, email ${mail}.</p>`
      : `<p>Depending on where you live (for example in the EU or UK under the GDPR, or in California under the CCPA), you may have the right to:</p>
         ${list([
           "access the personal information we hold about you and get a copy of it;",
           "correct information that’s wrong or incomplete;",
           "delete your information;",
           "object to or restrict how we use it;",
           "withdraw consent you’ve given us;",
           "complain to your local data protection authority.",
         ])}
         <p>To use any of these rights, email ${mail}. We’ll reply within 30 days, and we’ll never treat you differently for using them.</p>`
  );

  // Deletion
  const acc = p.account || {};
  add(
    "deleting-your-data",
    "Deleting your data",
    acc.required
      ? `<p>You can delete your account and personal information at any time. ${
          acc.inApp ? md(acc.inApp, app) + " You can also " : "To do this, "
        }follow the steps on our <a href="../delete-account/">account deletion page</a>, or email ${mail} from the address linked to your account.</p>
         ${(acc.deleted || []).length ? `<p>When your account is deleted, we remove:</p>${list(acc.deleted.map((x) => md(x, app)))}` : ""}
         ${(acc.kept || []).length ? `<p>We may keep some information when we must:</p>${list(acc.kept.map((x) => md(x, app)))}` : ""}
         <p>We complete deletion within ${acc.days || 30} days of your request.</p>`
      : `<p>${
          local
            ? `To delete all ${N} data, uninstall the App or clear its data in your phone’s settings. This is permanent.`
            : acc.inApp
              ? `${md(acc.inApp, app)} You can also email ${mail} and we’ll delete it within ${acc.days || 30} days.`
              : `To delete your data, email ${mail} and we’ll delete it within ${acc.days || 30} days.`
        }</p>`
  );

  // Children
  const age = p.minimumAge ?? 13;
  add(
    "children",
    "Children’s privacy",
    age === 0
      ? `<p>${N} is suitable for all ages. It doesn’t collect personal information from anyone, children under 13 included${local ? ": everything it saves stays on your device" : ""}. If you have a question about a child’s use of ${N}, contact ${mail}.</p>`
      : age >= 18
      ? `<p>You must be at least 18 years old to use ${N}. We don’t knowingly collect information from anyone under 18.${
          acc.required
            ? ` If you believe someone under 18 has an account, contact ${mail} and we’ll remove it.`
            : local
              ? ` ${N} sends nothing to us, so we hold no information about anyone, children included.`
              : ` If you believe someone under 18 has given us personal information, contact ${mail} and we’ll delete it.`
        }</p>`
      : `<p>${N} is not directed at children under ${age}, and we don’t knowingly collect personal information from them.${
          local ? "" : ` If you believe a child has given us personal information, contact ${mail} and we’ll delete it.`
        }</p>`
  );

  if (!local) {
    add(
      "international-transfers",
      "International data transfers",
      `<p>Our servers and service providers may be located outside your country, including in ${esc(
        p.serverLocation || "the United States"
      )}. Wherever your information is processed, it’s protected as described in this policy.</p>`
    );
  }

  add(
    "changes",
    "Changes to this policy",
    `<p>We may update this policy from time to time, for example when the App gets new features. We’ll change the “Last updated” date at the top, and if the changes are significant we’ll let you know in the App before they take effect.</p>`
  );

  add(
    "contact",
    "Contact us",
    `<p>If you have questions about this policy or your data, contact:</p>
     <p class="contact-block"><strong>${esc(site.brand)}</strong><br>${site.company ? companyName() + "<br>" : ""}Developer of ${N}<br>${site.company ? addressLines().map(esc).join("<br>") + "<br>" : site.location ? esc(site.location) + "<br>" : ""}${mail}</p>`
  );

  return S;
}

function documentPage({ app, base, heading, meta, lead, sections }) {
  const toc = sections.map((s, i) => `<li><a href="#${s.id}">${i + 1}. ${esc(s.title)}</a></li>`).join("");
  const article = sections
    .map((s, i) => `<section id="${s.id}"><h2><span class="n">${i + 1}.</span>${esc(s.title)}</h2>${s.html}</section>`)
    .join("\n");
  return `
<section class="doc-hero" style="${appStyle(app)};view-transition-name:sec-${app.slug}">
  <div class="wrap">
    <p class="crumb"><a href="${base}${app.slug}/">${appIcon(app, base, 32, `icon-${app.slug}`)}<span style="view-transition-name:name-${app.slug}">${esc(app.name)}</span></a></p>
    <h1>${esc(heading)}</h1>
    <p class="doc-meta">${meta}</p>
  </div>
</section>
<div class="wrap doc-layout">
  <nav class="toc" aria-labelledby="toc-title">
    <h2 id="toc-title">Contents</h2>
    <ol>${toc}</ol>
  </nav>
  <article class="prose">
${lead}
${article}
  </article>
</div>`;
}

function privacyPage(app) {
  const base = "../../";
  const p = app.privacy;
  const lead = `
    <section class="summary" aria-labelledby="summary-title">
      <h2 id="summary-title">Summary</h2>
      <p>${md(p.summary || "", app)}</p>
      ${factsList(factRows(app).slice(0, 6))}
    </section>`;
  return page({
    title: `${app.name} Privacy Policy`,
    description: `How ${app.name} collects, uses and protects your information.`,
    base,
    urlPath: `${app.slug}/privacy/`,
    body: documentPage({
      app,
      base,
      heading: "Privacy Policy",
      meta: `Effective ${fmtDate(p.effectiveDate)}. Last updated ${fmtDate(p.lastUpdated || p.effectiveDate)}.`,
      lead,
      sections: policySections(app),
    }),
    accent: accentOf(app),
    image: app.icon,
  });
}

function deletePage(app) {
  const base = "../../";
  const acc = app.privacy.account || {};
  const days = acc.days || 30;
  const subject = `Delete my ${app.name} account`;
  const bodyText = `Hello,\n\nPlease delete my ${app.name} account and the personal data linked to it.\n\nThe email address on my account: \nMy name in the app: \n\nThank you.`;
  const list = (items) => `<ul>${items.map((i) => `<li>${md(i, app)}</li>`).join("")}</ul>`;
  const sections = [
    {
      id: "how",
      title: "How to request deletion",
      html: `<ol class="steps">
        ${acc.inApp ? `<li><strong>In the app:</strong> ${md(acc.inApp, app)}</li>` : ""}
        <li><strong>${acc.inApp ? "Or by email" : "Email us"}:</strong> send a message to <a href="mailto:${esc(site.email)}">${esc(site.email)}</a> from the email address you signed up with, with the subject “${esc(subject)}”.</li>
        <li>We may reply to confirm the account is yours, so nobody else can delete it.</li>
        <li>We delete your account and personal data within <strong>${days} days</strong>, and email you when it’s done.</li>
      </ol>
      <p><a class="btn btn--solid" href="${esc(mailto(subject, bodyText))}">Email a deletion request</a></p>`,
    },
  ];
  if ((acc.deleted || []).length) sections.push({ id: "deleted", title: "What we delete", html: list(acc.deleted) });
  if ((acc.kept || []).length) sections.push({ id: "kept", title: "What we may keep, and why", html: list(acc.kept) });
  sections.push({
    id: "more",
    title: "More about your privacy",
    html: `<p>For everything else about how ${esc(app.name)} handles your data, read the <a href="../privacy/">${esc(app.name)} Privacy Policy</a>.</p>`,
  });
  return page({
    title: `Delete your ${app.name} account`,
    description: `How to delete your ${app.name} account and personal data.`,
    base,
    urlPath: `${app.slug}/delete-account/`,
    body: documentPage({
      app,
      base,
      heading: "Delete your account",
      meta: `You can ask us to delete your ${esc(app.name)} account and its data at any time, free of charge.`,
      lead: "",
      sections,
    }),
    accent: accentOf(app),
  });
}

function notFoundPage() {
  const base = SITE_PATH; // absolute, because this page is shown at any address
  const body = `
<div class="wrap notfound">
  <h1>Page not found</h1>
  <p>The link may be old or mistyped. These pages do exist:</p>
  <ul>
    <li><a href="${base}">Home</a></li>
    <li><a href="${base}apps/">All apps</a></li>
    ${apps.map((a) => `<li><a href="${base}${a.slug}/privacy/">${esc(a.name)} privacy policy</a></li>`).join("")}
  </ul>
</div>`;
  return page({ title: `Page not found`, description: "Page not found.", base, urlPath: "404.html", body });
}

// ── Write everything ────────────────────────────────────────────────────────
function write(rel, content) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync(ASSETS, path.join(OUT, "assets"), { recursive: true, filter: (src) => !path.basename(src).startsWith(".") });
write(".nojekyll", ""); // tells GitHub Pages to serve the files as they are
// Site-ownership files from Google Search Console (googleXXXX.html) and Bing
// Webmaster Tools (BingSiteAuth.xml): keep them next to build.js and they're
// published at the top of the site. Deleting one can undo the verification.
for (const f of fs.readdirSync(ROOT)) {
  if (/^google[0-9a-f]+\.html$/.test(f) || f === "BingSiteAuth.xml") fs.copyFileSync(path.join(ROOT, f), path.join(OUT, f));
}
if (!fs.existsSync(path.join(ASSETS, "favicon.svg"))) {
  write("assets/favicon.svg", brandMark(64).replace('<svg class="brand-mark"', '<svg xmlns="http://www.w3.org/2000/svg"').replace(' aria-hidden="true"', "") + "\n");
}
write("index.html", homePage());
write("apps/index.html", appsPage());
write("404.html", notFoundPage());

const urls = ["", "apps/"];
if (testApps().length) {
  write("test/index.html", testPage());
  urls.push("test/");
}
for (const app of apps) {
  write(`${app.slug}/index.html`, appPage(app));
  write(`${app.slug}/privacy/index.html`, privacyPage(app));
  urls.push(`${app.slug}/`, `${app.slug}/privacy/`);
  if (app.privacy.account?.required) {
    write(`${app.slug}/delete-account/index.html`, deletePage(app));
    urls.push(`${app.slug}/delete-account/`);
  }
}
write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${esc(site.url + "/" + u)}</loc></url>`)
    .join("\n")}\n</urlset>\n`
);
// Every crawler is welcome, including the ones AI assistants use to find and
// cite pages (ChatGPT, Claude, Perplexity, Gemini, Apple, Bing).
const AI_BOTS = ["OAI-SearchBot", "ChatGPT-User", "GPTBot", "Claude-SearchBot", "Claude-User", "ClaudeBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot", "Applebot-Extended", "Bingbot"];
write("robots.txt", `User-agent: *\nAllow: /\n\n${AI_BOTS.map((b) => `User-agent: ${b}`).join("\n")}\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);

// llms.txt: a plain-text summary of the site for AI assistants (llmstxt.org).
const llms = [
  `# ${site.brand}`,
  "",
  `> ${plain(site.intro)}`,
  "",
  `${site.brand} is run by ${site.developer}, an independent developer.${site.company ? ` Company: ${site.company}, ${addressLines().join(", ")}.` : ""} Contact: ${site.email}. Every app has its own page and its own privacy policy.`,
  "",
  "## Apps",
  "",
  ...apps.map((a) => `- [${a.name}](${site.url}/${a.slug}/): ${plain(a.description[0], a)}`),
  "",
  "## Privacy policies",
  "",
  ...apps.map((a) => `- [${a.name} privacy policy](${site.url}/${a.slug}/privacy/): ${plain(a.privacy.summary || "", a)}`),
  "",
  ...apps.flatMap((a) => {
    const facts = [
      a.category && `Kind of app: ${a.category}`,
      a.platforms?.length && `Works on: ${joinAnd(a.platforms.map((x) => (x === "iOS" ? "iPhone" : x)))}`,
      a.price && `Price: ${a.price}`,
      `Account: ${a.privacy.account?.required ? "needed" : "not needed"}`,
      `Ads: ${a.privacy.ads ? "yes" : "none"}`,
      a.stores.googlePlay ? `Google Play: ${a.stores.googlePlay}` : "",
      a.stores.appStore ? `App Store: ${a.stores.appStore}` : "",
      !(a.stores.googlePlay || a.stores.appStore) ? `Status: ${STATUS[a.status] || "Coming soon"}` : "",
      a.test ? `How to test it on Android: ${site.url}/test/` : "",
    ].filter(Boolean);
    return [
      `## ${a.name}`,
      "",
      ...a.description.map((d) => plain(d, a)),
      "",
      ...facts.map((f) => `- ${f}`),
      ...(a.features || []).map((f) => `- ${plain(f.title, a)}: ${plain(f.text, a)}`),
      "",
      ...(a.faq.length ? ["### Questions people ask", "", ...a.faq.flatMap((f) => [`**${plain(f.q, a)}**`, plain(f.a, a), ""])] : []),
    ];
  }),
].join("\n");
write("llms.txt", llms.replace(/\n{3,}/g, "\n\n").trim() + "\n");

// ── Report ──────────────────────────────────────────────────────────────────
console.log(`\n✔ Built ${urls.length} pages into docs/\n`);
if (testApps().length) console.log(`  Testers page (the one link to share):        ${site.url}/test/\n`);
for (const app of apps) {
  console.log(`  ${app.name}`);
  console.log(`    App page (use as Support / Marketing URL):  ${site.url}/${app.slug}/`);
  console.log(`    Privacy policy URL:                         ${site.url}/${app.slug}/privacy/`);
  if (app.privacy.account?.required) console.log(`    Delete-account URL (Google Play):           ${site.url}/${app.slug}/delete-account/`);
  console.log("");
}
for (const w of warnings) console.warn("⚠ " + w + "\n");

// ── Preview server ──────────────────────────────────────────────────────────
if (process.argv.includes("--serve")) {
  const port = Number(process.env.PORT) || 4321;
  const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain" };
  http
    .createServer((req, res) => {
      let rel = decodeURIComponent(new URL(req.url, "http://x").pathname);
      if (SITE_PATH !== "/" && rel.startsWith(SITE_PATH)) rel = "/" + rel.slice(SITE_PATH.length);
      let file = path.normalize(path.join(OUT, rel));
      if (!file.startsWith(OUT)) return res.writeHead(403).end();
      if (fs.existsSync(file) && fs.statSync(file).isDirectory()) {
        if (!rel.endsWith("/")) return res.writeHead(301, { Location: req.url + "/" }).end();
        file = path.join(file, "index.html");
      }
      const found = fs.existsSync(file);
      if (!found) file = path.join(OUT, "404.html");
      res.writeHead(found ? 200 : 404, { "Content-Type": types[path.extname(file)] || "application/octet-stream" });
      fs.createReadStream(file).pipe(res);
    })
    .listen(port, () => console.log(`Preview: http://localhost:${port}${SITE_PATH}   (press Ctrl+C to stop)\n`));
}
