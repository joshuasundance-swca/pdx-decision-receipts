// Render the print-styled HTML notice to PDF with Edge via playwright-core.
// Usage: node tools/pdf.mjs [srcHtml] [outPdf]
import { chromium } from "playwright-core";
import { pathToFileURL } from "node:url";
import path from "node:path";
import fs from "node:fs";

const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const ROOT = process.cwd();

const src =
  process.argv[2] || path.join(ROOT, "pdf", "src", "lu-26-880412-ad.html");
const out =
  process.argv[3] ||
  path.join(ROOT, "pdf", "LU-26-880412-AD-DECISION-NOTICE.pdf");

if (!fs.existsSync(src)) {
  console.error("source HTML not found:", src);
  process.exit(1);
}
fs.mkdirSync(path.dirname(out), { recursive: true });

const browser = await chromium.launch({ executablePath: EDGE, headless: true });
const page = await browser.newPage();
await page.goto(pathToFileURL(src).href, {
  waitUntil: "networkidle",
  timeout: 60000,
});
await page.emulateMedia({ media: "print" });

// Chromium does not implement CSS @page margin boxes (so `counter(page)` and a
// CSS-only running footer never render). The equivalent that DOES render in
// Edge/Chromium is the print footer template, which repeats on every page and
// supplies the real page number via .pageNumber.
const footerTemplate = `
<div style="width:100%;font-family:Georgia,'Times New Roman',serif;font-size:7.5pt;
            color:#333;text-align:center;line-height:1.35;padding:0 1in;">
  <div>CONCEPT DEMONSTRATION &mdash; HYPOTHETICAL AI USE &mdash; NOT AN OFFICIAL CITY OF PORTLAND DOCUMENT</div>
  <div>Decision Notice for LU 26-880412 AD &nbsp;&middot;&nbsp; Page <span class="pageNumber"></span></div>
</div>`;

await page.pdf({
  path: out,
  format: "Letter",
  printBackground: true,
  margin: { top: "0.8in", bottom: "0.9in", left: "1in", right: "1in" },
  displayHeaderFooter: true,
  headerTemplate: "<div></div>",
  footerTemplate,
});
await browser.close();

const bytes = fs.statSync(out).size;
console.log(`wrote ${out} (${bytes} bytes)`);
if (bytes < 5000) {
  console.error("PDF suspiciously small");
  process.exit(1);
}
