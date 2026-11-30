# Asas de Brasa

Um RPG narrativo original de fantasia, feito com HTML, CSS e JavaScript puro. Roda no navegador e salva o progresso localmente; não exige conta, API ou servidor para jogar.

## Visão do produto

Lyra, uma aprendiz de cartógrafa, segue um mapa mágico pelas montanhas de Vhalora. Na trilha, ela encontra Brasa, um filhote de dragão rubro. As decisões afetam a experiência, o vínculo, os recursos disponíveis e a forma de atravessar um encontro por turnos.

## Como jogar

1. Baixe ou clone o repositório.
2. Com Node.js instalado, execute `node tools/preview-server.mjs` nesta pasta e abra `http://localhost:4173` no navegador. Também é possível abrir `index.html` diretamente em navegadores que permitem JavaScript Modules em arquivos locais.
3. Escolha as ações da história. Na caverna, selecione um golpe, chame Brasa ou use uma poção.
4. Use **Personagem** para trocar o nome e escolher a apresentação feminina ou masculina; a ficha, a abertura da história e o diário acompanham a mudança.
5. **Diário** registra os momentos da jornada.

O navegador guarda o progresso em `localStorage`. O botão “Recomeçar jornada” inicia um novo save.

## Stack

- HTML semântico para a estrutura e acessibilidade básica.
- CSS responsivo para telas grandes e celulares; nenhuma imagem externa é obrigatória.
- JavaScript ES Modules para separar conteúdo narrativo, regras do jogo, interface e inicialização.
- Servidor local opcional do Node.js, sem dependências, para abrir os módulos com uma origem HTTP local.
- Node.js 22 para validar a sintaxe e rodar testes unitários sem dependências.
- GitHub Actions para qualidade contínua e publicação automática no GitHub Pages.

## Estrutura e responsabilidades

```text
index.html                 Estrutura do site e regiões da interface
css/styles.css             Design system, ilustrações CSS e responsividade
js/story.js                Dados imutáveis das cenas e escolhas
js/game.js                 Estado, regras, combate, nível e persistência
js/ui.js                   Renderização do DOM, navegação e avisos
js/main.js                 Eventos e ligação entre regras e interface
tests/game.test.js         Testes de regras de negócio
.github/workflows/ci.yml   CI, validação e deploy em GitHub Pages
docs/prompts/README.md     Registro auditável de uso de IA
tools/preview-server.mjs   Servidor local opcional para prévia
```

### Diagrama de responsabilidades (SRP)

```text
story.js -- dados da aventura --+
                                +-- main.js -- eventos do navegador
game.js --- regras e save ------+       +-- ui.js -- DOM e navegação
```

Cada módulo tem uma responsabilidade principal. A interface não decide regras de combate; `game.js` não altera o DOM; e as cenas vivem como dados separados para facilitar novas missões.

## Qualidade e testes

Com Node.js 22 instalado:

```bash
npm run check
npm test
npx --yes eslint@9 js tests
```

Os testes cobrem estado inicial, escolhas, progressão de nível, combate, poções, vitória e recuperação de um save inválido. O pipeline executa essas verificações em cada push e pull request direcionado à branch `main`. Um push aprovado na `main` publica o site no GitHub Pages (ative Pages em **Settings → Pages → Source: GitHub Actions**).

## Fluxo Git sugerido

O projeto ainda não está conectado a um repositório remoto. Para uma entrega em equipe, crie um repositório público e use branches curtas por funcionalidade:

```bash
git init -b main
git add .
git commit -m "feat: cria aventura web Asas de Brasa"
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
git switch -c feature/diario-da-aventura
# implemente e valide uma mudança pequena
git add .
git commit -m "feat: registra escolhas no diario"
git push -u origin feature/diario-da-aventura
```

Abra um Pull Request para `main`, descreva a mudança e as validações feitas, revise o diff e faça merge após o CI passar. Use commits incrementais (`feat`, `fix`, `refactor`, `docs`, `test`); cada integrante deve criar commits reais com sua autoria. Histórico, branches, PRs e colaboradores dependem da conta e do repositório GitHub da equipe.

## Deploy gratuito

1. Publique os arquivos em um repositório GitHub público.
2. Em **Settings → Pages**, selecione **GitHub Actions** como origem.
3. Faça push para `main`. A pipeline valida o projeto e, se as verificações passarem, publica a página.
4. O link aparece na execução do workflow e em **Settings → Pages**.

## Registro de IA e autoria

O processo de assistência, revisão e decisões está documentado em [`docs/prompts/README.md`](docs/prompts/README.md). A equipe deve complementar esse registro com os prompts e correções que fizer ao usar IA nas próximas etapas. Leia, teste e saiba explicar cada módulo antes de apresentar o projeto.

## Limites conhecidos

- A aventura atual cobre um capítulo e uma batalha curta; cenas adicionais podem ser cadastradas em `js/story.js`.
- O save pertence ao navegador e dispositivo onde a pessoa joga.
- A publicação depende da configuração de GitHub Pages e de um repositório remoto criado pelo grupo.
- A tipografia usa Google Fonts quando há internet; fontes de sistema aparecem no modo offline.

## Créditos

Projeto acadêmico demonstrativo do curso de Análise e Desenvolvimento de Sistemas. História, personagens e identidade visual deste protótipo são originais.
