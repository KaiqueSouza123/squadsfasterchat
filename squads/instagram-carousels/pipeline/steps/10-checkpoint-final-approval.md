---
step: 10
name: checkpoint-final-approval
type: checkpoint
input: output/review-result.md
---

# Checkpoint: Aprovação Final

O carrossel passou pela revisão da Renata. Apresente ao usuário o resultado final consolidado:

1. **Resumo da revisão** — pontuação e veredicto da Renata
2. **Conteúdo final dos slides** (do `output/carousel-content.md`)
3. **Brief visual** (resumo do `output/slides-design.md`)
4. **Caption e hashtags** prontas para publicar

## Pergunta ao usuário

**O carrossel está pronto para publicar?**
- Publicar no Instagram agora (seguir para step 11)
- Salvar sem publicar — vou publicar manualmente
- Ajuste final no texto (o que?)
- Ajuste final no design (o que?)

## Se "Salvar sem publicar": Atualizar Memória e Encerrar

Salve em `_memory/memories.md`:
- Seção "Last Trending Topics Used": adicionar o tema usado
- Seção "Content Patterns": se houve algo que funcionou bem

Adicione uma linha em `_memory/runs.md` com os dados desta execução.

Exiba a mensagem de conclusão:
```
✅ Carrossel produzido com sucesso!
📁 Conteúdo: output/carousel-content.md
🖼️  Slides PNG: output/slides/
📊 Revisão: output/review-result.md
```

## Se "Publicar no Instagram": Avançar para Step 11
