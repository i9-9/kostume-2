'use client';

// PANTALLA DE SELECCIÓN DE PAÍS (DESACTIVADA, 2026-12-19)
// Era la home ("/"). Se reemplazó por la detección automática del país
// (app/lib/geo.ts). Hoy no se usa en ningún lado.
// Para volver a activarla: en app/page.tsx, renderizar <CountrySelectorSplash />
// en lugar de la redirección automática.

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from '../context/LocationContext';
import { GROUP_ORDER, countriesByGroup } from '../data/countries';
import { detectCountry, isBot } from '../lib/geo';

export default function CountrySelectorSplash() {
  const { setRegion } = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    try {
      let visitCount = 0;
      let region = null;

      try {
        visitCount = parseInt(localStorage.getItem('visitCount') || '0', 10);
        region = localStorage.getItem('region');
      } catch (e) {
        console.warn('localStorage not available');
      }

      if (region && visitCount > 0) {
        visitCount += 1;
        try {
          localStorage.setItem('visitCount', visitCount.toString());
        } catch (e) {}

        if (visitCount % 5 === 0) {
          try {
            localStorage.setItem('visitCount', '0');
          } catch (e) {}
        } else {
          window.location.href = '/home/';
        }
      } else {
        visitCount += 1;
        try {
          localStorage.setItem('visitCount', visitCount.toString());
        } catch (e) {}

        // Primera visita: si detectamos un país del sitio, entrar directo a /home/
        // con ese país. Si no, queda el selector como siempre.
        if (!region && !isBot()) {
          detectCountry().then((code) => {
            if (!code) return;
            try {
              const current = localStorage.getItem('region');
              if (current && localStorage.getItem('regionSource') === 'manual') return;
            } catch (e) {}
            autoSelect(code);
          });
        }
      }
    } catch (error) {
      console.error('Error handling visit count:', error);
    }
  }, []);

  const autoSelect = (code: string) => {
    setIsLoading(true);
    try {
      localStorage.setItem('region', code);
      localStorage.setItem('regionSource', 'auto');
    } catch (e) {}
    window.location.href = '/home/';
  };

  const handleSelection = (code: string) => {
    setIsLoading(true);
    setRegion(code);
    
    setTimeout(() => {
      window.location.href = '/home/';
    }, 400);
  };

  const handleKeyDown = (e: React.KeyboardEvent, code: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleSelection(code);
    }
  };

  const fadeVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeInOut' },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.6, ease: 'easeInOut' },
    },
  };

  return (
    <motion.main
      className="flex min-h-screen flex-col items-center justify-center px-8 py-16 bg-white"
      initial="hidden"
      animate="visible"
      exit="exit"
      variants={fadeVariants}
    >
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white z-50 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-center"
            >
              <div className="text-sm font-bold tracking-widest text-black uppercase">
                Loading...
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex flex-col md:flex-row justify-center items-center text-title">
        <h1 className="title flex flex-col md:flex-row items-center">
          <span className="title">THIS</span>
          <span className="title">IS</span>
          <span className="title">KOSTÜME</span>
        </h1>
      </div>

      <motion.div
        className="flex justify-center my-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <Image
          src="/img/feb26/location.webp"
          alt="Location"
          width={600}
          height={800}
          sizes="(max-width: 768px) 70vw, 320px"
          className="max-h-[260px] w-auto object-contain"
          priority
        />
      </motion.div>

      <motion.div
        className="w-full max-w-3xl mt-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-6">
          {GROUP_ORDER.map((group) => {
            const groupCountries = countriesByGroup[group];
            if (!groupCountries) return null;
            return (
              <div key={group} className="flex flex-col items-center gap-y-2 min-w-[100px]">
                <p className="text-[9px] font-bold tracking-widest text-black/40 uppercase mb-1">
                  {group}
                </p>
                {groupCountries.map((country) => (
                  <motion.button
                    key={country.code}
                    onClick={() => handleSelection(country.code)}
                    onKeyDown={(e) => handleKeyDown(e, country.code)}
                    className="link-location text-left whitespace-nowrap"
                    type="button"
                    whileHover={{ x: 2 }}
                    tabIndex={0}
                  >
                    {country.label}
                  </motion.button>
                ))}
              </div>
            );
          })}
        </div>
      </motion.div>

      <motion.footer
        className="mt-16 text-center text-[8px] tracking-widest text-black/60 uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5 }}
      >
        <p>© {new Date().getFullYear()} KOSTÜME — DRESSLINE S.R.L. · CUIT 30-71526017-0</p>
        <p>BUENOS AIRES, ARGENTINA</p>
      </motion.footer>
    </motion.main>
  );
}
