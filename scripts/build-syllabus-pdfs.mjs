// Regenerates the downloadable syllabus PDFs in public/downloads/syllabus/.
//
// Usage (with the dev server running on port 3000):
//   npm i -D playwright      # once
//   node scripts/build-syllabus-pdfs.mjs
//
// Each PDF is printed from the /syllabus/<slug> page, so editing a course in
// src/lib/site-data.ts and re-running this script keeps the PDFs in sync.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ?? "playwright");

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BASE = process.env.SITE_URL ?? "http://localhost:3000";
const outDir = path.join(root, "public/downloads/syllabus");
fs.mkdirSync(outDir, { recursive: true });

const catalog = fs.readFileSync(path.join(root, "src/lib/studio.ts"), "utf8");
const slugs = [...catalog.matchAll(/^    slug: "([^"]+)"/gm)].map((m) => m[1]);
if (!slugs.length) throw new Error("No course slugs found in src/lib/studio.ts");

const browser = await chromium.launch(
  process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
);
const page = await browser.newPage();
for (const slug of slugs) {
  await page.goto(`${BASE}/syllabus/${slug}`, { waitUntil: "networkidle" });
  // Print only the syllabus document, without the site header, footer and floating buttons.
  await page.evaluate(() => {
    const doc = document.querySelector("main.syllabus-doc");
    if (doc) document.body.replaceChildren(doc);
    document.documentElement.style.background = "#fff";
    document.body.style.background = "#fff";
  });
  await page.emulateMedia({ media: "print" });
  await page.pdf({
    path: path.join(outDir, `${slug}.pdf`),
    format: "A4",
    margin: { top: "16mm", bottom: "16mm", left: "14mm", right: "14mm" },
    printBackground: true,
  });
  console.log("✓", slug);
}
await browser.close();
