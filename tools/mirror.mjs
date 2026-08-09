// Mirror rendered portland.gov pages + same-origin assets into site/root/,
// preserving path structure so root-relative URLs work when site/root is served as web root.
// Usage: node tools/mirror.mjs <url> [<url> ...]
import { chromium } from "playwright-core";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..", "site", "root");
const targets = process.argv.slice(2);
if (targets.length === 0) {
  console.error("usage: node tools/mirror.mjs <url> [...]");
  process.exit(2);
}

const external = new Map(); // host -> count, for later review
let assetCount = 0;

function assetPath(u) {
  let p = decodeURIComponent(u.pathname);
  if (p.endsWith("/")) p += "index.html";
  return p;
}

const browser = await chromium.launch({ executablePath: EDGE, headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });

page.on("response", (res) => {
  (async () => {
    const u = new URL(res.url());
    if (u.hostname !== "www.portland.gov") {
      external.set(u.hostname, (external.get(u.hostname) ?? 0) + 1);
      return;
    }
    if (!res.ok()) return;
    if (res.request().resourceType() === "document") return; // saved via page.content()
    const body = await res.body().catch(() => null);
    if (!body) return;
    const file = join(rootDir, assetPath(u));
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, body);
    assetCount++;
  })().catch(() => {});
});

for (const target of targets) {
  console.log("loading", target);
  await page.goto(target, { waitUntil: "networkidle", timeout: 90000 }).catch((e) => {
    console.log("  (networkidle timeout tolerated:", e.message.split("\n")[0], ")");
  });
  await page.waitForTimeout(2000);
  const html = await page.content();
  const p = decodeURIComponent(new URL(target).pathname).replace(/\/$/, "");
  const file = join(rootDir, p, "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html, "utf8");
  console.log("PAGE saved:", p + "/index.html", `(${html.length} bytes)`);
}

await browser.close();
console.log(`ASSETS saved: ${assetCount}`);
console.log("EXTERNAL hosts (not mirrored):");
for (const [h, n] of [...external.entries()].sort((a, b) => b[1] - a[1])) {
  console.log(`  ${h}: ${n}`);
}
