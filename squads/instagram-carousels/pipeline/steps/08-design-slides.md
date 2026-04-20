---
step: 8
name: design-slides
type: agent
agent: diana-design
execution: subagent
input: output/carousel-content.md
output: output/slides-design.md
model_tier: powerful
---

# Step: Diana Cria o Brief Visual

**Agente:** Diana Design 🎨
**Execução:** subagente (background)

Diana vai criar o brief visual completo para cada slide do carrossel aprovado.

## Instruções para o subagente

1. Leia `squads/instagram-carousels/agents/diana-design.agent.md` para adotar o persona
2. Leia o carrossel aprovado em `output/carousel-content.md`
3. Identifique o tom do carrossel (seção "Tom:" no arquivo)
4. Execute a task `pipeline/tasks/design-slides.md`
5. Salve o brief visual completo em `output/slides-design.md`

## Referências Estéticas

- RD Station: clean, pop culture, layouts temáticos, elementos gráficos ousados
- ManyChat BR: formatos disruptivos, pop art, humor visual, empático
- Identidade FasterChat: azul primário, branco, preto, tipografia moderna

## Skill: Image Creator

Diana também usa a skill `image-creator` neste step para renderizar os slides como PNGs reais.
Após criar o brief, ela gera os HTMLs, roda o servidor local, e captura cada slide como PNG 1080×1440px.
Os arquivos ficam em `output/slides/` — prontos para subir no Instagram.
