import React, { createContext, useContext, useState, useEffect } from "react";
import { getLang, countryByCode } from "../data/countries";
import { detectCountry, isBot } from "../lib/geo";
import { regionFromUrl, saveManualRegion } from "../lib/region-param";

type Language = "es" | "en";

interface LocationContextProps {
  region: string;
  language: Language;
  setRegion: (code: string) => void;
}

const LocationContext = createContext<LocationContextProps | undefined>(undefined);

export const LocationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [region, setRegionState] = useState<string>("ar");
  const [language, setLanguage] = useState<Language>("es");

  useEffect(() => {
    if (typeof window === "undefined") return;

    let hasStored = false;
    const fromUrl = regionFromUrl();
    if (fromUrl) saveManualRegion(fromUrl);
    try {
      const stored = localStorage.getItem("region");
      if (stored && countryByCode[stored]) {
        hasStored = true;
        setRegionState(stored);
        setLanguage(getLang(stored));
      }
    } catch (error) {
      console.warn("localStorage not available:", error);
    }

    // Primera visita sin país elegido: detectarlo por ubicación.
    // Una elección manual (o una ya guardada) siempre gana.
    let cancelled = false;
    if (!hasStored && !isBot()) {
      detectCountry().then((code) => {
        if (cancelled || !code) return;
        try {
          if (localStorage.getItem("region")) return;
          localStorage.setItem("region", code);
          localStorage.setItem("regionSource", "auto");
        } catch {}
        setRegionState(code);
        setLanguage(getLang(code));
      });
    }

    const onStorage = (e: StorageEvent) => {
      if (e.key === "region" && e.newValue && countryByCode[e.newValue]) {
        setRegionState(e.newValue);
        setLanguage(getLang(e.newValue));
      }
    };
    window.addEventListener("storage", onStorage);
    return () => {
      cancelled = true;
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  const setRegion = (code: string) => {
    if (!countryByCode[code]) return;
    setRegionState(code);
    setLanguage(getLang(code));

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem("region", code);
        localStorage.setItem("regionSource", "manual");
      } catch (error) {
        console.warn("Could not save to localStorage:", error);
      }
    }
  };

  return (
    <LocationContext.Provider value={{ region, language, setRegion }}>
      {children}
    </LocationContext.Provider>
  );
};

export const useLocation = () => {
  const ctx = useContext(LocationContext);
  if (!ctx) throw new Error("useLocation must be used within LocationProvider");
  return ctx;
};
