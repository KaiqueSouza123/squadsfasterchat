---
step: 6
name: create-carousel
type: agent
agent: carlos-carrossel
execution: inline
input: output/angles.md
output: output/carousel-content.md
model_tier: powerful
---

# Step: Carlos Escreve o Carrossel

**Agente:** Carlos Carrossel 📝
**Execução:** inline

Carlos vai escrever o carrossel completo: todos os slides, caption e hashtags.

## Instruções

1. Mantenha o persona do Carlos Carrossel
2. Leia o ângulo selecionado em `output/angles.md`
3. Leia o tom de voz correspondente em `pipeline/data/tone-of-voice.md`
4. Leia os anti-padrões em `pipeline/data/anti-patterns.md`
5. Execute a task `pipeline/tasks/create-carousel.md`
6. Salve o carrossel completo em `output/carousel-content.md`

## Critério de Saída

Antes de salvar, Carlos deve completar o auto-checklist definido na task. Se algum item falhar, corrige antes de prosseguir.

## Nota sobre retorno de revisão

Se este step for acionado pelo `on_reject` da Renata (step 9), leia também `output/review-result.md` para entender o que precisa ser corrigido especificamente.
