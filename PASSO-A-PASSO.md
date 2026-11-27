# Passo a passo completo — desafio Cypress QA Sênior


## 0. O que entregar

- Um repositório Git público contendo o projeto Cypress + TypeScript.
- API Restful Booker e UI Sauce Demo automatizados no mesmo repositório.
- README com instruções de instalação, execução, cobertura, decisões, limitações e próximos passos.
- Ao concluir, enviar o link do repositório à recrutadora dentro do prazo.

## 1. Pré-requisitos

1. Instale Node.js LTS 20 ou superior (recomendado Node 22 LTS).
2. Confirme no PowerShell:

```powershell
node --version
npm --version
```

3. Crie uma pasta de trabalho, por exemplo `C:\Users\SeuUsuario\Desktop\cypress-qa-senior-challenge`.
4. Extraia o ZIP do projeto nessa pasta.
5. Abra a pasta no VS Code: **File > Open Folder**.

## 2. Instalação

No terminal integrado do VS Code (PowerShell), certifique-se de estar na raiz (a pasta que contém `package.json`) e execute:


```powershell
npm install
```

Aguarde a instalação. Se houver erro, copie toda a saída do terminal para análise antes de alterar versões ou dependências.

## 3. Rodar a suíte completa

```powershell
npm test
```

O comando inicia o Cypress em modo headless e executa todos os specs. O esperado é que o terminal mostre os arquivos de teste, os casos executados e um resumo de passed/failed. Como os dois alvos são ambientes públicos, falhas de infraestrutura, rate limit ou alterações externas podem ocorrer; registre a evidência e investigue antes de mudar uma expectativa.

## 4. Rodar API separadamente

```powershell
npm run test:api
```

Specs da API:
- `auth-booking.cy.ts`: token, CRUD completo, validação de credenciais, payload incompleto e ausência de autenticação.
- `health-filter.cy.ts`: health check e filtro por nome.

## 5. Rodar front-end separadamente

```powershell
npm run test:ui
```

Specs da UI:
- `login.cy.ts`: login vazio, senha inválida, usuário bloqueado, login válido e logout.
- `checkout.cy.ts`: compra completa até confirmação e validação de campos obrigatórios.
- `non-standard-user.cy.ts`: `problem_user` e `performance_glitch_user`.

## 6. Abrir Cypress interativo

```powershell
npm run test:open
```

Na janela do Cypress:
1. Escolha **E2E Testing**.
2. Escolha o navegador instalado que desejar.
3. Clique no spec para executá-lo.
4. Observe os comandos, DOM snapshots e as asserções para explicar seu raciocínio na entrevista.

## 7. Entender a estrutura

- `cypress/e2e/api/`: testes da API.
- `cypress/e2e/ui/`: testes de interface.
- `cypress/support/api.ts`: factory de dados e helper de autenticação da API.
- `cypress/support/commands.ts`: comandos customizados de login/logout da Sauce Demo.
- `cypress.config.ts`: configuração global, baseUrl, retries e ambiente.
- `README.md`: visão de arquitetura, matriz de cobertura e decisões técnicas.

## 8. Validar resultados e investigar falhas

1. Não trate retries como prova de estabilidade. Se um teste falhar e passar no retry, investigue o motivo.
2. Confira o nome do spec e o teste que falhou, status/response ou mensagem de UI, e screenshot.
3. Se o problema for no ambiente público, repita uma execução controlada e anote evidências (horário, endpoint, status e payload sem segredos).
4. Não altere asserts apenas para “deixar verde”; confirme o comportamento observado na documentação/serviço.
5. Não execute testes destrutivos contra dados de terceiros. O teste de API cria registros próprios e tenta removê-los.

## 9. Git e publicação

Na raiz do projeto:

```powershell
git init
git add .
git commit -m "feat: Cypress TypeScript QA challenge"
```

Crie um repositório vazio no GitHub (sem README, licença ou gitignore pré-gerados, para evitar conflito) e copie a URL. Depois:

```powershell
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/SEU-REPOSITORIO.git
git push -u origin main
```

Abra o link do repositório em uma janela anônima para conferir que está público e que README e arquivos estão visíveis. Não publique tokens, senhas pessoais, arquivos `.env` ou dados privados.

## 10. Checklist final antes de enviar

- [ ] `npm install` termina sem erro.
- [ ] `npm test` executa a suíte.
- [ ] `npm run test:api` executa os testes de API.
- [ ] `npm run test:ui` executa os testes da UI.
- [ ] README tem comandos que funcionam e matriz de cobertura.
- [ ] Não há segredo pessoal, token ou arquivo de ambiente commitado.
- [ ] Repositório GitHub está público (ou acessível por link compartilhado).
- [ ] Link foi aberto e verificado.
- [ ] Entrega enviada antes de sexta-feira, 27/11, às 17h (conforme e-mail recebido).

## 11. Como explicar o projeto na entrevista

**Estratégia:** “Separei API e UI por contexto, mas mantive tudo no mesmo repositório e no mesmo comando de execução para facilitar a avaliação e a adoção como POC.”

**Dados compartilhados:** “O Restful Booker é compartilhado e pode ser resetado ou sofrer concorrência. Por isso não uso IDs fixos; gero dados únicos, valido o ID retornado e faço limpeza best-effort.”

**Assertions:** “Procuro validar resultado de negócio e contrato básico: status, propriedades e persistência. Na UI, verifico estado e feedback visível, não apenas se o clique ocorreu.”

**Flakiness:** “Evito waits fixos e sincronizo por estado observável. Retry é uma mitigação limitada, não uma substituição da investigação de instabilidade.”

**Priorização:** “P1 representa fluxos críticos e gates de acesso; P2 cobre filtros e comportamentos de usuários especiais. Com mais tempo eu expandiria a matriz de negativos, contratos, CI, cross-browser e relatório.”

**Limitações:** “São demos públicas, não ambientes controlados. Eu separo falha do produto de instabilidade do ambiente e preservo evidências antes de concluir.”

> Atenção: faça uma execução real e revise os resultados antes de afirmar no README, e-mail ou entrevista que todos os testes passaram. Esta POC é um ponto de partida e deve ser validada no seu ambiente antes da entrega.
