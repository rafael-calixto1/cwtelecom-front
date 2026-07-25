# 🚀 Clone Conexão Web - React

Site da Conexão Web Telecom recriado em React com componentes Header e Footer autênticos.

**Status:** ✅ Pronto para rodar  
**Fonte:** Poppins  
**Cores:** Verde `#0aa52b` + Limão `#bdf903`

---

## 📦 Como rodar

### Opção 1: Terminal direto

```bash
cd C:\Users\User\Desktop\clone-cw
npm install
npm run dev
```

### Opção 2: Atalho (copiar e colar no CMD/PowerShell)

```bash
cd C:\Users\User\Desktop\clone-cw && npm install && npm run dev
```

### 3. Abrir no navegador

Após o servidor iniciar, acesse:
```
http://localhost:5173
```

(Se a porta 5173 estiver ocupada, ele usará 5174, 5175, etc — o terminal vai mostrar qual)

---

## 📁 Estrutura

```
clone-cw/
├── src/
│   ├── components/
│   │   ├── Header-CW.jsx        ← Header Conexão Web
│   │   ├── Header-CW.css
│   │   ├── Footer-CW.jsx        ← Footer Conexão Web
│   │   └── Footer-CW.css
│   ├── App.jsx                  ← App principal
│   ├── App.css
│   ├── index.jsx
│   └── index.css
├── public/
│   └── images/                  ← 10 imagens do site original
│       ├── logo.png
│       ├── phone.png
│       ├── app-store.png
│       ├── play-store.png
│       ├── verificada.png
│       ├── card-1.png
│       ├── card-2.png
│       ├── card-3.png
│       ├── card-4.png
│       └── app.png
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Requisitos

- **Node.js 16+** (baixar em https://nodejs.org)
- **npm** (vem com Node.js)

---

## 🎨 Componentes

### Header
- Barra verde superior com: "Para sua casa", "Para sua empresa", "Clube de Cupons", endereço
- Barra branca com: logo, navegação (Home, Quem Somos, Aplicativo CW, Contato), botões WhatsApp + Área do Cliente, redes sociais
- Responsivo com menu hambúrguer em mobile
- SVG icons inline (WhatsApp, Facebook, Instagram, cupom, localização)

### Footer
- Seção CTA amarela: "Contrate hoje a internet mais estável"
- 4 colunas: Links úteis, Telefone, Endereço, Contato
- Imagem do selo "Verificada por ReclameAQUI"
- Apps (App Store, Google Play) com imagens
- Footer bottom com copyright + botões
- Botão "Voltar ao topo" flutuante

### Seções
- **Hero**: "Tranquilidade garantida..." + imagem telefonia
- **Planos**: 4 cards (200mb, 400mb, 600mb, 800mb) com preços
- **Vantagens**: 5 cards de diferenciais
- **FAQ**: 4 perguntas frequentes

---

## 🚀 Comandos úteis

| Comando | O que faz |
|---------|-----------|
| `npm run dev` | Inicia servidor de dev |
| `npm run build` | Build para produção (pasta `dist/`) |
| `npm run preview` | Visualiza build local |

---

## 🎯 Customizações rápidas

### Mudar cores
Edite em `src/index.css` ou `src/components/Header-CW.css`:
```css
:root {
  --cw-primary: #0aa52b;   /* Verde */
  --cw-secondary: #bdf903; /* Limão */
}
```

### Mudar links WhatsApp
Edite em `src/components/Header-CW.jsx`:
```javascript
const WHATSAPP_URL = 'sua_url_aqui';
```

### Adicionar mais imagens
Coloque em `public/images/` e use:
```jsx
<img src="/images/seu-arquivo.png" alt="descrição" />
```

---

## 📞 Links usados

- WhatsApp: `+551147524843`
- Área do Cliente: `https://central.conexaoweb.hubsoft.com.br/central/login`
- Instagram: `https://www.instagram.com/conexaowebtelecom/`
- Facebook: `https://www.facebook.com/conexaowebtelecom`

---

## 🛠️ Troubleshooting

**Porta já em uso:**
```bash
npm run dev -- --port 3000
```

**Dependências quebradas:**
```bash
rm -r node_modules
npm install
```

**Imagens não carregam:**
Verifique se estão em `public/images/` e use caminho `/images/nome.png`

---

## 📝 Nota

Todos os componentes foram extraídos do design real de **https://www.cwtelecom.net.br**  
Cores, tipografia, layout e imagens são fidedignos ao original.

---

**Criado com ❤️ em Julho 2026**
