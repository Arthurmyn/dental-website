/**
 * Builds one static site per clinic for a single deployment:
 *   dist/            — neutral demo (the root URL)
 *   dist/<id>/       — every profile in src/data/clinics/ (served at /<id>/)
 *
 * Each folder is a separate Vite build with only that clinic's data in its bundle.
 * The clinic list comes from the profile files; vite.config.ts rejects any id that is
 * not registered in src/data/clinics/index.ts.
 */
import { readdirSync } from 'node:fs';
import { build } from 'vite';

const NOT_PROFILES = new Set(['index.ts', 'shared.ts', 'demo.ts']);
const ids = readdirSync('src/data/clinics')
  .filter((f) => f.endsWith('.ts') && !NOT_PROFILES.has(f))
  .map((f) => f.slice(0, -'.ts'.length))
  .sort();

async function buildClinic(id, base, outDir) {
  process.env.CLINIC = id; // read by vite.config.ts through loadEnv
  await build({ base, logLevel: 'warn', build: { outDir, emptyOutDir: true } });
  console.log(`  ✓ ${base.padEnd(16)} ${id}`);
}

await buildClinic('demo', '/', 'dist');
// Vite's advice about the future native config loader is the same for every build: show it once.
process.env.VITE_CONFIG_NATIVE_IGNORE_WARNING = 'true';
for (const id of ids) await buildClinic(id, `/${id}/`, `dist/${id}`);
console.log(`\nГотово: ${ids.length} клиник + демо в dist/`);
