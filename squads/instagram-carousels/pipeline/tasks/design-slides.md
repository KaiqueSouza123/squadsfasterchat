---
agent: diana-design
input: output/carousel-content.md
output: output/slides-design.md
---

# Task: Criar Brief Visual dos Slides

## Objetivo

A partir do carrossel escrito pelo Carlos, criar o brief visual completo para cada slide — backgrounds, tipografia, elementos, hierarquia e paleta.

## Inputs

- **Conteúdo do carrossel**: `output/carousel-content.md`
- **Tom do carrossel**: identificar no arquivo (seção "Tom:")
- **Identidade FasterChat**: azul primário, branco, preto; logo presente no slide 1 e CTA

## Diretrizes de Estilo

**Inspirações obrigatórias:**
- RD Station: educativo + pop culture, layouts clean com elementos gráficos temáticos
- ManyChat BR: formatos disruptivos por post (pop art, to-do list, player de música), empático

**Regras visuais:**
1. Background alternado a cada slide (nunca igual em dois consecutivos)
2. Hierarquia visual: headline > texto de suporte > detalhe
3. Logo FasterChat: sempre no slide 1 (canto superior) e no slide CTA final
4. Slides de dor: paleta mais pesada/fria
5. Slides de solução: paleta mais clara/quente
6. Slide CTA: azul primário FasterChat, logo proeminente

## Output Esperado

Use o template definido no agent.md (seção "Output Format — Brief Visual Completo"):
- Brief individual de cada slide
- Paleta do carrossel
- Tipografia
- Elementos recorrentes

## Fase 2 — Renderização dos Slides (Image Creator)

Após o brief visual estar completo, renderize cada slide como PNG:

1. Para cada slide, gere um arquivo HTML auto-contido em `output/slides/slide-NN.html`
   - Viewport: 1080 × 1440px
   - Fonts via Google Fonts @import
   - Todo estilo inline, sem dependências externas
2. Inicie o servidor HTTP local (ver agent.md — seção Renderização)
3. Renderize cada slide: `browser_navigate` → `browser_resize` → `browser_take_screenshot`
4. Verifique visualmente o slide 1 antes de continuar o batch
5. Pare o servidor após todos os slides

## Output Final do Step

```markdown
## Slides Renderizados
- Total: [N] slides
- Dimensões: 1080 × 1440px
- Arquivos PNG: output/slides/slide-01.png ... slide-NN.png
- Arquivos HTML: output/slides/slide-01.html ... slide-NN.html
```
