import { chromium } from "playwright-core";
import fs from "node:fs";
import assert from "node:assert/strict";
fs.mkdirSync("checks", { recursive: true });
const base = process.argv[2] || "http://127.0.0.1:5192/";
const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
  args: [
    "--enable-unsafe-swiftshader",
    "--ignore-gpu-blocklist",
    "--disable-background-timer-throttling",
  ],
});
const errors = [];
async function page() {
  const p = await browser.newPage({ viewport: { width: 1366, height: 768 } });
  p.on("pageerror", (e) => {
    console.error(e);
    errors.push(e.message);
  });
  p.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning")
      console.log(m.text().slice(0, 600));
  });
  p.on("response", (r) => {
    if (r.status() > 399) {
      console.log("HTTP", r.status(), r.url());
      errors.push(r.url());
    }
  });
  p.setDefaultTimeout(40000);
  return p;
}
const shot = async (p, name) => {
  await p.waitForTimeout(1600);
  await p.screenshot({ path: "checks/" + name + ".jpg", quality: 86 });
  console.log("Captured", name);
};
const click = (p, k) =>
  p
    .locator('[data-do="' + k + '"]')
    .first()
    .click();
try {
  const p = await page();
  await p.goto(base, { waitUntil: "networkidle" });
  await p.waitForSelector('[data-do="solo"]');
  await shot(p, "home");
  await click(p, "lang");
  assert.equal(await p.locator("html").getAttribute("lang"), "en");
  await click(p, "lang");
  await click(p, "garage");
  await click(p, "pick:5");
  await shot(p, "garage");
  await p.selectOption("#nation", "6");
  assert.equal(await p.locator(".picker button").count(), 1);
  await p.waitForSelector('[data-do="pick:14"].on');
  const onlyNew = process.argv.includes("--expansion");
  await p.selectOption("#nation", onlyNew ? "-2" : "-1");
  assert.equal(await p.locator(".picker button").count(), onlyNew ? 12 : 24);
  if (process.argv.includes("--fleet") || onlyNew)
    for (let i = onlyNew ? 12 : 0; i < 24; i++) {
      await click(p, "pick:" + i);
      await p.waitForLoadState("networkidle");
      await shot(p, "tank" + i);
    }
  await click(p, "pick:23");
  await click(p, "solo");
  await shot(p, "solo");
  await click(p, "start");
  await p.waitForSelector("body.play", { state: "attached" });
  await p.keyboard.down("w");
  await p.waitForTimeout(500);
  await p.keyboard.up("w");
  await shot(p, "battle");
  await p.keyboard.press("e");
  await p.keyboard.press("Space");
  await p.waitForTimeout(700);
  if (!(await p.locator("dialog").isVisible()))
    await p.keyboard.press("Escape");
  await p.waitForTimeout(600);
  if (!(await p.locator("dialog").isVisible()))
    await p.keyboard.press("Escape");
  await p.locator('dialog [data-do="back"]').click();
  if (base.startsWith("https:")) {
    await click(p, "online");
    await p.fill("#name", "Player A");
    await click(p, "create");
    await p.waitForSelector(".room .code");
    const q = await page();
    await q.goto(p.url(), { waitUntil: "networkidle" });
    await q.fill("#name", "Player B");
    await click(q, "join");
    await q.waitForSelector("body.room .code");
    await p.selectOption("#mode", "rounds");
    for (let i = 0; i < 6; i++) {
      await click(p, "bot:" + (i % 2));
      await p.waitForFunction(
        (n) => document.querySelectorAll(".member").length === n,
        i + 3,
      );
    }
    await q.waitForFunction(
      () => document.querySelectorAll(".member").length === 8,
    );
    await Promise.all(
      [p, q].map((page) => page.waitForLoadState("networkidle")),
    );
    await q.selectOption("#roomModel", "21");
    await p.selectOption("#roomModel", "23");
    for (const page of [p, q])
      await page.waitForFunction(() => {
        const names = Array.from(
          document.querySelectorAll(".member span:nth-child(2)"),
          (el) => el.textContent,
        );
        return (
          names.includes("E 65 Zwilling") && names.includes("VK 168.01 (P)")
        );
      });
    await q.waitForTimeout(800);
    await click(q, "ready");
    await click(p, "ready");
    await p.waitForFunction(() =>
      [...document.querySelectorAll(".member .ok")].every(
        (el) => el.textContent === "✓",
      ),
    );
    await shot(p, "room");
    await click(p, "launch");
    await Promise.all(
      [p, q].map((a) => a.waitForSelector("body.play", { state: "attached" })),
    );
    for (const page of [p, q]) await page.keyboard.down("w");
    await q.waitForTimeout(2400);
    await shot(q, "multiplayer");
    await p.keyboard.press("e");
    await p.waitForTimeout(1800);
    for (const page of [p, q]) await page.keyboard.up("w");
    await q.close();
    console.log(
      "Two independent Chrome contexts and 6 bots started an elimination match",
    );
  }
  console.log("Errors", errors);
  assert.equal(errors.length, 0);
} finally {
  await browser.close();
}
