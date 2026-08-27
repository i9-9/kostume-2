import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLocation } from "../context/LocationContext";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { MenuItemProps } from "../home/page";
import { motion, AnimatePresence } from "framer-motion";
import menuItemsEs from '../data/es-menu';
import menuItemsEn from '../data/en-menu';
import { countries, GROUP_ORDER, countriesByGroup, countryByCode, getEshopBase } from '../data/countries';

const LocationToggle: React.FC<{ className?: string }> = ({ className = "" }) => {
  const { region, setRegion } = useLocation();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const currentCountry = countryByCode[region];

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (code: string) => {
    setRegion(code);
    setOpen(false);
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        className="font-bold text-black py-1 cursor-pointer hover:text-gray-500 transition-colors duration-200 whitespace-nowrap"
        style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
        onClick={() => setOpen((v) => !v)}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span style={{ lineHeight: 1 }}>{currentCountry?.label?.toUpperCase() ?? region.toUpperCase()}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          style={{ display: 'flex', alignItems: 'center', lineHeight: 0, flexShrink: 0 }}
        >
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block' }}>
            <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -6, scaleY: 0.95 }}
            transition={{ duration: 0.18, ease: [0.25, 0.1, 0.25, 1.0] }}
            style={{ transformOrigin: "top center" }}
            className="absolute right-0 top-full mt-2 bg-white border border-black/15 shadow-lg z-50 min-w-[180px] py-3 px-4"
            role="listbox"
          >
            {GROUP_ORDER.map((group) => {
              const groupCountries = countriesByGroup[group];
              if (!groupCountries) return null;
              return (
                <div key={group} className="mb-3 last:mb-0">
                  <p className="text-[8px] font-bold tracking-widest text-black/40 uppercase mb-1.5">
                    {group}
                  </p>
                  {groupCountries.map((country) => (
                    <button
                      key={country.code}
                      role="option"
                      aria-selected={region === country.code}
                      onClick={() => handleSelect(country.code)}
                      className={`block w-full text-left text-[10px] py-1 font-bold tracking-wider uppercase transition-colors duration-150 ${
                        region === country.code
                          ? "text-black"
                          : "text-gray-400 hover:text-black"
                      }`}
                      type="button"
                    >
                      {country.label}
                    </button>
                  ))}
                </div>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Header: React.FC = () => {
  const [nav, setNav] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const { region, language } = useLocation();
  const menu = language === "es" ? menuItemsEs : menuItemsEn;
  const link = getEshopBase(region);

  useEffect(() => {
    if (nav) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [nav]);

  useEffect(() => {
    if (!nav) setActiveMenu(null);
  }, [nav]);

  const handleNav = () => setNav(!nav);

  const handleSubmenuToggle = (e: React.MouseEvent, item: MenuItemProps) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveMenu((current) => (current === item.label ? null : item.label));
  };

  const menuItemVariants = {
    hidden: { opacity: 0, y: 5 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.03,
        duration: 0.35,
        ease: [0.25, 0.1, 0.25, 1.0]
      }
    }),
    exit: { opacity: 0, y: 5, transition: { duration: 0.2 } }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.03,
        delayChildren: 0.05
      }
    }
  };

  const lineVariants = {
    hidden: { width: 0 },
    visible: (i: number) => ({
      width: "100%",
      transition: {
        delay: 0.2 + i * 0.08,
        duration: 0.4,
        ease: [0.25, 0.1, 0.25, 1.0]
      }
    })
  };

  const topLineVariants = {
    hidden: { width: 0 },
    visible: {
      width: "100%",
      transition: {
        delay: 0.2,
        duration: 0.4,
        ease: [0.25, 0.1, 0.25, 1.0]
      }
    }
  };

  return (
    <div className="relative z-50 flex h-fit max-w-full items-center justify-between bg-white px-4 py-5 font-semibold text-extraxs duration-300 ease-in lg:py-2">
      <div className="flex lg:hidden items-center justify-between w-full relative">
        <motion.div 
          onClick={() => setNav(!nav)}
          className="z-50 w-8 flex justify-start relative"
          whileTap={{ scale: 0.95 }}
        >
          <div className="w-5 h-5 relative">
            <motion.div
              className="w-full h-[0.5px] bg-black absolute"
              animate={{
                top: nav ? "50%" : "30%",
                rotate: nav ? 45 : 0,
                y: nav ? "-50%" : 0
              }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1.0] }}
            />
            <motion.div
              className="w-full h-[0.5px] bg-black absolute"
              animate={{
                top: nav ? "50%" : "70%",
                rotate: nav ? -45 : 0,
                y: nav ? "-50%" : 0
              }}
              transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1.0] }}
            />
          </div>
        </motion.div>
        
        <div className="absolute left-1/2 transform -translate-x-1/2 z-50">
          <Link href="/">
            <Image
              src="/kostume_logo.svg"
              width={125}
              height={30}
              alt="KOSTÜME — Inicio"
              className="py-2 invert"
            />
          </Link>
        </div>
        
        <div className="w-8"></div>
      </div>

      <div className="hidden lg:flex items-center flex-grow min-w-0">
        <div className="flex-grow flex lg:justify-start h-full self-center w-full lg:w-fit justify-center">
          <Link href="/">
            <Image
              src="/kostume_logo.svg"
              width={125}
              height={30}
              alt="KOSTÜME — Inicio"
              className="py-2 invert"
            />
          </Link>
        </div>
      </div>

      <div className="hidden lg:flex items-center flex-shrink-0 min-w-[140px] z-50 pointer-events-auto justify-end">
        <LocationToggle />
      </div>

      <div
        className={`fixed inset-0 z-20 overflow-y-auto bg-white transition-opacity duration-300 lg:hidden ${
          nav ? "visible opacity-100" : "invisible pointer-events-none opacity-0"
        }`}
      >
        <nav className="h-auto min-h-full w-full pb-28" aria-label="Menú principal">
        <motion.ul 
          className="flex flex-col w-full pt-20"
          variants={containerVariants}
          initial="hidden"
          animate={nav ? "visible" : "hidden"}
        >
          {menu.map((item, index) => (
            <motion.li
              key={index}
              custom={index}
              variants={menuItemVariants}
              className={`relative mx-4 py-4 ${item.label === "TEMPORARY REDIRECT" ? "text-[#0afd02]" : "text-black"}`}
            >
              {index === 0 && (
                <motion.div
                  className="absolute top-0 left-0 h-[0.5px] bg-black/20"
                  variants={topLineVariants}
                  initial="hidden"
                  animate={nav ? "visible" : "hidden"}
                />
              )}

              {item.subcategories && item.subcategories.length > 0 ? (
                <>
                  <div 
                    className="cursor-pointer"
                    onClick={(e) => handleSubmenuToggle(e, item)}
                  >
                    <motion.div
                      className="flex justify-between"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ 
                        delay: index * 0.15,
                        duration: 0.6,
                        ease: "easeOut"
                      }}
                    >
                      <p className="self-center">{item.label}</p>
                      <motion.div
                        animate={{ rotate: activeMenu === item.label ? 90 : 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <MdOutlineKeyboardArrowRight color={item.label === "TEMPORARY REDIRECT" ? "#0afd02" : "black"} size={20} />
                      </motion.div>
                    </motion.div>
                  </div>
                  <AnimatePresence>
                    {activeMenu === item.label && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1.0] }}
                        className="overflow-hidden font-normal"
                      >
                        <motion.ul 
                          className="pl-4 mt-2"
                          variants={containerVariants}
                          initial="hidden"
                          animate="visible"
                        >
                          <motion.li
                            className="py-2"
                            initial={{ opacity: 0, x: -15 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1, duration: 0.3, ease: "easeOut" }}
                          >
                            <Link onClick={handleNav} href={`${link}/${item.href}`}>
                              {item.label}
                            </Link>
                          </motion.li>
                          {item.subcategories.map((sub, subIndex) => (
                            <motion.li 
                              key={subIndex} 
                              className="py-2"
                              initial={{ opacity: 0, x: -15 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ 
                                delay: 0.1 + subIndex * 0.05,
                                duration: 0.3,
                                ease: "easeOut"
                              }}
                            >
                              <Link
                                onClick={handleNav}
                                href={`${link}/${item.href}/${item.links[subIndex]}`}
                              >
                                {sub}
                              </Link>
                            </motion.li>
                          ))}
                        </motion.ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ 
                    delay: index * 0.15,
                    duration: 0.6,
                    ease: "easeOut"
                  }}
                >
                  <Link 
                    onClick={handleNav} 
                    href={`${link}/${item.href}`}
                  >
                    <div className="flex justify-between">
                      <p className="self-center">{item.label}</p>
                      <MdOutlineKeyboardArrowRight color={item.label === "TEMPORARY REDIRECT" ? "#0afd02" : "black"} size={20} />
                    </div>
                  </Link>
                </motion.div>
              )}

              <motion.div
                className="absolute bottom-0 left-0 h-[0.5px] bg-black/20"
                custom={index}
                variants={lineVariants}
                initial="hidden"
                animate={nav ? "visible" : "hidden"}
              />
            </motion.li>
          ))}
        </motion.ul>
        </nav>
        {nav && (
          <div className="absolute bottom-12 w-full flex justify-center px-8">
            <LocationToggle className="w-full justify-center" />
          </div>
        )}
      </div>

      <nav className="hidden lg:flex lg:items-center lg:flex-grow font-bold lg:justify-center relative w-full h-fit left-0 lg:absolute" aria-label="Menú principal">
        <motion.ul 
          className="flex items-center relative h-full w-full justify-center"
          style={{ position: "relative" }}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.08
              }
            }
          }}
        >
          {menu.map((item, index) => {
            const hasSubmenu = Boolean(item.subcategories && item.subcategories.length > 0);

            return (
            <motion.li
              key={item.label}
              custom={index}
              variants={{
                hidden: { opacity: 0 },
                visible: { 
                  opacity: 1,
                  transition: { 
                    delay: index * 0.08,
                    duration: 0.5
                  }
                }
              }}
              className={`group relative px-4 py-2 font-bold hover:text-[#999999] ${item.label === "TEMPORARY REDIRECT" ? "text-[#0afd02]" : ""}`}
              style={item.label === "TEMPORARY REDIRECT" ? { color: "#0afd02" } : {}}
            >
              <Link href={`${link}/${item.href}`} className="relative z-[1] block">
                {item.label}
              </Link>
              {hasSubmenu && (
                <div className="invisible absolute left-0 top-full z-[60] min-w-[160px] pt-2 opacity-0 transition-opacity duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <ul className="flex flex-col space-y-2 border border-black/20 bg-white p-4 text-[10px] font-normal shadow-lg">
                    {item.subcategories.map((sub: string, subIndex: number) => (
                      <li key={sub}>
                        <Link
                          href={`${link}/${item.href}/${item.links[subIndex]}`}
                          className="block text-left text-black hover:underline"
                        >
                          {sub}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.li>
            );
          })}
        </motion.ul>
      </nav>
    </div>
  );
};

export default Header;
