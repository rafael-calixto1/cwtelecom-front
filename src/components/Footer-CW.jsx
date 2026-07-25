import React, { useEffect } from 'react';
import './Footer-CW.css';

export default function FooterCW() {
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const backToTopBtn = document.getElementById('backToTopCW');

    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn?.classList.add('active');
      } else {
        backToTopBtn?.classList.remove('active');
      }
    });

    backToTopBtn?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }, []);

  return (
    <footer className="footer-cw">
      {/* CTA Section */}
      <div className="footer_cta_section">
        <h2>Contrate hoje a internet mais estável de Suzano!</h2>
        <a href="https://api.whatsapp.com/send/?phone=551147524843" className="cta_btn">
          Assine agora →
        </a>
      </div>

      {/* Footer Main - 4 Columns */}
      <div className="footer_main_cw">
        <div className="container_footer">
          {/* Column 1 - Links Úteis */}
          <div className="footer_column_cw">
            <h4 className="footer_title_cw">Links úteis</h4>
            <ul className="footer_list_cw">
              <li><a href="/">Home</a></li>
              <li><a href="https://www.instagram.com/conexaowebtelecom/">Quem somos</a></li>
              <li><a href="#aplicativo">Aplicativo CW</a></li>
              <li><a href="https://api.whatsapp.com/send/?phone=551147524843">Contato</a></li>
            </ul>

            <h4 className="footer_title_cw">Telefone</h4>
            <a href="https://api.whatsapp.com/send/?phone=551147524843" className="whatsapp_link">
              WhatsApp (11) 4752-4843
            </a>
          </div>

          {/* Column 2 - Endereço 1 */}
          <div className="footer_column_cw">
            <h4 className="footer_title_cw">Endereço</h4>
            <ul className="footer_list_cw">
              <li><a href="/">Para sua casa</a></li>
              <li><a href="/para-empresas">Para sua empresa</a></li>
              <li><a href="https://vantagens.cwtelecom.net.br/">Clube de Cupons</a></li>
            </ul>
          </div>

          {/* Column 3 - Endereço 2 */}
          <div className="footer_column_cw">
            <h4 className="footer_title_cw">Endereço</h4>
            <p className="footer_address">
              Estrada Takashi Kobata, 572<br />
              JD. Europa – Suzano-SP
            </p>

            <h4 className="footer_title_cw">Siga-nos</h4>
            <div className="social_links_cw">
              <a href="https://www.facebook.com/conexaowebtelecom" target="_blank" rel="noopener noreferrer" className="social_icon">f</a>
              <a href="https://www.instagram.com/conexaowebtelecom/" target="_blank" rel="noopener noreferrer" className="social_icon">📷</a>
            </div>
            <img src="/images/verificada.png" alt="Verificada por ReclameAQUI" className="verified_badge_img" />
          </div>

          {/* Column 4 - Logo & Contact */}
          <div className="footer_column_cw">
            <h4 className="footer_title_cw">Contato</h4>
            <a href="mailto:atendimento@cwtelecom.net.br" className="email_link">
              atendimento@cwtelecom.net.br
            </a>
            <img src="/images/logo.png" alt="CW Telecom" className="logo_footer_img" />
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer_bottom_cw">
        <div className="container_footer_bottom">
          <div className="bottom_left">
            <a href="https://api.whatsapp.com/send/?phone=551147524843" className="btn_whatsapp_bottom">
              Assine pelo WhatsApp
            </a>
            <a href="https://central.conexaoweb.hubsoft.com.br/central/login" className="btn_login_bottom">
              Área do Cliente
            </a>
          </div>

          <div className="bottom_middle">
            <h5>Baixe nosso Aplicativo:</h5>
            <div className="app_links_images">
              <a href="https://apps.apple.com/us/app/conex%C3%A3o-web/id1590910542" target="_blank" rel="noopener noreferrer">
                <img src="/images/app-store.png" alt="Disponível na App Store" />
              </a>
              <a href="https://play.google.com/store/apps/details?id=com.hubsoft_client_app.conexaoweb" target="_blank" rel="noopener noreferrer">
                <img src="/images/play-store.png" alt="Disponível no Google Play" />
              </a>
            </div>
          </div>

          <div className="bottom_right">
            <p>© Conexão Web - Todos os direitos reservados.</p>
            <p className="footer_credit">
              <a href="https://delipe.com/" target="_blank" rel="noopener noreferrer">DELIPE</a>
            </p>
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button id="backToTopCW" className="back_to_top_cw" title="Voltar ao topo">
        ↑
      </button>
    </footer>
  );
}
