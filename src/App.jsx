import React from 'react';
import HeaderCW from './components/Header-CW';
import FooterCW from './components/Footer-CW';
import './App.css';

export default function AppCW() {
  return (
    <div className="app_cw">
      <HeaderCW />

      <main className="main_cw">
        {/* Hero Section */}
        <section className="hero_cw">
          <div className="hero_content">
            <h1>Tranquilidade garantida com Wi-Fi que chega onde você precisa.</h1>
            <p>Estabilidade para o seu dia e Wi-Fi que cobre a casa inteira.</p>
            <div className="hero_buttons">
              <a href="https://api.whatsapp.com/send/?phone=551147524843" className="btn_hero_primary">
                Assine pelo WhatsApp
              </a>
              <button className="btn_hero_secondary">Wi-Fi Mesh</button>
            </div>
          </div>
          <div className="hero_image">
            <img src="/images/phone.png" alt="Telefonia" />
          </div>
        </section>

        {/* Plans Section */}
        <section className="plans_section_cw">
          <div className="container_plans">
            <h2>Conecte sua casa com o plano perfeito!</h2>
            <p>Assine os melhores planos de internet fibra óptica com Wi-Fi grátis e suporte personalizado.</p>

            <div className="plans_grid">
              {/* Plan 1 */}
              <div className="plan_card">
                <h3>200<span>mb</span></h3>
                <p className="plan_subtitle">CONTRATE E LEVE 300 mega</p>
                <div className="plan_price">
                  <span className="price">R$ 89,90</span>
                  <span className="period">/mês*</span>
                </div>
                <ul className="plan_features">
                  <li>✓ Wi-Fi 5 - Incluso</li>
                  <li>✓ CW PLAY - mais de 165 canais</li>
                  <li>✓ Suporte Humanizado</li>
                </ul>
                <a href="https://api.whatsapp.com/send/?phone=551147524843&text=Olá! Tenho interesse no plano de 300 mega." className="plan_btn">Assine agora</a>
              </div>

              {/* Plan 2 */}
              <div className="plan_card">
                <h3>400<span>mb</span></h3>
                <p className="plan_subtitle">CONTRATE E LEVE 600 mega</p>
                <div className="plan_price">
                  <span className="price">R$ 99,90</span>
                  <span className="period">/mês*</span>
                </div>
                <ul className="plan_features">
                  <li>✓ Wi-Fi 5 - Incluso</li>
                  <li>✓ CW PLAY - mais de 165 canais</li>
                  <li>✓ Suporte Humanizado</li>
                </ul>
                <a href="https://api.whatsapp.com/send/?phone=551147524843&text=Olá! Tenho interesse no plano de 600 mega." className="plan_btn">Assine agora</a>
              </div>

              {/* Plan 3 - Most Popular */}
              <div className="plan_card highlighted">
                <div className="badge">PLANO MAIS VENDIDO</div>
                <h3>600<span>mb</span></h3>
                <p className="plan_subtitle">CONTRATE E LEVE 800 mega</p>
                <div className="plan_price">
                  <span className="price">R$ 129,90</span>
                  <span className="period">/mês*</span>
                </div>
                <ul className="plan_features">
                  <li>✓ Wi-Fi 6 - Incluso</li>
                  <li>✓ CW PLAY - mais de 165 canais</li>
                  <li>✓ Suporte Humanizado</li>
                  <li>✓ CW VOICE - Telefonia Fixa</li>
                </ul>
                <a href="https://api.whatsapp.com/send/?phone=551147524843&text=Olá! Tenho interesse no plano de 800 mega." className="plan_btn">Assine agora</a>
              </div>

              {/* Plan 4 */}
              <div className="plan_card">
                <p className="plan_badge">Plano Premium</p>
                <p className="plan_subtitle_bold">Mais Completo</p>
                <h3>800<span>mb</span></h3>
                <div className="plan_price">
                  <span className="price">R$ 149,90</span>
                  <span className="period">/mês*</span>
                </div>
                <ul className="plan_features">
                  <li>✓ Wi-Fi 6 - Incluso</li>
                  <li>✓ CW PLAY - mais de 165 canais</li>
                  <li>✓ Suporte Humanizado</li>
                  <li>✓ CW VOICE - Telefonia Fixa</li>
                  <li>✓ CW VISION ou REDE MESH</li>
                </ul>
                <a href="https://api.whatsapp.com/send/?phone=551147524843&text=Olá! Tenho interesse no plano de 800 mega com CW Vision ou Mesh." className="plan_btn">Assine agora</a>
              </div>
            </div>
          </div>
        </section>

        {/* Advantages Section */}
        <section className="advantages_cw">
          <div className="container_plans">
            <h2>Vantagens de ser Conexão Web</h2>
            <div className="advantages_grid">
              <div className="advantage_card">
                <div className="advantage_icon">🌐</div>
                <h3>Internet 100% Fibra Óptica</h3>
              </div>
              <div className="advantage_card">
                <div className="advantage_icon">👥</div>
                <h3>Atendimento diferenciado</h3>
              </div>
              <div className="advantage_card">
                <div className="advantage_icon">⚡</div>
                <h3>Suporte rápido e eficiente</h3>
              </div>
              <div className="advantage_card">
                <div className="advantage_icon">🚀</div>
                <h3>Velocidade real contratada</h3>
              </div>
              <div className="advantage_card">
                <div className="advantage_icon">✨</div>
                <h3>Estabilidade</h3>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="faq_section_cw">
          <div className="container_plans">
            <h2>Perguntas Frequentes</h2>
            <div className="faq_grid">
              <div className="faq_item">
                <h4>Todos os planos incluem Wi-Fi Grátis?</h4>
                <p>Sim! Todos os nossos planos incluem Wi-Fi grátis de alta qualidade.</p>
              </div>
              <div className="faq_item">
                <h4>Quais são os horários de atendimento?</h4>
                <p>Nosso atendimento funciona de segunda a domingo, 24 horas por dia.</p>
              </div>
              <div className="faq_item">
                <h4>Como faço para trocar de plano?</h4>
                <p>Entre em contato conosco via WhatsApp e faremos a alteração em minutos.</p>
              </div>
              <div className="faq_item">
                <h4>Quais são os benefícios?</h4>
                <p>Internet rápida, Wi-Fi grátis, CW PLAY com 165+ canais e suporte humanizado.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FooterCW />
    </div>
  );
}
