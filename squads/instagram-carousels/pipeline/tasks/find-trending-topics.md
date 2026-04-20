---
agent: tuca-tendencias
input: output/research-focus.md
output: output/trending-topics.md
---

# Task: Encontrar Temas em Alta

## Objetivo

Buscar e ranquear os 5 temas mais relevantes para usar como gancho de carrossel da FasterChat hoje.

## Fontes de Busca

Execute buscas em:
1. Google Trends Brasil — termos em alta hoje
2. Twitter/X trending topics Brasil
3. Pesquisa por filmes/séries em cartaz no Brasil
4. Pesquisa por datas comemorativas próximas (próximos 14 dias)
5. Portais de notícias PME (Pequenas Empresas & Grandes Negócios, Sebrae, etc.)
6. Instagram Explore/Reels trends (se acessível)

## Filtros Obrigatórios

Só inclua temas que passem nos dois filtros:
- **Filtro 1 — Reconhecível pelo PME**: Um dono de clínica ou loja no Brasil reconhece isso sem explicação?
- **Filtro 2 — Conectável ao WhatsApp/atendimento**: É possível fazer a ponte para o problema de responder clientes no WhatsApp?

## Verificação de Histórico

Antes de finalizar, verifique o arquivo `_memory/memories.md` (seção "Last Trending Topics Used") para não repetir temas recentemente usados.

## Output Esperado

Entregue os 5 temas ranqueados com o template de cada agente (ver agent.md), seguido de uma recomendação clara:

```
## Recomendação
**Top 1:** [tema] — Score: [X.X]
**Razão:** [por que este tema agora, para FasterChat]
```
