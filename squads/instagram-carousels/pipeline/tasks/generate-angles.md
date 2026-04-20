---
agent: carlos-carrossel
input: output/trending-topics.md
output: output/angles.md
---

# Task: Gerar Ângulos de Carrossel

## Objetivo

A partir do tema selecionado pelo usuário no checkpoint anterior, gerar 5 ângulos criativos para um carrossel da FasterChat.

## Inputs

- **Tema selecionado**: ver `output/trending-topics.md` (seção do tema escolhido no checkpoint)
- **Dados da empresa**: `_opensquad/_memory/company.md`
- **Framework de domínio**: `pipeline/data/domain-framework.md`
- **Exemplos de output**: `pipeline/data/output-examples.md`

## Para Cada Ângulo, Entregue

```markdown
## Ângulo [N]: [Nome do Ângulo]
**Tipo:** [Analogia direta / Contraste irônico / Paralelo emocional / Diagnóstico / Aspiracional]
**Hook (Slide 1):** [frase de abertura do carrossel]
**Premissa:** [em 1-2 frases: qual é a conexão tema→dor PME?]
**Formato sugerido:** [A / B / C / D]
**Tom sugerido:** [número + nome do tom]
**CTA keyword sugerida:** [PALAVRA]
**Por que funciona:** [1 frase de justificativa]
```

## Critérios de Qualidade dos Ângulos

- Nenhum ângulo começa com a FasterChat ou produto
- Cada ângulo tem uma conexão diferente ao mesmo tema
- Pelo menos 1 ângulo usa humor relatable (Tom 3)
- Pelo menos 1 ângulo usa newsjacking direto (Tom 5)
- Todos os hooks funcionam como standalone
