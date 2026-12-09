import type { Doctor } from '../types';

/** Placeholder doctors so the 13-slot composition stays full until real staff are known. */
export function placeholderDoctors(count: number, startNumber = 1): Doctor[] {
  return Array.from({ length: count }, (_, i) => ({
    id: `doctor-${startNumber + i}`,
    name: `Врач ${startNumber + i}`,
  }));
}
