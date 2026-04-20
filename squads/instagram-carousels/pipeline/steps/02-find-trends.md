---
step: 2
name: find-trends
type: agent
agent: tuca-tendencias
execution: subagent
input: output/research-focus.md
output: output/trending-topics.md
model_tier: powerful
---

# Step: Tuca Busca Tendências

**Agente:** Tuca Tendências 🔍
**Execução:** subagente (background)

Tuca vai buscar os 5 temas mais relevantes para o carrossel de hoje, considerando o foco definido no checkpoint anterior.

## Instruções para o subagente

1. Leia `output/research-focus.md` para entender o foco da busca
2. Leia `squads/instagram-carousels/agents/tuca-tendencias.agent.md` para adotar o persona
3. Leia `squads/instagram-carousels/_memory/memories.md` para verificar temas já usados
4. Execute a task `pipeline/tasks/find-trending-topics.md`
5. Salve o resultado em `output/trending-topics.md`

## Contexto da empresa

A FasterChat é uma plataforma SaaS de automação de WhatsApp para PMEs. Público: donos de clínicas, lojas, agências, restaurantes. Tom: acolhedor, empático, direto.
