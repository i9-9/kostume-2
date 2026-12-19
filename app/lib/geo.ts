import { countryByCode } from '../data/countries';

// Detección automática del país del visitante.
// 1) Geo-IP vía api.country.is (gratis, sin clave, CORS abierto).
// 2) Si falla o tarda, se adivina por la zona horaria del navegador.
// Devuelve un código de app/data/countries.ts, o null si no se pudo detectar.

const TIMEOUT_MS = 2500;
const CACHE_KEY = 'geoCountry';
// Visitantes de países que no están en la lista van a la tienda en inglés de EE.UU.
const INTERNATIONAL_FALLBACK = 'us';

const TIMEZONE_TO_COUNTRY: Record<string, string> = {
  'America/Buenos_Aires': 'ar',
  'America/Cordoba': 'ar',
  'America/Mendoza': 'ar',
  'America/Montevideo': 'uy',
  'America/Santiago': 'cl',
  'America/Punta_Arenas': 'cl',
  'America/Sao_Paulo': 'br',
  'America/Bahia': 'br',
  'America/Fortaleza': 'br',
  'America/Recife': 'br',
  'America/Belem': 'br',
  'America/Manaus': 'br',
  'America/Mexico_City': 'mx',
  'America/Monterrey': 'mx',
  'America/Tijuana': 'mx',
  'America/Cancun': 'mx',
  'America/Merida': 'mx',
  'America/Chihuahua': 'mx',
  'America/Hermosillo': 'mx',
  'America/Mazatlan': 'mx',
  'America/New_York': 'us',
  'America/Chicago': 'us',
  'America/Denver': 'us',
  'America/Phoenix': 'us',
  'America/Los_Angeles': 'us',
  'America/Anchorage': 'us',
  'America/Detroit': 'us',
  'Pacific/Honolulu': 'us',
  'Europe/Brussels': 'be',
  'Europe/Berlin': 'de',
  'Europe/Copenhagen': 'dk',
  'Europe/Madrid': 'es',
  'Atlantic/Canary': 'es',
  'Europe/Paris': 'fr',
  'Europe/London': 'gb',
  'Europe/Rome': 'it',
  'Europe/Amsterdam': 'nl',
  'Europe/Lisbon': 'pt',
  'Europe/Stockholm': 'se',
  'Asia/Dubai': 'ae',
  'Australia/Sydney': 'au',
  'Australia/Melbourne': 'au',
  'Australia/Brisbane': 'au',
  'Australia/Perth': 'au',
  'Australia/Adelaide': 'au',
  'Asia/Tokyo': 'jp',
  'Asia/Seoul': 'kr',
};

const normalize = (code: unknown): string | null => {
  if (typeof code !== 'string') return null;
  const c = code.trim().toLowerCase();
  return countryByCode[c] ? c : null;
};

const fromTimezone = (): string | null => {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    if (tz.startsWith('America/Argentina/')) return 'ar';
    return TIMEZONE_TO_COUNTRY[tz] ?? null;
  } catch {
    return null;
  }
};

const fromGeoIp = async (): Promise<string | null | undefined> => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch('https://api.country.is/', { signal: controller.signal });
    if (!res.ok) return undefined;
    const data = await res.json();
    // País detectado pero fuera de la lista del sitio: tienda internacional.
    if (typeof data?.country !== 'string') return undefined;
    return normalize(data.country) ?? INTERNATIONAL_FALLBACK;
  } catch {
    return undefined; // falló o tardó: usar respaldo
  } finally {
    clearTimeout(timer);
  }
};

export const isBot = (): boolean =>
  typeof navigator !== 'undefined' &&
  /bot|crawl|spider|slurp|lighthouse|headless|preview/i.test(navigator.userAgent);

let pending: Promise<string | null> | null = null;

export const detectCountry = (): Promise<string | null> => {
  if (pending) return pending;
  pending = (async () => {
    try {
      const cached = sessionStorage.getItem(CACHE_KEY);
      if (cached !== null) return normalize(cached);
    } catch {}

    const geo = await fromGeoIp();
    const result = geo === undefined ? fromTimezone() : geo;

    try {
      sessionStorage.setItem(CACHE_KEY, result ?? '');
    } catch {}
    return result;
  })();
  return pending;
};
