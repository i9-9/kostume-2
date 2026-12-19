import { countryByCode } from '../data/countries';

// El eshop manda el país del visitante en ?region=xx (ej. al tocar el logo desde /us/).
// Si viene uno válido, gana sobre lo guardado o detectado: el visitante ya eligió ese país.
export const regionFromUrl = (): string | null => {
  if (typeof window === 'undefined') return null;
  try {
    const code = new URLSearchParams(window.location.search).get('region')?.toLowerCase();
    return code && countryByCode[code] ? code : null;
  } catch {
    return null;
  }
};

export const saveManualRegion = (code: string) => {
  try {
    localStorage.setItem('region', code);
    localStorage.setItem('regionSource', 'manual');
  } catch {}
};
