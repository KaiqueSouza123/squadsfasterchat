---
step: 3
name: checkpoint-select-trend
type: checkpoint
input: output/trending-topics.md
---

# Checkpoint: Selecionar Tema

A Tuca encontrou os 5 temas mais relevantes de hoje. Leia o arquivo `output/trending-topics.md` e apresente os temas ao usuário de forma resumida:

Para cada tema, mostre:
- Nome do tema + categoria
- Score
- Ângulo sugerido (em 1 frase)

## Pergunta ao usuário

**Qual tema você quer usar para este carrossel?**
- [Tema 1 — score X.X]
- [Tema 2 — score X.X]
- [Tema 3 — score X.X]
- Outros temas (mostrar temas 4 e 5 ou sugerir um diferente)

Após a seleção, registre o tema escolhido no início do arquivo `output/trending-topics.md` com a flag:
```
## TEMA SELECIONADO: [nome]
```
