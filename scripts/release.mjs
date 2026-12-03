// Publishes src/plugin.js as plugins/tasks/haryai/<meta.version>/plugin.js
// and rebuilds index.json with New API's own indexer (tools/pluginindex in
// QuantumNous/new-api-plugins), which compiles every version the way a
// gateway does. A published version is never changed: if its plugin.js
// differs from src/plugin.js, bump meta.version and write that version's
// CHANGELOG.md and CHANGELOG.zh-CN.md first.
//
//   node scripts/release.mjs [<new-api checkout>]     (default ~/hongqiao/new-api)
//
// Needs git and go. Commits nothing.
import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";

const ROOT = resolve(dirname(new URL(import.meta.url).pathname), "..");
const NEWAPI = resolve(process.argv[2] ?? join(homedir(), "hongqiao/new-api"));
const src = join(ROOT, "src/plugin.js");
const { meta } = await import(src);
const dir = join(ROOT, "plugins/tasks", meta.key, meta.version);
const published = join(dir, "plugin.js");

if (existsSync(published) && readFileSync(published, "utf8") !== readFileSync(src, "utf8"))
  throw new Error(`${meta.version} is published and differs from src/plugin.js: bump meta.version`);
for (const f of ["CHANGELOG.md", "CHANGELOG.zh-CN.md"])
  if (!existsSync(join(dir, f))) throw new Error(`write ${join("plugins/tasks", meta.key, meta.version, f)} first`);
mkdirSync(dir, { recursive: true });
copyFileSync(src, published);

// The indexer wants new-api as a sibling of the plugins repo (its go.mod
// replace directive): both go into a scratch directory.
const tmp = join(ROOT, ".tmp");
rmSync(tmp, { recursive: true, force: true });
mkdirSync(tmp);
execFileSync("git", ["clone", "-q", "--depth", "1", "https://github.com/QuantumNous/new-api-plugins", join(tmp, "new-api-plugins")], { stdio: "inherit" });
symlinkSync(NEWAPI, join(tmp, "new-api"));
execFileSync("go", ["run", ".", "generate", ROOT], { cwd: join(tmp, "new-api-plugins/tools/pluginindex"), stdio: "inherit", env: { ...process.env, GOWORK: "off" } });
rmSync(tmp, { recursive: true, force: true });
// The indexer names every source "New API Official Plugins"; this one is
// HaryAI's (a display field, outside every hash).
const indexFile = join(ROOT, "index.json");
const index = JSON.parse(readFileSync(indexFile, "utf8"));
index.name = "HaryAI";
writeFileSync(indexFile, JSON.stringify(index, null, 2) + "\n");
console.log(`plugins/tasks/${meta.key}/${meta.version}/plugin.js and index.json written`);
