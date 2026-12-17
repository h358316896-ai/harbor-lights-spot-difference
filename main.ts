// main.ts — Harbor Lights hand-in program.
//
// The game is a static site living in game/: it needs no build step and no
// network, and opens straight from game/index.html in a desktop browser.
// This program is the piece the grader runs. It assembles the deliverable
// in the output directory — a copy of game/, a copy of screenshots/, and a
// dossier.json describing both — using buildDossier from the vendored
// make.fun library, so the dossier is generated from the very files it
// describes and can never disagree with them.
//
// Run it locally the same way the grader does, with MAKEFUN_OUTPUT_DIR
// naming any scratch directory:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps restate the bounty's own limits, so a local run refuses an
// over-size deliverable here instead of handing in something the scorer
// would refuse on size alone.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function stageDeliverable(from: string, to: string): void {
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

// Count the files under a staged directory, so the run log states exactly
// what the deliverable carries (the caps above bound this number).
function countFiles(dir: string): number {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    total += entry.isDirectory() ? countFiles(join(dir, entry.name)) : 1;
  }
  return total;
}

stageDeliverable(join(repoDir, 'game'), join(outputDir, 'game'));
console.log(`main.ts: game/ staged with ${countFiles(join(outputDir, 'game'))} files`);
if (existsSync(join(repoDir, 'screenshots'))) {
  stageDeliverable(join(repoDir, 'screenshots'), join(outputDir, 'screenshots'));
  const shotNames = readdirSync(join(outputDir, 'screenshots'));
  const shotBytes = shotNames.reduce(
    (sum, name) => sum + statSync(join(outputDir, 'screenshots', name)).size, 0);
  console.log(`main.ts: staged game/ and ${shotNames.length} screenshot(s), ${shotBytes} bytes in all`);
}

try {
  const dossierText = buildDossier(outputDir, caps);
  writeFileSync(join(outputDir, 'dossier.json'), dossierText);
  console.log(`main.ts: dossier.json written (${dossierText.length} bytes) to ${outputDir}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`main.ts: dossier refused: ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
