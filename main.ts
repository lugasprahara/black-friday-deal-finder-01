// Tag Day Deals, handed in (black-friday-deal-finder-01, Node 22, standard library only).
//
// The site itself is the app/ folder beside this file: plain static files (HTML, CSS, ES modules) that a
// browser opens at app/index.html and that load nothing over the network — the deals are data in app/deals.js
// and each one links out to its store. This program's whole job is the hand-in: copy app/ and screenshots/
// into the output directory and write dossier.json there with the kit's vendored library
// (vendor/makefun-frontend.ts, left byte for byte as the kit ships it, because the scorer rebuilds the
// dossier with its own copy and compares the two).
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's caps, mirrored from the kit's RULES.txt so a bad hand-in fails here with the same words the
// scorer would use: at most 4 screenshots of at most 256 KiB each, at most 993 files and directories in
// app/ and 16 MiB of app files, and the dossier's text capped at 160 KiB.
const DOSSIER_LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoDir, 'app'), join(outputDir, 'app'), { recursive: true });

mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
const screenshotsDir = join(repoDir, 'screenshots');
if (existsSync(screenshotsDir)) {
  cpSync(screenshotsDir, join(outputDir, 'screenshots'), { recursive: true });
}

writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, DOSSIER_LIMITS));
