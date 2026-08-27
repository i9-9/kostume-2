"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLocation } from "../context/LocationContext";
import { getEshopBase } from "../data/countries";
import { LANDING_COLLECTION, landingCards } from "../data/landing";

const LandingHero = () => {
  const { region } = useLocation();
  const heroLink = `${getEshopBase(region)}/${LANDING_COLLECTION}`;

  return (
    <motion.section
      aria-label="#52SS27"
      className="px-4"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1.0] }}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {landingCards.map((card, index) => (
          <a
            key={card.title}
            href={heroLink}
            target="_blank"
            rel="noopener noreferrer"
            className="relative block overflow-hidden"
            aria-label={`View KOSTÜME ${card.title} — #52SS27`}
          >
            <Image
              src={card.desktop.src}
              alt={`KOSTÜME #52SS27 ${card.title}`}
              width={card.desktop.width}
              height={card.desktop.height}
              className="hidden h-auto w-full md:block"
              sizes="(min-width: 768px) 50vw, 100vw"
              priority={index === 0}
            />
            <Image
              src={card.mobile.src}
              alt={`KOSTÜME #52SS27 ${card.title}`}
              width={card.mobile.width}
              height={card.mobile.height}
              className="block h-auto w-full md:hidden"
              sizes="100vw"
              priority={index === 0}
            />
          </a>
        ))}
      </div>
    </motion.section>
  );
};

export default LandingHero;
