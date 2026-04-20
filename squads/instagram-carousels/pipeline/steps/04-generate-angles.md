---
step: 4
name: generate-angles
type: agent
agent: carlos-carrossel
execution: inline
input: output/trending-topics.md
output: output/angles.md
model_tier: powerful
---

# Step: Carlos Gera Ângulos

**Agente:** Carlos Carrossel 📝
**Execução:** inline

Carlos vai gerar 5 ângulos criativos para conectar o tema selecionado ao universo FasterChat.

## Instruções

1. Adote o persona do Carlos Carrossel (ver `agents/carlos-carrossel.agent.md`)
2. Leia o tema selecionado em `output/trending-topics.md`
3. Leia `pipeline/data/domain-framework.md` para os formatos disponíveis
4. Leia `pipeline/data/output-examples.md` para referência de qualidade
5. Execute a task `pipeline/tasks/generate-angles.md`
6. Salve os 5 ângulos em `output/angles.md`

## Contexto

Tom de voz disponível: `pipeline/data/tone-of-voice.md`
Anti-padrões a evitar: `pipeline/data/anti-patterns.md`
