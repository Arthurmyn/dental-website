import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { activeClinic } from './src/data/active';

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Fills %CLINIC_TITLE% / %CLINIC_DESCRIPTION% in index.html from the active clinic profile. */
function clinicMeta(): Plugin {
  const { clinic } = activeClinic;
  const title = `Стоматология ${clinic.name} ${clinic.cityIn} — ${clinic.address}`;
  const description = `Стоматология ${clinic.name} ${clinic.cityIn}, ${clinic.address}: ${activeClinic.services.popular
    .slice(0, 5)
    .join(', ')
    .toLowerCase()}. Запись: ${clinic.phone}.`;
  return {
    name: 'clinic-meta',
    transformIndexHtml: (html) =>
      html.replace('%CLINIC_TITLE%', escapeHtml(title)).replace('%CLINIC_DESCRIPTION%', escapeHtml(description)),
  };
}

export default defineConfig({
  plugins: [react(), clinicMeta()],
});
