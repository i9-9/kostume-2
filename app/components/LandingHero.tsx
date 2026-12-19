"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { landingCards, landingHref, getLandingWide } from "../data/landing";
import { useLocation } from "../context/LocationContext";

const LandingHero = () => {
  const { region, ready } = useLocation();
  const href = landingHref(region);
  const landingWide = getLandingWide(region);

  return (
    <motion.section
      aria-label={landingWide.title}
      className="flex flex-col gap-4 px-4"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1.0] }}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`relative block overflow-hidden transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
        aria-label={landingWide.title}
      >
        <Image
          src={landingWide.desktop.src}
          alt={landingWide.title}
          width={landingWide.desktop.width}
          height={landingWide.desktop.height}
          className="hidden h-auto w-full md:block"
          sizes="100vw"
          priority
        />
        <Image
          src={landingWide.mobile.src}
          alt={landingWide.title}
          width={landingWide.mobile.width}
          height={landingWide.mobile.height}
          className="block h-auto w-full md:hidden"
          sizes="100vw"
          priority
        />
      </a>

      <h1 className="bg-white text-center text-xs font-bold text-black py-4">
        Original ready-to-wear designed in Buenos Aires. Made in Argentina
      </h1>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {landingCards.map((card) => (
          <a
            key={card.title}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="relative block overflow-hidden"
            aria-label={`${landingWide.title} — ${card.title}`}
          >
            <Image
              src={card.desktop.src}
              alt={`${landingWide.title} — ${card.title}`}
              width={card.desktop.width}
              height={card.desktop.height}
              className="hidden h-auto w-full md:block"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <Image
              src={card.mobile.src}
              alt={`${landingWide.title} — ${card.title}`}
              width={card.mobile.width}
              height={card.mobile.height}
              className="block h-auto w-full md:hidden"
              sizes="100vw"
            />
          </a>
        ))}
      </div>
    </motion.section>
  );
};

export default LandingHero;
