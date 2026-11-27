// DealBeacon's hand-in program (Node 22, standard library only). It takes
// the static site in app/ and the screenshots in screenshots/ beside this
// file, copies both to the output directory, and writes dossier.json there
// with the vendored make.fun library — the summary the judge reads. The
// output directory is /output in the grader, or MAKEFUN_OUTPUT_DIR outside
// it. It writes the same bytes on every run: no clock, no randomness.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

// The repository root is the directory this file sits in, so every path below resolves relative to it.
const root = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function mustExist(path, what) {
  if (!existsSync(path)) throw new Error(`missing ${what}: ${path}`);
}

mustExist(join(root, "app", "index.html"), "app/index.html");
mustExist(join(root, "app"), "app/");

mkdirSync(out, { recursive: true });
cpSync(join(root, "app"), join(out, "app"), { recursive: true });

const shotsDir = join(out, "screenshots");
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), shotsDir, { recursive: true });
}

// The scorer's own caps: the dossier text is capped, screenshots are at
// most 4 files of 256 KiB, app/ at most 993 files and 16 MiB in all.
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, "dossier.json"), dossier);

const shotCount = readdirSync(shotsDir).filter((f) => statSync(join(shotsDir, f)).isFile()).length;
const appFiles = readdirSync(join(out, "app"), { recursive: true }).length;
console.log(`DealBeacon handed in: ${appFiles} app file(s), ${shotCount} screenshot(s), dossier.json (${dossier.length} bytes)`);
