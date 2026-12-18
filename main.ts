// Duel Rempah — entrypoint for make.fun "Make the best card game".
// Node 22, standard library only. Copies the static game/ folder and the
// screenshots/ folder next to this file into /output (or MAKEFUN_OUTPUT_DIR
// when run locally) and writes /output/dossier.json using the vendored
// make.fun library, exactly as the bounty requires.
//
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// Caps from the bounty's scorer: at most 4 screenshots of 256 KiB each,
// dossier text bounded, game tree bounded so /output stays under its cap.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log('Duel Rempah: game/ + screenshots/ copied, dossier.json written to ' + out);
} catch (err) {
  if (err instanceof DossierError) {
    console.error('Duel Rempah: dossier refused: ' + err.message);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
