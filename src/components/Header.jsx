import React, { useState } from 'react';
import './Header.css';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="header">
      {/* Top Bar */}
      <div className="header_top">
        <div className="header_top_inner">
          <div className="header_top_left">
            <span className="header_info">📞 Contact: (11) 9999-9999</span>
            <span className="header_info">✉️ Email: contact@example.com</span>
          </div>
          <div className="header_top_right">
            <a href="#" className="social_link">Facebook</a>
            <a href="#" className="social_link">Instagram</a>
            <a href="#" className="social_link">Twitter</a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="header_main">
        <div className="header_main_inner">
          {/* Logo */}
          <div className="logo">
            <a href="/">
              <span className="logo_text">BRIDGE</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile_menu_toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          {/* Navigation Menu */}
          <nav className={`navigation ${mobileMenuOpen ? 'active' : ''}`}>
            <ul className="nav_menu">
              <li className="nav_item">
                <a href="/" className="nav_link">Home</a>
              </li>
              <li className="nav_item">
                <a href="/about" className="nav_link">About</a>
              </li>
              <li className="nav_item dropdown">
                <a href="/services" className="nav_link">Services</a>
                <ul className="submenu">
                  <li><a href="/services/web">Web Design</a></li>
                  <li><a href="/services/dev">Development</a></li>
                  <li><a href="/services/seo">SEO</a></li>
                </ul>
              </li>
              <li className="nav_item">
                <a href="/portfolio" className="nav_link">Portfolio</a>
              </li>
              <li className="nav_item">
                <a href="/blog" className="nav_link">Blog</a>
              </li>
              <li className="nav_item">
                <a href="/contact" className="nav_link">Contact</a>
              </li>
            </ul>
          </nav>

          {/* Header Actions */}
          <div className="header_actions">
            <button className="search_button" title="Search">
              🔍
            </button>
            <button className="cta_button">Get Started</button>
          </div>
        </div>
      </div>

      {/* Sticky Indicator */}
      <div className="header_sticky_indicator"></div>
    </header>
  );
}
