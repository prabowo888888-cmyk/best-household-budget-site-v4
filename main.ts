// SakuKeluarga entry (Node 22, standard library only). The site lives in app/ as plain
// static files: index.html plus its own scripts and stylesheet, no build step, nothing
// loaded from the network. This program hands the entry in: it copies app/ and
// screenshots/ from beside this file into the output directory and writes
// dossier.json there with the vendored make.fun library. vendor/makefun-frontend.ts
// must stay exactly as the kit shipped it: the scorer rebuilds the dossier with its
// own copy and compares the two byte for byte.
//
// Run it outside the grader with MAKEFUN_OUTPUT_DIR set:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Inside the grader MAKEFUN_OUTPUT_DIR is unset and /output is used. The program
// writes only inside that directory, never beside this file: the grader runs the
// repository read-only, so any write outside the output directory fails the run.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Caps mirror the scorer's gate: at most 4 screenshots, each at most 256 KiB;
// app/ at most 993 files and directories and 16 MiB in total. The dossier text is
// capped at 160 KiB so the judge's outline stays readable.
const dossierPath = join(out, 'dossier.json');
writeFileSync(
  dossierPath,
  buildDossier(out, { text_max_bytes: 163840, screenshots: { max: 4, max_bytes: 262144 }, app_max_files: 993, app_max_bytes: 16777216 }),
);

// Verify the handover landed and say what it holds: a silent run that wrote
// nothing would look the same as a successful one without this check.
const dossierBytes = statSync(dossierPath).size;
if (dossierBytes === 0) throw new Error('dossier.json was written empty');
const shotCount = readdirSync(join(out, 'screenshots')).filter((f) => !f.startsWith('.')).length;
const appFiles = readdirSync(join(out, 'app')).length;
console.log(`handed in: ${appFiles} top-level app entries, ${shotCount} screenshots, dossier.json ${dossierBytes} bytes -> ${out}`);
