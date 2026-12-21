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
      text: "ACCEDÉ A LANZAMIENTOS Y NOVEDADES EXCLUSIVAS. \nCREA TU CUENTA Y OBTENÉ 10% OFF EN TU PRIMERA COMPRA ONLINE.",
      cta: "CREA TU CUENTA"
    },
    en: {
      title: "JOIN THE KOSTÜME COMMUNITY",
      text: "ACCESS EXCLUSIVE LAUNCHES AND NEWS. \nCREATE YOUR ACCOUNT AND GET 10% OFF ON YOUR FIRST ONLINE PURCHASE.",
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
          className="fixed z-40 bottom-4 left-4 right-4 md:left-auto md:bottom-6 md:right-6 md:w-[380px] bg-[#111] text-white p-6 md:p-7"
        >
          <button
            onClick={onClose}
            aria-label={language === 'es' ? 'Cerrar' : 'Close'}
            className="absolute top-3 right-3 w-8 h-8 flex items-center justify-center cursor-pointer hover:opacity-70 transition-opacity"
          >
            <div className="w-3.5 h-3.5 relative">
              <div className="w-full h-[1.5px] bg-white absolute top-1/2 left-0 rotate-45 transform -translate-y-1/2" />
              <div className="w-full h-[1.5px] bg-white absolute top-1/2 left-0 -rotate-45 transform -translate-y-1/2" />
            </div>
          </button>

          <h2 className="text-white text-lg md:text-xl font-bold uppercase leading-tight tracking-tight mb-3 pr-8">
            {content.title}
          </h2>

          <p className="text-white text-[11px] md:text-xs uppercase leading-relaxed mb-5">
            {content.text.split('\n').map((line, index) => (
              <span key={index}>
                {line}
                {index < content.text.split('\n').length - 1 && <br />}
              </span>
            ))}
          </p>

          <button
            onClick={handleSubscribe}
            className="block w-full bg-white text-black border border-white px-6 py-3 uppercase text-xs md:text-sm hover:bg-transparent hover:text-white transition-colors duration-300"
          >
            {content.cta}
          </button>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default PopupModal;
