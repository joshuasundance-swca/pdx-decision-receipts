// Screenshot a URL with Edge. Usage: node tools/shot.mjs <url> <outfile.png> [fullpage]
import { chromium } from "playwright-core";

const EDGE = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
const [url, out, full] = process.argv.slice(2);
const browser = await chromium.launch({ executablePath: EDGE, headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
await page.goto(url, { waitUntil: "networkidle", timeout: 60000 }).catch(() => {});
await page.waitForTimeout(1000);
await page.screenshot({ path: out, fullPage: full === "fullpage" });
await browser.close();
console.log("saved", out);
