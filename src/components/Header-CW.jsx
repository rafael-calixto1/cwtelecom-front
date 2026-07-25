import React, { useState } from 'react';
import './Header-CW.css';

const WHATSAPP_URL =
  'https://api.whatsapp.com/send/?phone=551147524843&text=Ol%C3%A1%21%20Quero%20contratar%20a%20internet%20da%20Conex%C3%A3o%20Web.%20Poderia%20me%20passar%20mais%20informa%C3%A7%C3%B5es%3F&type=phone_number&app_absent=0';

const IconWhatsApp = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" aria-hidden="true">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.174.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884a9.82 9.82 0 016.988 2.898 9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const IconUserPlus = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20" aria-hidden="true">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="8" x2="12" y2="16" />
    <line x1="8" y1="12" x2="16" y2="12" />
  </svg>
);

const IconTicket = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20" aria-hidden="true">
    <path d="M3 8a2 2 0 012-2h14a2 2 0 012 2v2a2 2 0 000 4v2a2 2 0 01-2 2H5a2 2 0 01-2-2v-2a2 2 0 000-4V8z" />
    <line x1="9" y1="8" x2="9" y2="16" strokeDasharray="2 2" />
  </svg>
);

const IconPin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="20" height="20" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const IconFacebook = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28" aria-hidden="true">
    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 3.925 23.094 9.101 24v-8.437H6.627v-3.49h2.474V9.9c0-3.323 1.966-5.158 4.983-5.158 1.444 0 2.955.26 2.955.26v3.28h-1.665c-1.64 0-2.15 1.026-2.15 2.078v2.494h3.66l-.585 3.49h-3.075V24C20.075 23.094 24 18.1 24 12.073z" />
  </svg>
);

const IconInstagram = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28" aria-hidden="true">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
  </svg>
);

export default function HeaderCW() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="cw-header">
      {/* Barra superior verde */}
      <div className="cw-topbar">
        <div className="cw-topbar-links">
          <a href="/">Para sua casa</a>
          <a href="/para-empresas">Para sua empresa</a>
          <a href="https://vantagens.cwtelecom.net.br/" className="cw-topbar-cupom">
            <IconTicket />
            <span>Clube de Cupons</span>
          </a>
        </div>
        <a
          href="https://maps.app.goo.gl/k1XKhx1Pyvu5inNVA"
          target="_blank"
          rel="noopener noreferrer"
          className="cw-topbar-address"
        >
          <IconPin />
          <span>Estrada Takashi Kobata, 572 - JD. Europa - Suzano-SP</span>
        </a>
      </div>

      {/* Barra principal branca */}
      <div className="cw-mainbar">
        <a href="/" className="cw-logo">
          <img src="/images/logo.png" alt="Conexão Web Telecom" />
        </a>

        <button
          className={`cw-burger ${mobileMenuOpen ? 'is-open' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menu"
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`cw-nav ${mobileMenuOpen ? 'is-open' : ''}`}>
          <a href="/">Home</a>
          <a href="https://www.instagram.com/conexaowebtelecom/">Quem Somos</a>
          <a href="/#aplicativo">Aplicativo CW</a>
          <a href={WHATSAPP_URL}>Contato</a>
        </nav>

        <div className={`cw-actions ${mobileMenuOpen ? 'is-open' : ''}`}>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="cw-btn cw-btn-whatsapp">
            <IconWhatsApp />
            <span>Assine pelo WhatsApp</span>
          </a>
          <a
            href="https://central.conexaoweb.hubsoft.com.br/central/login"
            target="_blank"
            rel="noopener noreferrer"
            className="cw-btn cw-btn-outline"
          >
            <IconUserPlus />
            <span>Área do Cliente</span>
          </a>
          <div className="cw-socials">
            <a href="https://www.facebook.com/conexaowebtelecom" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <IconFacebook />
            </a>
            <a href="https://www.instagram.com/conexaowebtelecom/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <IconInstagram />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
