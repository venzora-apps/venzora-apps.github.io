#!/usr/bin/env node
/**
 * Starts a new app from the template.
 *
 *   npm run new -- "My App Name"
 *
 * Creates content/apps/my-app-name.js. Fill it in, then run: npm run build
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const name = process.argv.slice(2).join(" ").trim();

if (!name) {
  console.error('\nGive the app a name, e.g.:  npm run new -- "My App Name"\n');
  process.exit(1);
}

const slug = name
  .toLowerCase()
  .normalize("NFKD")
  .replace(/[^\w\s-]/g, "")
  .trim()
  .replace(/[\s_]+/g, "-")
  .replace(/-+/g, "-")
  .replace(/^-|-$/g, "");

if (!slug) {
  console.error("\nThat name doesn't contain any letters or numbers to make a web address from.\n");
  process.exit(1);
}

const file = path.join(ROOT, "content", "apps", `${slug}.js`);
if (fs.existsSync(file)) {
  console.error(`\ncontent/apps/${slug}.js already exists. Open it and edit it instead.\n`);
  process.exit(1);
}

const today = new Date().toISOString().slice(0, 10);
const template = fs
  .readFileSync(path.join(ROOT, "content", "apps", "_template.js"), "utf8")
  .replace(/^\/\/ ─+\n\/\/  TEMPLATE[\s\S]*?\/\/ ─+\n\n/, "")
  .replace("__NAME__", name.replace(/"/g, '\\"'))
  .replace("__SLUG__", slug)
  .replace('effectiveDate: "2026-01-01"', `effectiveDate: "${today}"`);

fs.writeFileSync(file, template);
console.log(`
✔ Created content/apps/${slug}.js

Next:
  1. Open content/apps/${slug}.js and fill in the details.
  2. Put the app icon in assets/icons/ (square, 512×512) and set icon: "icons/<file>".
  3. Run:  npm run preview    and check it at http://localhost:4321/${slug}/
  4. Publish:  git add -A && git commit -m "Add ${name}" && git push

The privacy policy will be at: <your site>/${slug}/privacy/
`);
