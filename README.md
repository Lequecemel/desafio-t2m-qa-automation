
# Desafio Técnico QA Sênior — Cypress + TypeScript

POC de automação de testes em um único repositório, cobrindo uma API com **Restful Booker** e testes end-to-end de interface no **Sauce Demo**, utilizando Cypress 13+ e TypeScript.

## 1. Objetivo

Demonstrar uma abordagem de QA com foco em cobertura relevante, análise de riscos, organização, assertivas claras, dados de teste e facilidade de execução. A solução reúne testes de API e UI no mesmo projeto para facilitar a instalação e a execução pelo avaliador.

## 2. Pré-requisitos

- Node.js 20 ou superior (recomendado utilizar uma versão LTS)
- npm
- Acesso à internet para alcançar os sistemas públicos testados

## 3. Instalação e execução

Clone o repositório e entre na pasta do projeto. Instale as dependências:

```bash
npm install
```

Execute toda a suíte em modo headless:

```bash
npm test
```

Para abrir o Cypress em modo interativo:

```bash
npm run test:open
```

Executar somente os testes de API ou somente os testes de interface:

```bash
npm run test:api
npm run test:ui
```

## 4. Sistemas sob teste

### API — Restful Booker

API pública de reservas. O projeto cobre autenticação, token e operações de ciclo de vida de reservas. A API é compartilhada e pode ser reiniciada periodicamente ou sofrer alterações de dados causadas por outros usuários.

### Interface — Sauce Demo

Loja fictícia utilizada para validar autenticação, fluxo de compra, validações de formulário e comportamentos de usuários de teste com características distintas.

## 5. Estrutura do projeto

```text
cypress/
  e2e/
    api/
      auth-booking.cy.ts
      health-filter.cy.ts
    ui/
      login.cy.ts
      checkout.cy.ts
      non-standard-user.cy.ts
  support/
    api.ts
    commands.ts
    e2e.ts
cypress.config.ts
tsconfig.json
package.json
```

## 6. Matriz de cobertura

| Área | Cenário | Prioridade | Automatizado | Observações |
|---|---|---:|---|---|
| API | Health check (`/ping`) | P1 | Sim | Verifica disponibilidade básica do serviço |
| API | Autenticação válida e obtenção de token | P1 | Sim | Obtém token para operações autenticadas |
| API | Credenciais inválidas | P1 | Sim | Verifica resposta de erro e ausência de token |
| API | Criar reserva | P1 | Sim | Utiliza dados dinâmicos para reduzir colisões |
| API | Consultar reserva por ID | P1 | Sim | Verifica os dados persistidos |
| API | Atualização completa (PUT) | P1 | Sim | Operação autenticada |
| API | Atualização parcial (PATCH) | P1 | Sim | Verifica campos alterados e preservados |
| API | Excluir reserva | P1 | Sim | Operação autenticada |
| API | Confirmar reserva excluída | P1 | Sim | Verifica que o registro não está mais disponível |
| API | Criar reserva com payload incompleto | P2 | Sim | Valida comportamento de erro |
| API | Atualizar sem autenticação | P1 | Sim | Verifica proteção de endpoint |
| API | Filtrar reservas por nome | P2 | Sim | Usa dados gerados e confirma a limpeza do registro |
| UI | Login sem preencher campos | P1 | Sim | Validação de obrigatoriedade |
| UI | Login com credenciais inválidas | P1 | Sim | Validação da mensagem de erro |
| UI | Login com usuário bloqueado | P1 | Sim | Valida mensagem de bloqueio |
| UI | Login com usuário padrão e logout | P1 | Sim | Valida início e encerramento da sessão |
| UI | Fluxo completo de compra | P1 | Sim | Produto, carrinho, checkout e confirmação |
| UI | Checkout com campos obrigatórios vazios | P1 | Sim | Valida mensagem de campo requerido |
| UI | `problem_user` | P2 | Sim | Valida carregamento da lista; anomalia visual documentada |
| UI | `performance_glitch_user` | P2 | Sim | Usa timeout ampliado para o comportamento de lentidão conhecido |

**Critérios de priorização:** P1 representa fluxos essenciais ou riscos de maior impacto para o funcionamento/uso; P2 representa cobertura complementar ou comportamento de menor criticidade imediata. A prioridade indica importância do cenário, não ordem de execução.

## 7. Decisões técnicas e justificativas

- **Cypress + TypeScript:** atende ao stack solicitado; TypeScript oferece tipagem e ajuda a detectar inconsistências durante o desenvolvimento.
- **API e UI no mesmo repositório:** facilita a instalação e permite que o avaliador execute tudo com um único comando.
- **Separação de specs por domínio:** testes de API e interface podem ser executados isoladamente, simplificando análise e diagnóstico.
- **Helpers e comandos reutilizáveis:** centralizam criação de dados e ações repetidas de autenticação, reduzindo duplicação.
- **Assertivas explícitas:** valida status HTTP, conteúdo de resposta, estados da interface e resultados de negócio, em vez de apenas verificar se uma ação foi executada.
- **Dados independentes e dinâmicos:** os testes de API geram dados próprios para reduzir colisões em ambiente compartilhado e tentam remover registros criados.
- **Credenciais:** o comando de login oculta a senha no log do Cypress. Em um pipeline real, credenciais devem ser armazenadas em secrets/variáveis protegidas, nunca versionadas.
- **Retries:** foi configurada uma tentativa adicional em modo de execução. Retry é uma tolerância limitada a instabilidade e não substitui investigação de flakiness.
- **Sem esperas fixas:** sincronização utiliza assertions e estados dos elementos. Timeout maior é aplicado pontualmente ao usuário com lentidão simulada.
- **Evidências de falha:** captura de screenshots habilitada em falhas; gravação de vídeo desabilitada para reduzir artefatos e armazenamento.
- **Escopo de API:** Restful Booker é o alvo principal. JSONPlaceholder é opcional no enunciado e foi deixado de fora para manter o foco na API requerida.

## 8. Riscos do ambiente compartilhado e mitigação

A API Restful Booker é pública, pode ser reiniciada e recebe operações de outros usuários. Para reduzir riscos:

- Gerar dados de teste exclusivos;
- Não depender de IDs fixos;
- Usar o ID retornado na criação;
- Tentar limpar os dados criados pelos testes;
- Concentrar validações nos dados pertencentes à execução atual.

O ambiente pode apresentar limitação de requisições, resets, instabilidade ou respostas transitórias. Antes de registrar um defeito, analisar status, resposta e evidências geradas pela execução.

## 9. Limitações e observações

- Os endpoints públicos não garantem estabilidade; erros transitórios, resets e alterações feitas por terceiros podem afetar os testes.
- Códigos de erro e comportamentos esperados dependem da implementação da API de demonstração. Se houver mudança, a expectativa deve ser revisada com base em evidências, não alterada apenas para deixar o teste verde.
- Os usuários do Sauce Demo simulam comportamentos diferentes. A suíte cobre usuários bloqueado, com inconsistências de conteúdo e lentidão, mas não todos os perfis disponíveis.
- Esta entrega é uma POC: não contempla integração com ferramenta de gestão de testes, estratégia completa de paralelização, matriz cross-browser ou agregação avançada de relatórios.

## 10. Próximos passos com mais tempo

1. Fortalecer o pipeline de CI (cache de dependências/binário Cypress e retenção de evidências).
2. Adicionar validação de contrato/schema para respostas da API (por exemplo, JSON Schema).
3. Ampliar cenários negativos da API: datas inválidas, JSON malformado, token ausente, IDs inválidos e limites.
4. Expandir UI: validação da lista de produtos, ordenação, quantidade e remoção do carrinho, cancelamento do checkout e outras validações.
5. Definir estratégia de dados para ambientes não demonstrativos e parametrização de ambientes.
6. Gerar relatório HTML mais amigável, com resumo, evidências e retenção de artefatos de CI.
7. Adicionar tags e execução seletiva (`smoke`, `regression`, `api`, `ui`) e avaliar desenho seguro para execução paralela.
8. Revisar acessibilidade básica (navegação por teclado, rótulos, foco e anúncio de erros) e execução em diferentes navegadores.
9. Acompanhar testes instáveis, categorizando causa-raiz e evitando normalizar retries como solução definitiva.

## 11. Configuração

O projeto utiliza valores padrão para endpoints públicos e credenciais de demonstração. É possível sobrescrever configurações via variáveis de ambiente do Cypress, por exemplo:

```bash
npx cypress run --env BOOKER_BASE_URL=https://restful-booker.herokuapp.com,BOOKER_USERNAME=admin,BOOKER_PASSWORD=password123
```

Para uma aplicação real, credenciais e URLs devem ser gerenciadas por configuração segura de ambiente.

## 12. CI e artefatos de teste

O workflow do GitHub Actions (`.github/workflows/ci.yml`) executa instalação e `npm test` em push e pull requests. Em caso de falha, screenshots são publicados como artefato com retenção curta. Localmente, screenshots de falhas são salvos em `cypress/screenshots/`; o resumo da execução fica disponível no terminal.
