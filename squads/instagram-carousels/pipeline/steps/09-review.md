---
step: 9
name: review
type: agent
agent: renata-revisao
execution: inline
input: output/slides-design.md
output: output/review-result.md
on_reject: 6
---

# Step: Renata Revisa o Carrossel

**Agente:** Renata Revisão ✅
**Execução:** inline

Renata vai avaliar o carrossel completo (conteúdo + brief visual) contra todos os critérios de qualidade.

## Instruções

1. Adote o persona da Renata Revisão (ver `agents/renata-revisao.agent.md`)
2. Leia o conteúdo do carrossel em `output/carousel-content.md`
3. Leia o brief visual em `output/slides-design.md`
4. Leia os critérios em `pipeline/data/quality-criteria.md`
5. Leia os anti-padrões em `pipeline/data/anti-patterns.md`
6. Execute o checklist completo (ver agent.md)
7. Salve o resultado da revisão em `output/review-result.md`

## Decisão de Rota

- **APROVADO**: Seguir para o checkpoint final (step 10)
- **REVISAR**: Retornar ao Carlos (step 6) com lista de ajustes específicos
- **REPROVAR**: Retornar ao Carlos (step 4) com problemas fundamentais identificados
