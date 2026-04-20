---
agent: carlos-carrossel
input: output/angles.md
output: output/carousel-content.md
---

# Task: Criar Carrossel Completo

## Objetivo

A partir do ângulo selecionado pelo usuário no checkpoint anterior, escrever o carrossel completo: todos os slides, caption e hashtags.

## Inputs

- **Ângulo selecionado**: ver `output/angles.md` (ângulo escolhido no checkpoint)
- **Tom de voz**: `pipeline/data/tone-of-voice.md`
- **Framework de domínio**: `pipeline/data/domain-framework.md`
- **Anti-padrões**: `pipeline/data/anti-patterns.md`
- **Exemplos de referência**: `pipeline/data/output-examples.md`
- **Dados da empresa**: `_opensquad/_memory/company.md`

## Regras de Escrita

1. **Máximo 3 frases por slide** — se precisar de mais, crie um novo slide
2. **Mínimo 2 slides de dor** antes do bridge (Formato A e D)
3. **CTA obrigatório** com "Comente [PALAVRA]" no slide final
4. **Sem produto no slide 1** — comece sempre pela dor ou tema cultural
5. **Caption**: primeiros 125 chars funcionam sem ver o carrossel
6. **Hashtags**: 5-10 (2-3 branded + 3-4 nicho + 1-2 trend)

## Output Esperado

Use o template completo definido no agent.md (seção "Output Format — Carrossel Completo"), incluindo:
- Todos os slides numerados com labels
- Caption completa
- Bloco de hashtags separado

Ao final, adicione:
```markdown
## Auto-checklist
- [ ] Slide 1 funciona como standalone?
- [ ] Produto aparece antes do slide 5? (deve ser NÃO)
- [ ] Todos os slides têm ≤ 3 frases?
- [ ] CTA tem palavra-chave específica?
- [ ] Tom: amigo empreendedor ou corporativo? (deve ser amigo)
```
