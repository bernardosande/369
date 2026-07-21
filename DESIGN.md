---
name: "Calistenia 369"
colors:
  brand: "#FF4800"
  brandDim: "#C4551F"
  background: "#0D0D0D"
  surface: "#111111"
  card: "#0A0A0A"
  borderSubtle: "#1E1E1E"
  borderSecondary: "#2A2A2A"
  borderEvident: "#333333"
typography:
  display: "Tanker, sans-serif"
  logo: "Oswald, sans-serif"
  body: "Inter, sans-serif"
rounded:
  none: "0px"
  sm: "4px"
  md: "8px"
  lg: "12px"
  full: "9999px"
spacing:
  base: "8px"
  card: "24px"
  section: "64px"
aliases:
  # Marca darkOnly — mesmo valor em light/dark (ver docs/specs/design-md-canonical-schema.md, AD24)
  bg:      { light: "#0D0D0D", dark: "#0D0D0D" }
  surface: { light: "#111111", dark: "#111111" }
  fg:      { light: "#FFFFFF", dark: "#FFFFFF" }
  fgMuted: { light: "rgba(255,255,255,.5)", dark: "rgba(255,255,255,.5)" }  # opacidade 40-70% na fonte, não hex fixo
  border:  { light: "#1E1E1E", dark: "#1E1E1E" }
  accent:  { light: "#FF4800", dark: "#FF4800" }
colorMode: "darkOnly"
---

# 369 Brand System (Calistenia)

Este documento segue o padrão aberto do **Google Labs (`design.md`)** para integração de IA e documenta todas as diretrizes visuais, cores, tipografia e componentes baseados no design system atual do projeto. Ele serve como fonte da verdade (Source of Truth) para manter a consistência visual em novas telas e componentes.

---

## 🎨 Cores e Aplicação Semântica

O tema principal é **Dark Mode**, com uma identidade estética premium, agressiva e moderna, destacando pontos de ação com um laranja vibrante (neon/glow). Devem-se utilizar as classes e variáveis (como do Tailwind) em vez de hard-coding de hexadecimais no código fonte.

### Primária (Destaque)
- **Orange (Brand):** Token `brand`. Usado para Call to Actions, ícones de destaque, textos importantes e efeitos de brilho (glow).
- **Orange Dim:** Token `brandDim`.
- **Gradient Orange:** Transição baseada na cor da marca para tons mais claros.

### Backgrounds & Superfícies
- **Dark (Fundo da página):** Token `background` (Quase preto, tom extremamente escuro).
- **Surface (Inputs/Caixas):** Token `surface`.
- **Card (Cards e containers):** Token `card`.

### Bordas e Divisórias
- **Border 1:** Token `borderSubtle` (Sutil).
- **Border 2:** Token `borderSecondary` (Secundária).
- **Border 3:** Token `borderEvident` (Mais evidente).

### Textos
- **Primary:** Branco puro (`text-white`) para alto contraste.
- **Muted:** Branco com opacidade (`text-white/40` a `text-white/70`) para legendas, textos secundários e placeholders.

---

## 🔤 Tipografia e Performance (Pilar Anti-Base64)

O projeto utiliza três fontes principais, importadas de forma otimizada para garantir alta legibilidade e performance arquitetural.

### 🚀 Performance e Carregamento Otimizado (Pilar Anti-Base64)
Para evitar o "Buraco Negro do Base64" (exaustão da janela de contexto LLM e lentidão visual), **é estritamente proibido embutir arquivos de fonte em Base64 ou arquivos binários pesados diretamente no código ou na documentação.**
As fontes (`Tanker`, `Oswald` e `Inter`) devem ser carregadas via **CDN oficial / Google Fonts (arquivos otimizados `.woff2`)** com estratégia de `preconnect` / `preload` no `index.html` ou geridas nativamente por loaders de framework (ex: `next/font`), eliminando bloqueio de renderização (FOUT/FOIT).

### Hierarquia e Tokens:
1. **Display (Títulos Grandes):** Token `display` (`Tanker`)
   - Uso: Títulos imponentes, numerais de destaque, cabeçalhos principais.
   - Classe Tailwind: `font-display`
2. **Logo:** Token `logo` (`Oswald`)
   - Uso: Exclusivo para a assinatura da marca (ex: "CALISTENIA 369").
   - Classe Tailwind: `font-logo` ou `.brand-logo`
3. **Body (Texto Corrido):** Token `body` (`Inter`)
   - Uso: Textos comuns, descrições, botões, inputs, labels.
   - Classe Tailwind: `font-body` (sans-serif)

---

## ✨ Efeitos e Estética (Aesthetics)

A estética mistura brutalismo escuro com "Glassmorphism" moderno e efeitos de neon.

- **Glassmorphism (Cartões):**
  - Uso: Cartões de resumo, formulários.
  - Classe Tailwind: `.glass-card` (Fundo translúcido `bg-white/[0.03]`, desfoque `backdrop-blur-md` e borda baseada em `borderSubtle`).
- **Orange Glows (Brilhos):**
  - Uso: Sombras de botões ou fundos de seção.
  - Classes: `shadow-orange-glow`, `bg-orange-glow` (radial gradient), `.border-glow`.
- **Grid Pattern:**
  - Uso: Textura de fundo estilo "papel milimetrado escuro" para dar um ar técnico/engenharia do corpo.
  - Classe Tailwind: `bg-grid-pattern bg-grid opacity-20` (ou 40).
- **Animações (Micro-interações):**
  - O projeto utiliza animações de entrada suaves: `animate-fade-up`, `animate-fade-up-delay`, `animate-fade-in`.
  - Efeitos de hover nos botões com varredura de luz (`.btn-orange::before`).

---

## 🧩 Componentes Base

### Botões
- **`.btn-orange` (Primário):** Botão laranja com texto maiúsculo, espaçado (`tracking-[0.15em]`), que acende um *glow* laranja ao passar o mouse.
- **`.btn-ghost` (Secundário):** Botão transparente com borda cinza. Ao passar o mouse, ganha um fundo levemente branco e texto em destaque.

### Formulários
- **`.input-dark`:** Inputs com fundo baseado no token `surface`, borda baseada no token `borderSubtle` e transição suave. Ao focar (`focus`), ganha borda e leve sombra laranja.
- **`.label-field`:** Labels de formulário pequenos (`11px`), em maiúsculo, com bastante espaçamento entre letras (`tracking-[0.2em]`) e cor secundária.

### Tipografia Auxiliar
- **`.section-tag`:** Tagzinha usada antes de grandes títulos para dar contexto (Laranja, pequena, maiúscula e muito espaçada). Ex: "TREINO DE HOJE".
- **`.text-gradient-orange`:** Aplica um gradiente no texto indo do laranja da marca para um laranja mais claro.

---

## 📝 UX Writing e Tom de Voz

- **Estilo de Escrita:** Agressivo, imperativo, direto e motivacional (ex: "TREINE AGORA", e nunca o passivo "Gostaria de treinar?"). O foco é brutalismo e performance.
- **Capitalização:** Todos os botões (`.btn-orange`) e tags de seção (`.section-tag`) devem estar obrigatoriamente em `UPPERCASE`. Títulos maiores geralmente usam `UPPERCASE` para impacto devido à geometria da fonte Tanker.
- **Pontuação:** É expressamente proibido o uso de ponto final em Calls to Action (CTAs), botões e títulos principais.
- **Jargões e Léxico:** Mantenha a comunicação alinhada ao vocabulário fitness/calistenia. Evite um tom excessivamente corporativo ou "dócil". A marca transparece disciplina e força.
