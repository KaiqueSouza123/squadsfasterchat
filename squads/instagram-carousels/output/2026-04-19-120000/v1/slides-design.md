# Brief Visual — Carrossel FasterChat
**Tom 2 — Direto + Provocador**
**Data:** 2026-04-19
**Squad:** instagram-carousels
**Versão:** v1

---

## Identidade Visual

### Paleta de Cores
| Token | Hex | Uso |
|-------|-----|-----|
| Azul Primário | `#1E6FFF` | Logo, acentos, CTAs, acento em headlines |
| Preto Sólido | `#0D0D0D` | Fundo slides 1–4 e 8 |
| Branco | `#FFFFFF` | Texto principal |
| Branco Suave | `rgba(255,255,255,0.75)` | Texto de suporte |
| Vermelho Impacto | `#FF4545` | Elementos negativos (ela some, itens riscados) |

### Tipografia
- **Família:** Montserrat (Google Fonts)
- **Headline:** 66–82px, font-weight 800–900
- **Texto de suporte:** 36–42px, font-weight 500–600
- **Eyebrow / labels:** 22–26px, font-weight 700, letter-spacing 2–3px, uppercase
- **Logo FasterChat:** 38px, font-weight 800, cor #1E6FFF

### Viewport
- **Largura:** 1080px
- **Altura:** 1440px
- **Overflow:** hidden

---

## Slides

### Slide 01 — Hook
**Arquivo:** `slides/slide-01.html` | `slides/slide-01.png`
**Fundo:** `#0D0D0D` (preto sólido)
**Logo FasterChat:** Canto superior direito (OBRIGATÓRIO)
**Elementos de design:** Glow radial azul no canto superior direito, grid sutil, linha azul no rodapé
**Texto:**
> A IA DO WHATSAPP É **GRÁTIS.**
> Seus clientes perdidos por causa dela, **não.**
> Arrasta pra entender o que ninguém te conta

---

### Slide 02 — Dor 1
**Arquivo:** `slides/slide-02.html` | `slides/slide-02.png`
**Fundo:** `#0D0D0D`
**Elementos de design:** Linha decorativa azul (8px) na borda esquerda, deco-line azul (4px) antes do headline
**Texto:**
> A IA DA META RESPONDE PERGUNTAS **BÁSICAS.**
> "Qual o horário?" / "Vocês entregam?"
> Mas quando o cliente quer fechar — **ela some.** (em #FF4545)

---

### Slide 03 — Dor 2
**Arquivo:** `slides/slide-03.html` | `slides/slide-03.png`
**Fundo:** `#0D0D0D`
**Elementos de design:** "22h" fantasma em background, linha decorativa azul esquerda, badge de horário azul, card da resposta IA
**Texto:**
> Badge 22:00 — Seu cliente mandou mensagem
> Resposta IA: "Olá! Selecione uma das opções..."
> **ELE NÃO VOLTOU DE MANHÃ.** (MANHÃ em #FF4545)

---

### Slide 04 — Dor Profunda
**Arquivo:** `slides/slide-04.html` | `slides/slide-04.png`
**Fundo:** `#0D0D0D`
**Elementos de design:** Linha decorativa azul esquerda, "SEU NEGÓCIO." com tachado vermelho, lista com ❌ e itens riscados
**Texto:**
> A IA GRATUITA NÃO APRENDE COM ~~SEU NEGÓCIO.~~
> ❌ Não sabe seus ~~preços reais~~
> ❌ Não conhece seus ~~produtos~~
> ❌ Não tem sua ~~forma de atender~~
> Ela é **igual pra todo mundo** — e o seu negócio não é.

---

### Slide 05 — Bridge (Virada)
**Arquivo:** `slides/slide-05.html` | `slides/slide-05.png`
**Fundo:** Gradiente diagonal `#0D0D0D` → `#1E6FFF` (135deg)
**Elementos de design:** Glow radial central, linhas decorativas azuis no topo e rodapé, blocos VS com contraste
**Texto:**
> ❌ TER IA — Qualquer IA genérica responde perguntas.
> VS
> ✅ TER A IA CERTA — Uma IA que conhece sua loja...
> A diferença não está em ter IA. Está em ter **a IA certa.**

---

### Slide 06 — Solução 1
**Arquivo:** `slides/slide-06.html` | `slides/slide-06.png`
**Fundo:** `#1E6FFF` (azul vibrante)
**Elementos de design:** Padrão de pontos, gradiente radial de profundidade, 3 steps com círculos brancos numerados
**Texto:**
> Qualifica o lead antes de você entrar.
> 1. Pergunta o que o cliente precisa
> 2. Oferece o produto certo, na hora certa
> 3. Só te chama quando ele está **pronto pra comprar**

---

### Slide 07 — Solução 2 (Features)
**Arquivo:** `slides/slide-07.html` | `slides/slide-07.png`
**Fundo:** `#1E6FFF` com gradiente para `#0d3d99`
**Elementos de design:** Glow no canto superior direito, grid 2x2 de feature cards translúcidos, banner de fechamento escurecido
**Texto:**
> Funciona com o que você já usa.
> CRM | Agenda | Catálogo | WhatsApp
> Loja física, e-commerce ou agência — a FasterChat se adapta ao seu negócio.

---

### Slide 08 — CTA
**Arquivo:** `slides/slide-08.html` | `slides/slide-08.png`
**Fundo:** `#0D0D0D`
**Logo FasterChat:** Canto superior direito (OBRIGATÓRIO)
**Elementos de design:** Glow radial central, grid sutil, keyword "DIFERENÇA" em box azul #1E6FFF 80px, badge pill de "Demo gratuita"
**Texto:**
> Quer ver a diferença na prática?
> Comente a palavra abaixo 👇
> **[DIFERENÇA]** (80px, uppercase, fundo #1E6FFF)
> A gente manda uma **demo na sua DM** 💬
> Demo gratuita · Sem compromisso

---

## Lista de Arquivos Gerados

### HTMLs (fonte)
```
slides/slide-01.html
slides/slide-02.html
slides/slide-03.html
slides/slide-04.html
slides/slide-05.html
slides/slide-06.html
slides/slide-07.html
slides/slide-08.html
```

### PNGs (render final 1080×1440px)
```
slides/slide-01.png  — Hook (fundo preto, logo FasterChat)
slides/slide-02.png  — Dor 1: IA da Meta
slides/slide-03.png  — Dor 2: cliente às 22h
slides/slide-04.png  — Dor profunda: IA não aprende
slides/slide-05.png  — Bridge: diferença não é ter IA
slides/slide-06.png  — Solução: FasterChat qualifica lead
slides/slide-07.png  — Solução: integrações
slides/slide-08.png  — CTA: comente DIFERENÇA (logo FasterChat)
```

---

## Regras de Design Aplicadas

- Viewport 1080×1440px, CSS inline, sem dependências externas
- Google Fonts @import Montserrat dentro do `<style>` de cada slide
- `body { margin:0; padding:0; overflow:hidden; width:1080px; height:1440px; }`
- Logo "FasterChat" obrigatório nos slides 01 e 08 (cor #1E6FFF, bold)
- Slides 1–4: fundo `#0D0D0D`, texto branco, acento azul
- Slide 5: gradiente diagonal `#0D0D0D` → `#1E6FFF`
- Slides 6–7: fundo `#1E6FFF`, texto branco
- Slide 8: fundo `#0D0D0D`, keyword DIFERENÇA em caixa alta ≥72px
- Linha decorativa azul (4px) antes do headline nos slides de dor (02–04)
