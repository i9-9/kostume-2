'use client';

import Link from 'next/link';
import { useEffect } from 'react';
import { countryByCode } from './data/countries';
import { detectCountry, isBot } from './lib/geo';
import { regionFromUrl, saveManualRegion } from './lib/region-param';

// La home ya no muestra el selector de país: lo detecta por ubicación y entra
// a /home/. El selector anterior quedó en app/components/CountrySelectorSplash.tsx
// (desactivado). El visitante puede cambiar el país desde el header.
export default function Home() {
  useEffect(() => {
    const go = () => window.location.replace('/home/');

    const fromUrl = regionFromUrl();
    if (fromUrl) saveManualRegion(fromUrl);

    let stored: string | null = null;
    try {
      stored = localStorage.getItem('region');
    } catch (e) {}

    if ((stored && countryByCode[stored]) || isBot()) {
      go();
      return;
    }

    detectCountry().then((code) => {
      if (code) {
        try {
          if (!localStorage.getItem('region')) {
            localStorage.setItem('region', code);
            localStorage.setItem('regionSource', 'auto');
          }
        } catch (e) {}
      }
      go();
    });
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-8 py-16 bg-white">
      <div className="flex flex-col md:flex-row justify-center items-center text-title">
        <h1 className="title flex flex-col md:flex-row items-center">
          <span className="title">THIS</span>
          <span className="title">IS</span>
          <span className="title">KOSTÜME</span>
        </h1>
      </div>
      <noscript>
        <Link href="/home/" className="link-location mt-6">ENTER</Link>
      </noscript>
    </main>
  );
}
