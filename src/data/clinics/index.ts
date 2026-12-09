/**
 * Registry of every clinic profile, keyed by id.
 * Convention: file `./<id>.ts` exports `const <id>: ClinicProfile` with `id: '<id>'`.
 *
 * Only vite.config.ts imports this file (to pick a clinic by `CLINIC=<id>` and to check it);
 * the app itself imports just the active profile, so other clinics never reach the bundle.
 */
import type { ClinicProfile } from '../types';
import { demo } from './demo';
import { izumrud } from './izumrud';
import { nrd } from './nrd';
import { zhaner } from './zhaner';
import { abayevich } from './abayevich';
import { tengrium } from './tengrium';
import { aksholakovna } from './aksholakovna';
import { dzen } from './dzen';
import { ortholine } from './ortholine';
import { galata } from './galata';
import { onedent } from './onedent';

export const CLINICS: Readonly<Record<string, ClinicProfile>> = {
  demo,
  izumrud,
  nrd,
  zhaner,
  abayevich,
  tengrium,
  aksholakovna,
  dzen,
  ortholine,
  galata,
  onedent,
};
