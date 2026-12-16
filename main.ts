// Lantern & Gear — hand-in program for the make.fun spot-the-difference
// bounty (Node 22, standard library only). It copies game/ and screenshots/
// from beside this file into the output directory and writes dossier.json
// with the kit's vendored buildDossier, byte for byte as the gate rebuilds
// it. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Play the game locally with `node serve.ts` (http://localhost:8080).

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate's caps: dossier text budget, at most 4 screenshots of 256 KiB,
// and the game tree limits that share /output's own entry cap.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });
mkdirSync(join(outputDir, 'screenshots'), { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
}

try {
  writeFileSync(join(outputDir, 'dossier.json'), buildDossier(outputDir, caps));
  const shots = readdirSync(join(outputDir, 'screenshots')).filter((name) => !name.startsWith('.'));
  console.log(`Lantern & Gear: game/, ${shots.length} screenshots and dossier.json written to`, outputDir);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error(`Lantern & Gear: buildDossier refused this entry: ${err.message}`);
  process.exitCode = 1;
}
