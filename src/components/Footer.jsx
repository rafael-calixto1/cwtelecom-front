import React from 'react';
import './Footer.css';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Footer Top */}
      <div className="footer_top">
        <div className="footer_top_inner">
          {/* Column 1 */}
          <div className="footer_column">
            <h4 className="footer_title">About Bridge</h4>
            <div className="footer_content">
              <p>
                Bridge is a modern, creative and professional theme designed for
                digital agencies and creative professionals.
              </p>
              <div className="footer_social">
                <a href="#" className="footer_social_link" title="Facebook">
                  f
                </a>
                <a href="#" className="footer_social_link" title="Twitter">
                  𝕏
                </a>
                <a href="#" className="footer_social_link" title="Instagram">
                  📷
                </a>
                <a href="#" className="footer_social_link" title="LinkedIn">
                  in
                </a>
              </div>
            </div>
          </div>

          {/* Column 2 */}
          <div className="footer_column">
            <h4 className="footer_title">Quick Links</h4>
            <ul className="footer_list">
              <li><a href="/about">About Us</a></li>
              <li><a href="/services">Services</a></li>
              <li><a href="/portfolio">Portfolio</a></li>
              <li><a href="/team">Our Team</a></li>
              <li><a href="/contact">Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3 */}
          <div className="footer_column">
            <h4 className="footer_title">Services</h4>
            <ul className="footer_list">
              <li><a href="/web-design">Web Design</a></li>
              <li><a href="/web-development">Web Development</a></li>
              <li><a href="/seo">SEO Optimization</a></li>
              <li><a href="/digital-marketing">Digital Marketing</a></li>
              <li><a href="/consulting">Consulting</a></li>
            </ul>
          </div>

          {/* Column 4 */}
          <div className="footer_column">
            <h4 className="footer_title">Get In Touch</h4>
            <div className="footer_contact">
              <p>
                <strong>Address:</strong><br />
                123 Creative Street<br />
                São Paulo, SP 01000-000<br />
                Brazil
              </p>
              <p>
                <strong>Phone:</strong><br />
                <a href="tel:+551199999999">(11) 9999-9999</a>
              </p>
              <p>
                <strong>Email:</strong><br />
                <a href="mailto:contact@bridge.com">contact@bridge.com</a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer_bottom">
        <div className="footer_bottom_inner">
          <div className="footer_copyright">
            <p>
              &copy; {currentYear} <strong>Bridge</strong>. All rights reserved.
            </p>
          </div>
          <div className="footer_bottom_menu">
            <ul>
              <li><a href="/privacy">Privacy Policy</a></li>
              <li><a href="/terms">Terms & Conditions</a></li>
              <li><a href="/sitemap">Sitemap</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button className="back_to_top" id="backToTop" title="Back to Top">
        ↑
      </button>
    </footer>
  );
}
