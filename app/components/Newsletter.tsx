'use client';

import React, { useState } from 'react';
import { AiOutlineArrowRight } from "react-icons/ai";
import { useLocation } from '../context/LocationContext';
import { getEshopBase } from '../data/countries';

const IFRAME_NAME = 'tn-newsletter-iframe';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const { region, language } = useLocation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      // Same payload as Tienda Nube's native footer newsletter form
      // (POST to storefront home; not /account/register)
      const form = document.createElement('form');
      form.method = 'POST';
      form.action = `${getEshopBase(region)}/`;
      form.target = IFRAME_NAME;
      form.style.display = 'none';

      const fields: Record<string, string> = {
        email,
        name: '',
        'winnie-pooh': '',
        message: 'Pedido de inscripción a newsletter',
        type: 'newsletter',
      };

      Object.entries(fields).forEach(([key, value]) => {
        const input = document.createElement('input');
        input.type = 'hidden';
        input.name = key;
        input.value = value;
        form.appendChild(input);
      });

      document.body.appendChild(form);
      form.submit();
      document.body.removeChild(form);

      setMessage(language === 'es' ? '¡Gracias por suscribirte!' : 'Thanks for subscribing!');
      setEmail('');
    } catch (error) {
      console.error('Error subscribing to newsletter:', error);
      setMessage(
        language === 'es'
          ? 'Error al suscribirse. Intenta nuevamente.'
          : 'Error subscribing. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full">
      <h2 className="text-black font-semibold mb-2">NEWSLETTER</h2>
      <form onSubmit={handleSubmit} className="flex flex-col w-full">
        <div className="flex w-full h-10">
          <div className="flex-grow h-full">
            <input
              type="email"
              placeholder="e-mail..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-full px-2 bg-[#f0f0f0] text-black border border-black/20 focus:outline-none box-border"
              required
              autoComplete="email"
            />
          </div>
          <button
            type="submit"
            className="bg-black flex items-center justify-center w-10 h-full flex-shrink-0"
            disabled={loading}
            aria-label={language === 'es' ? 'Suscribirse' : 'Subscribe'}
          >
            {loading ? (
              <span className="animate-pulse text-white">•••</span>
            ) : (
              <AiOutlineArrowRight size={20} color="white" />
            )}
          </button>
        </div>
        {message && (
          <p className="mt-2 text-xs text-black/80">{message}</p>
        )}
      </form>
      {/* Cross-origin POST target — avoids CORS; response stays off-page */}
      <iframe
        name={IFRAME_NAME}
        title="newsletter"
        className="hidden"
        tabIndex={-1}
        aria-hidden="true"
      />
    </div>
  );
};

export default Newsletter;
