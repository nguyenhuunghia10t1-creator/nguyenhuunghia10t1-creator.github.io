// Publish only the selected subtree. The checkout, production homepage and DNS file remain untouched.
import { spawnSync } from "node:child_process";
import { resolve, relative, join } from "node:path";
import {
  existsSync,
  readdirSync,
  readFileSync,
  statSync,
  mkdirSync,
} from "node:fs";
import { randomUUID, createHash } from "node:crypto";
import assert from "node:assert/strict";
const repo =
  "https://github.com/nguyenhuunghia10t1-creator/nguyenhuunghia10t1-creator.github.io.git";
const target = process.argv[2];
assert.ok(["tank-war", "tank-war-beta"].includes(target));
const site = resolve(".pages");
mkdirSync("checks", { recursive: true });
const env = {
  ...process.env,
  GIT_INDEX_FILE: resolve("checks", randomUUID() + ".idx"),
};
function git(...args) {
  const o = spawnSync("git", ["-C", site, ...args], { encoding: "utf8", env });
  if (o.status !== 0) throw new Error(o.stderr || String(o.error));
  return o.stdout.trim();
}
if (!existsSync(site))
  assert.equal(
    spawnSync("git", [
      "clone",
      "--no-checkout",
      "--depth=1",
      "--branch",
      "main",
      repo,
      site,
    ]).status,
    0,
  );
assert.equal(git("remote", "get-url", "origin"), repo);
git("fetch", "--depth=1", "origin", "main");
const parent = git("rev-parse", "FETCH_HEAD");
assert.equal(git("show", parent + ":CNAME"), "verdefsoft.me");
git("read-tree", parent);
const old = git("ls-tree", "-r", "--name-only", parent, target)
  .split("\n")
  .filter(Boolean);
const prefix = target + "/";
const previous = old.includes(prefix + "release.json")
  ? JSON.parse(git("show", parent + ":" + prefix + "release.json"))
  : null;
if (!previous && old.length) {
  assert.deepEqual(old, ["tank-war/index.html"]);
  assert.equal(
    git("rev-parse", parent + ":tank-war/index.html"),
    "194683526f810273df1b7bad5187e8b6c79a7031",
  );
}
if (previous) {
  assert.equal(previous.project, "iron-dusk-v2");
  for (const [path, digest] of Object.entries(previous.files)) {
    const res = spawnSync(
      "git",
      ["-C", site, "show", parent + ":" + prefix + path],
      { env, maxBuffer: 16 * 1024 * 1024 },
    );
    assert.equal(res.status, 0);
    assert.equal(
      createHash("sha256").update(res.stdout).digest("hex"),
      digest,
      "Remote file changed separately: " + path,
    );
  }
  assert.deepEqual(
    old.sort(),
    [...Object.keys(previous.files), "release.json"]
      .map((f) => prefix + f)
      .sort(),
  );
}
const dist = resolve("dist");
const files = {};
for (const f of readdirSync(dist, { recursive: true })) {
  const file = join(dist, f);
  if (!statSync(file).isFile()) continue;
  const path = relative(dist, file).replaceAll("\\", "/");
  assert.ok(!path.startsWith(".") && !path.includes(".."));
  files[path] = createHash("sha256").update(readFileSync(file)).digest("hex");
}
assert.ok(files["index.html"] && files["CREDITS.txt"]);
for (let i = 0; i < 24; i++) assert.ok(files["fleet/" + i + ".glb"]);
if (target === "tank-war") {
  const beta = JSON.parse(git("show", parent + ":tank-war-beta/release.json"));
  assert.deepEqual(files, beta.files, "Production must match beta");
}
const manifest = resolve("checks", target + "-release.json");
const { writeFileSync } = await import("node:fs");
writeFileSync(
  manifest,
  JSON.stringify({ project: "iron-dusk-v2", files }, null, 2),
);
for (const path of old) git("update-index", "--force-remove", "--", path);
for (const name of [...Object.keys(files), "release.json"]) {
  const blob = git(
    "hash-object",
    "-w",
    "--no-filters",
    name === "release.json" ? manifest : join(dist, name),
  );
  git("update-index", "--add", "--cacheinfo", "100644", blob, prefix + name);
}
const tree = git("write-tree");
const paths = git("diff", "--name-only", parent, tree)
  .split("\n")
  .filter(Boolean);
assert.ok(paths.every((f) => f.startsWith(prefix)));
if (!paths.length) {
  console.log("Already current");
  process.exit(0);
}
console.log(
  paths.length,
  "changed paths confined to",
  target,
  "parent",
  parent,
);
const sha = git(
  "commit-tree",
  tree,
  "-p",
  parent,
  "-m",
  "Publish Iron Dusk 2.2 at /" + target + "/",
);
git("push", "origin", sha + ":refs/heads/main");
assert.ok(git("ls-remote", "origin", "refs/heads/main").startsWith(sha));
console.log("Verified", sha);
