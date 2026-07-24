import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';

// --- CONFIGURATION ---
// Change this variable to run a different version by default (e.g., 'version-2', 'version-3')
const DEFAULT_VERSION = 'version-1';
// ---------------------

// You can also pass the version as a command line argument, e.g.: node test.js version-2
const args = process.argv.slice(2);
const activeVersion = args[0] || DEFAULT_VERSION;

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const absolutePath = path.resolve(__dirname, 'examples', activeVersion, 'index.js');

console.log(`[Runner] Starting example: ${activeVersion} (${absolutePath})`);

import(pathToFileURL(absolutePath).href)
  .catch((err) => {
    console.error(`[Runner] Error: Could not run example "${activeVersion}"`);
    console.error(err);
    process.exit(1);
  });
