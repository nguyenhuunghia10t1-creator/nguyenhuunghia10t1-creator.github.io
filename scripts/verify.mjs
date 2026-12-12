import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { setTimeout as wait } from "node:timers/promises";
import assert from "node:assert/strict";
const target = process.argv[2];
assert.ok(["tank-war", "tank-war-beta"].includes(target));
const base = "https://verdefsoft.me/" + target + "/";
const expected = JSON.parse(readFileSync("checks/" + target + "-release.json"));
const hash = (b) => createHash("sha256").update(b).digest("hex");
let pending = [
  "index.html",
  ...Object.keys(expected.files).filter((f) => f !== "index.html"),
];
for (let attempt = 1; attempt <= 14 && pending.length; attempt++) {
  const batch = pending;
  pending = [];
  if (attempt > 1) await wait(12000);
  async function work() {
    while (batch.length) {
      const file = batch.shift(),
        url = base + (file === "index.html" ? "" : file);
      try {
        const result = await fetch(url, { signal: AbortSignal.timeout(25000) });
        if (
          !result.ok ||
          hash(Buffer.from(await result.arrayBuffer())) !== expected.files[file]
        )
          pending.push(file);
      } catch {
        pending.push(file);
      }
    }
  }
  await Promise.all(Array.from({ length: 5 }, work));
  console.log(
    "Check",
    attempt,
    "remaining",
    pending.length,
    pending.slice(0, 4),
  );
}
assert.equal(pending.length, 0);
assert.equal((await fetch("https://verdefsoft.me/")).status, 200);
console.log(base, Object.keys(expected.files).length, "files verified");
