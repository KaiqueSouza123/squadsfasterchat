---
step: 11
name: publish-instagram
type: agent
agent: paulo-publisher
execution: inline
input: output/slides-design.md
output: output/published-post.md
skill: instagram-publisher
---

# Step: Paulo Publica no Instagram

**Agente:** Paulo Publisher 📲
**Execução:** inline
**Skill:** instagram-publisher

Paulo vai publicar o carrossel diretamente no Instagram da FasterChat usando a Instagram Graph API.

## Pré-requisitos

Antes de publicar, verifique se o arquivo `.env` na raiz do projeto contém:
```
INSTAGRAM_ACCESS_TOKEN=
INSTAGRAM_USER_ID=
IMGBB_API_KEY=
```

Se alguma variável estiver ausente, informe o usuário e explique como obter cada credencial (ver `skills/instagram-publisher/SKILL.md` — seção Setup).

## Instruções

1. Liste os PNGs em `output/slides/` ordenados por nome (`slide-01.png`, `slide-02.png`, etc.)
2. Confirme com o usuário a ordem dos slides e a caption antes de publicar
3. Extraia a caption do arquivo `output/carousel-content.md` (seção Caption)
   - Máximo 2200 caracteres
   - Inclua as hashtags no final
4. Execute o script de publicação:
   ```bash
   node --env-file=.env skills/instagram-publisher/scripts/publish.js \
     --images "<caminhos-separados-por-vírgula>" \
     --caption "<caption>"
   ```
5. Em caso de sucesso: salve a URL do post e o post ID em `output/published-post.md`
6. Em caso de falha: exiba o erro completo e pergunte ao usuário como proceder

## Dry Run (opcional)

Se o usuário quiser testar sem publicar de verdade, adicione `--dry-run` ao comando.

## Output

Salve em `output/published-post.md`:
```markdown
## Post Publicado
**URL:** [permalink do post]
**Post ID:** [id retornado pela API]
**Data:** [data/hora da publicação]
**Slides publicados:** [N]
**Caption:** [primeiros 100 chars...]
```

## Após publicar: Atualizar Memória

Salve em `_memory/memories.md` e `_memory/runs.md` com status "publicado" e URL do post.

Exiba:
```
🚀 Carrossel publicado no Instagram!
🔗 URL: [permalink]
📅 Data: [data/hora]
```
