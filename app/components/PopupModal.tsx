"use client"

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from '../context/LocationContext';
import { getEshopBase } from '../data/countries';

interface PopupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const PopupModal: React.FC<PopupModalProps> = ({ isOpen, onClose }) => {
  const { region, language } = useLocation();

  const modalContent = {
    es: {
      title: "UNITE A LA COMUNIDAD KOSTÜME",
      text: "ACCEDÉ A LANZAMIENTOS Y NOVEDADES\u00A0EXCLUSIVAS. \nCREA TU CUENTA Y OBTENÉ 10% OFF EN TU PRIMERA COMPRA\u00A0ONLINE.",
      cta: "CREA TU CUENTA"
    },
    en: {
      title: "JOIN THE KOSTÜME COMMUNITY",
      text: "ACCESS EXCLUSIVE LAUNCHES AND\u00A0NEWS. \nCREATE YOUR ACCOUNT AND GET 10% OFF ON YOUR FIRST ONLINE\u00A0PURCHASE.",
      cta: "CREATE ACCOUNT"
    }
  };

  const content = modalContent[language as keyof typeof modalContent] || modalContent.es;
  const registerLink = `${getEshopBase(region)}/account/register/`;

  const handleSubscribe = () => {
    window.open(registerLink, '_blank');
    onClose();
  };

  // Floating card: tarjeta abajo a la derecha, sin overlay ni bloqueo de la navegación.
  // En mobile ocupa el ancho de la pantalla con 16px de margen.
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.aside
          role="dialog"
          aria-label={content.title}
          initial={{ y: 24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed z-40 bottom-4 left-4 right-4 md:left-auto md:bottom-6 md:right-6 md:w-[320px] bg-[#111] text-white px-5 py-5"
        >
          <button
            onClick={onClose}
            aria-label={language === 'es' ? 'Cerrar' : 'Close'}
            className="absolute top-2 right-2 w-8 h-8 flex items-center justify-center cursor-pointer hover:opacity-70 transition-opacity"
          >
            <div className="w-3 h-3 relative">
              <div className="w-full h-[1.5px] bg-white absolute top-1/2 left-0 rotate-45 transform -translate-y-1/2" />
              <div className="w-full h-[1.5px] bg-white absolute top-1/2 left-0 -rotate-45 transform -translate-y-1/2" />
            </div>
          </button>

          <h2 className="text-white text-base md:text-[17px] font-bold uppercase leading-tight tracking-tight mb-2 pr-8 [text-wrap:balance]">
            {content.title}
          </h2>

          <p className="text-white text-[10px] md:text-[11px] uppercase leading-snug mb-4 [text-wrap:balance]">
            {content.text.split('\n').map((line, index) => (
              <span key={index}>
                {line}
                {index < content.text.split('\n').length - 1 && <br />}
              </span>
            ))}
          </p>

          <button
            onClick={handleSubscribe}
            className="block w-full bg-white text-black border border-white px-5 py-2.5 uppercase text-[11px] md:text-xs hover:bg-transparent hover:text-white transition-colors duration-300"
          >
            {content.cta}
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default PopupModal;
