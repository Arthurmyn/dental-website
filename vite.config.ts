import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { activeClinic } from './src/data/active';
import { CLINICS } from './src/data/clinics';
import { limitViolations } from './src/data/limits';
import type { ClinicProfile } from './src/data/types';

const ACTIVE_MODULE = '/src/data/active.ts';

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Which clinic to build: `CLINIC=<id> npm run dev` overrides src/data/active.ts for one run,
 * without touching the code. Without CLINIC the site shows the clinic set in active.ts.
 */
function selectClinic(requested: string | undefined): ClinicProfile {
  for (const [key, profile] of Object.entries(CLINICS)) {
    if (profile.id !== key) throw new Error(`clinics/index.ts: key «${key}» does not match profile id «${profile.id}»`);
  }
  if (!requested) return activeClinic;
  const profile = CLINICS[requested];
  if (!profile) {
    throw new Error(`CLINIC=${requested}: такой клиники нет. Есть: ${Object.keys(CLINICS).join(', ')}`);
  }
  return profile;
}

/** Fills %CLINIC_TITLE% / %CLINIC_DESCRIPTION% in index.html and swaps the active profile when CLINIC is set. */
function clinicProfile(requested: string | undefined): Plugin {
  const profile = selectClinic(requested);
  const overridden = profile !== activeClinic;
  const { clinic } = profile;
  const title = `Стоматология ${clinic.name} ${clinic.cityIn} — ${clinic.address}`;
  const description = `Стоматология ${clinic.name} ${clinic.cityIn}, ${clinic.address}: ${profile.services.popular
    .slice(0, 5)
    .join(', ')
    .toLowerCase()}. Запись: ${clinic.phone}.`;

  return {
    name: 'clinic-profile',
    configResolved(config) {
      config.logger.info(`\n  Клиника: ${clinic.name} (${profile.id})${overridden ? ' — выбрана через CLINIC' : ''}`);
      for (const v of limitViolations(profile)) config.logger.warn(`  ⚠ лимит: ${v}`);
    },
    load(id) {
      if (overridden && id.split('?')[0].endsWith(ACTIVE_MODULE)) {
        return `export { ${profile.id} as activeClinic } from './clinics/${profile.id}';`;
      }
      return null;
    },
    transformIndexHtml: (html) =>
      html.replace('%CLINIC_TITLE%', escapeHtml(title)).replace('%CLINIC_DESCRIPTION%', escapeHtml(description)),
  };
}

export default defineConfig(({ mode }) => ({
  // loadEnv with the 'CLINIC' prefix reads CLINIC from the shell (and .env files, if any).
  plugins: [react(), clinicProfile(loadEnv(mode, '.', 'CLINIC').CLINIC?.trim())],
}));
