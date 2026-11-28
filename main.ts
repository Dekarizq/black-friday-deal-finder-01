// DealBeacon v2 — the hand-in program for the Black Friday deal finder entry.
//
// What this entry is: a static site in app/ (index.html plus its own CSS and
// JavaScript modules, no build step, no network loads) holding the Black Friday
// deals the builders checked by hand on 27-28 November 2026 — the 36 deals of
// v1 (three headlines re-checked live on 28 Nov, eleven store links upgraded
// from search pages to the verified product page) plus new deals found and
// checked on 28 Nov — each with its store, store link, sale price, usual
// price, discount, Deal Score and check time; and 3 or 4 screenshots of that
// site running in a browser, under screenshots/. A Top 10 by Deal Score opens
// the homepage, and a cross-store table shows the same product's price at
// several stores so a shopper can see the best price first.
//
// What this program does, when the grader runs it with Node 22:
//   1. copies app/ and screenshots/ from beside this file into the output
//      directory (the grader's /output, or $MAKEFUN_OUTPUT_DIR locally);
//   2. writes output/dossier.json with buildDossier from the vendored
//      make.fun library in vendor/makefun-frontend.ts, which must stay
//      exactly as the kit handed it out: the sealed scorer rebuilds the
//      dossier with its own copy and compares the two byte for byte.
//
// Run it locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Serve the site locally with:  node serve.ts   (then open http://localhost:8080)

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Where this file lives, and where the hand-in goes.
const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps buildDossier enforces, matching the sealed scorer's gate:
// at most 160 KiB of dossier text; at most 4 screenshots, each at most
// 256 KiB; app/ at most 993 files and directories and 16 MiB in all.
const dossierOptions = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function handIn() {
  mkdirSync(outputDir, { recursive: true });

  const siteDir = join(repoRoot, 'app');
  cpSync(siteDir, join(outputDir, 'app'), { recursive: true });

  const shotsDir = join(repoRoot, 'screenshots');
  const shotsOut = join(outputDir, 'screenshots');
  mkdirSync(shotsOut, { recursive: true });
  if (existsSync(shotsDir)) {
    cpSync(shotsDir, shotsOut, { recursive: true });
  }

  const dossier = buildDossier(outputDir, dossierOptions);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
}

handIn();
