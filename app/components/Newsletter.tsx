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
      <h2 className="text-ink font-semibold mb-2">NEWSLETTER</h2>
      <form onSubmit={handleSubmit} className="flex flex-col w-full">
        <div className="flex w-full">
          <div className="flex-grow">
            <input
              type="email"
              placeholder="e-mail..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field"
              required
              autoComplete="email"
            />
          </div>
          <button
            type="submit"
            className="btn btn-primary btn-icon"
            disabled={loading}
            aria-label={language === 'es' ? 'Suscribirse' : 'Subscribe'}
          >
            {loading ? (
              <span className="animate-pulse">•••</span>
            ) : (
              <AiOutlineArrowRight size={20} />
            )}
          </button>
        </div>
        {message && (
          <p className="mt-2 text-xs text-ink/80">{message}</p>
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
