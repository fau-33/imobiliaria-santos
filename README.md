# Imobiliária Santos

Landing page institucional responsiva (mobile-first) desenvolvida para a **Imobiliária Santos** — um projeto demonstrativo fictício ambientado em **Salvador - BA**, construído com foco em performance, acessibilidade, arquitetura limpa e dados centralizados.

<p align="left">
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/Vercel-Production-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />
</p>

## Deploy em Produção

Acesse o site publicado na Vercel:

**[https://imobiliaria-santos-ebon.vercel.app](https://imobiliaria-santos-ebon.vercel.app)**

---

## Preview / Screenshots

<table>
  <tr>
    <th align="center" width="72%">Desktop (1440 × 900)</th>
    <th align="center" width="28%">Mobile (390 × 844)</th>
  </tr>
  <tr>
    <td align="center" valign="top">
      <img src="./docs/desktop.png" alt="Preview Desktop da Imobiliária Santos" width="100%" />
    </td>
    <td align="center" valign="top">
      <img src="./docs/mobile.png" alt="Preview Mobile da Imobiliária Santos" width="100%" />
    </td>
  </tr>
</table>

---

## Principais Funcionalidades e Seções

- **TopBar institucional:** horário de atendimento, link telefônico direto (`tel:`) e registro CRECI vindos de uma configuração centralizada.
- **Header fixo e responsivo:** logotipo otimizado com `next/image`, navegação suave por âncoras (`Sobre`, `Serviços`, `Corretores`, `Fale conosco`), CTA de atendimento via WhatsApp e menu hambúrguer acessível para dispositivos móveis.
- **Hero + Banner:** chamada principal com hierarquia tipográfica em `Plus Jakarta Sans`, CTAs para navegação interna e captação de imóveis via WhatsApp e vitrine fotográfica otimizada.
- **Sobre (`#about`):** apresentação institucional com layout em duas colunas e destaques visuais na identidade azul da marca.
- **Serviços (`#services`):** faixa em largura total no azul institucional listando os serviços (*Venda*, *Aluguel*, *Financiamento* e *Parcerias*) de forma dinâmica.
- **Corretores (`#brokers`):** seção dedicada à equipe credenciada com botão direto para atendimento no WhatsApp.
- **Contato (`#contact`):** mapa interativo incorporado do Google Maps (Caminho das Árvores / Pituba, Salvador - BA) e 3 cards de escritórios com links de telefone, e-mail e WhatsApp pré-preenchido.
- **Footer e Botão Flutuante:** rodapé completo com links institucionais, redes sociais, retorno ao topo, aviso de demonstração e botão flutuante discreto do WhatsApp (`WhatsAppFloat`).
- **SEO e Identidade:** favicon vetorial próprio (`src/app/icon.svg`), metadados completos de SEO, Open Graph e Twitter Card em `src/app/layout.tsx`.

---

## Estrutura do Projeto

```text
├── docs/
│   ├── desktop.png
│   └── mobile.png
├── public/
│   └── images/
│       ├── banner.png
│       ├── corretores.png
│       ├── imovel-assinatura.png
│       └── logo.png
└── src/
    ├── app/
    │   ├── globals.css
    │   ├── icon.svg
    │   ├── layout.tsx
    │   └── page.tsx
    ├── components/
    │   ├── About.tsx
    │   ├── Banner.tsx
    │   ├── Brokers.tsx
    │   ├── Contact.tsx
    │   ├── Footer.tsx
    │   ├── Header.tsx
    │   ├── Hero.tsx
    │   ├── Services.tsx
    │   ├── TopBar.tsx
    │   └── WhatsAppFloat.tsx
    ├── data/
    │   └── site-config.ts
    ├── lib/
    │   └── whatsapp.ts
    └── types/
        └── index.ts
```

---

## Como Rodar Localmente

Pré-requisitos: **Node.js 20+** e **npm**.

```bash
# 1. Clone o repositório
git clone https://github.com/fau-33/imobiliaria-santos.git

# 2. Acesse a pasta do projeto
cd imobiliaria-santos

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

### Scripts úteis

```bash
npm run lint     # Executa a validação com ESLint
npm run build    # Gera o build de produção otimizado
npm run start    # Inicia o servidor com o build de produção
```

---

> **Aviso de demonstração:** este é um projeto fictício desenvolvido para fins de portfólio. Endereços, telefones, e-mails, redes sociais e CRECI são ilustrativos.

## Autor

Desenvolvido por **Flávio Leandro do Nascimento Félix**.

- **Portfólio:** [https://portfolio-flavio-phi.vercel.app](https://portfolio-flavio-phi.vercel.app)
- **GitHub:** [https://github.com/fau-33](https://github.com/fau-33)
