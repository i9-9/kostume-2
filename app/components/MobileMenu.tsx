"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useLocation } from "../context/LocationContext";
import { MenuItemProps } from "../home/page";
import { GROUP_ORDER, countriesByGroup, countryByCode } from "../data/countries";

// Menú mobile con el mismo layout que el del eshop (kostume_tn, navigation-hamburger-panel.tpl):
// filas de 10px con filete, categorías de VER TODO siempre visibles en 2 columnas
// y "PAÍS" como una fila más que despliega los países en 3 columnas.

const LINE = "border-b-[0.5px] border-black/20";
const EASE = "cubic-bezier(0.16, 0.68, 0.43, 0.99)";

const Arrow = () => (
  <svg width="9" height="9" viewBox="0 0 10 10" aria-hidden="true" className="flex-none">
    <path d="M3 1l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

interface Props {
  open: boolean;
  menu: MenuItemProps[];
  link: string;
  onNavigate: () => void;
}

const MobileMenu: React.FC<Props> = ({ open, menu, link, onNavigate }) => {
  const { region, setRegion } = useLocation();
  const [countryOpen, setCountryOpen] = useState(false);
  const current = countryByCode[region];

  useEffect(() => {
    if (!open) setCountryOpen(false);
  }, [open]);

  // Entrada en cascada, como en el eshop
  const stagger = (i: number): React.CSSProperties =>
    open
      ? { animation: `kmnav-in 0.45s ${EASE} both`, animationDelay: `${i}s` }
      : {};

  const resolve = (href: string) => (href.startsWith("http") ? href : `${link}/${href}`);

  return (
    <div
      className={`fixed inset-0 z-20 overflow-y-auto bg-white transition-opacity duration-300 lg:hidden ${
        open ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
      }`}
    >
      <style>{`@keyframes kmnav-in { from { opacity: 0; transform: translate3d(-8px,0,0); } to { opacity: 1; transform: none; } }`}</style>
      {/* 78px: la línea queda a la misma distancia del logo que la marquesina (≈22px arriba y abajo), como en el eshop */}
      <nav className="min-h-full w-full pb-16 pt-[78px] text-black" aria-label="Menú principal">
        <ul className={`mx-4 border-t-[0.5px] border-black/20`}>
          {menu.map((item, index) => {
            const hasSub = item.subcategories && item.subcategories.length > 0;
            const rowDelay = 0.12 + index * 0.04;
            return (
              <li key={item.label} className={LINE} style={stagger(rowDelay)}>
                <Link
                  href={resolve(item.href)}
                  onClick={onNavigate}
                  className="flex min-h-[52px] w-full items-center justify-between text-[10px] font-bold uppercase leading-[1.15] tracking-[0.04em]"
                >
                  {item.label}
                  <Arrow />
                </Link>
                {hasSub && (
                  <ul className="-mt-2 grid grid-cols-2 gap-x-4 pb-5">
                    {item.subcategories.map((sub, subIndex) => (
                      <li key={sub} style={stagger(0.18 + (subIndex + 1) * 0.015)}>
                        <Link
                          href={`${resolve(item.href)}/${item.links[subIndex]}`}
                          onClick={onNavigate}
                          className="block py-[7px] text-[10px] font-normal uppercase leading-[1.2] tracking-[0.02em] text-black/70 hover:text-black"
                        >
                          {sub}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>

        <div className={`mx-4 ${LINE}`} style={stagger(0.3)}>
          <button
            type="button"
            onClick={() => setCountryOpen((v) => !v)}
            aria-expanded={countryOpen}
            className="flex min-h-[52px] w-full items-center justify-between text-[10px] font-bold uppercase leading-[1.15] tracking-[0.04em]"
          >
            <span className="text-black/45">{current?.lang === "es" ? "País" : "Country"}</span>
            <span className="inline-flex items-center gap-1.5">
              {(current?.label ?? region).toUpperCase()}
              <svg
                width="9"
                height="9"
                viewBox="0 0 10 10"
                aria-hidden="true"
                style={{ transition: `transform 0.25s ${EASE}`, transform: countryOpen ? "rotate(180deg)" : "none" }}
              >
                <path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </span>
          </button>
          <div
            className="grid grid-cols-3 gap-x-4 overflow-hidden"
            style={{
              maxHeight: countryOpen ? 360 : 0,
              opacity: countryOpen ? 1 : 0,
              padding: countryOpen ? "4px 0 20px" : 0,
              transition: `max-height 0.4s ${EASE}, opacity 0.25s ease, padding 0.4s ${EASE}`,
            }}
          >
            {GROUP_ORDER.map((group) => (
              <div key={group}>
                <div className="text-[8px] font-bold uppercase tracking-[0.08em] text-black/45">{group}</div>
                <ul className="mt-2">
                  {(countriesByGroup[group] ?? []).map((c) => (
                    <li key={c.code}>
                      <button
                        type="button"
                        onClick={() => {
                          setRegion(c.code);
                          setCountryOpen(false);
                        }}
                        className={`block w-full py-[5px] text-left text-[10px] uppercase leading-[1.2] ${
                          region === c.code ? "font-bold text-black" : "font-normal text-black/70"
                        }`}
                      >
                        {c.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default MobileMenu;
