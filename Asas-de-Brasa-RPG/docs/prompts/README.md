# Registro de engenharia de prompt

Mantenha este arquivo junto do repositório. Registre pedidos relevantes à IA, trechos aproveitados, validação humana e alterações feitas. Não inclua dados pessoais ou segredos.

## Entrada inicial — concepção do protótipo

- **Contexto:** transformar o requisito de um site RPG independente em HTML/CSS/JS em uma experiência narrativa de fantasia no navegador.
- **Prompt resumido:** criar um RPG web responsivo, organizado em módulos de responsabilidade única, com aventura por escolhas, personagem, diário, combate e salvamento local; documentar a arquitetura e preparar testes e CI/CD conforme o manual acadêmico.
- **Resultado assistido:** esqueleto do projeto, sistema visual, cenas iniciais, regras de estado e combate, testes, documentação e workflow do GitHub Actions.
- **Revisão humana aplicada:** história e nomes novos; verificação das regras, estrutura dos módulos, textos, acessibilidade dos controles e coerência entre interface e estado. Requisitos de conta, repositório público, autoria coletiva e deploy real precisam ser concluídos pela equipe.
- **Validações previstas:** `npm run check`, `npm test`, `npx --yes eslint@9 js tests`, revisão manual em larguras móveis e desktop e conferência do workflow após publicar no GitHub.

## Modelo para novas entradas

```text
### AAAA-MM-DD — título
- Contexto:
- Prompt resumido:
- Resultado aproveitado:
- Revisão/alterações humanas:
- Como foi validado:
```
