# MindList Next

Aplicação web para gerenciamento de projetos, listas e tarefas.

O MindList Next é uma evolução do [MindList](https://github.com/rafaelottdev/mindlist) original, reconstruído com Next.js, React, TypeScript e Sass. Nesta versão, o projeto foi desenvolvido com foco em uma arquitetura mais moderna, organização de código, autenticação, persistência de dados e qualidade de desenvolvimento.

## 🛠️ Stack e ferramentas

> Principais tecnologias, ferramentas e padrões utilizados no projeto.

### Front-end

- Next.js
- React
- TypeScript
- Sass

### Banco de dados e autenticação

- Neon — banco de dados PostgreSQL
- Neon Auth — autenticação de usuários

### Armazenamento

- AWS S3 — armazenamento de imagens de projetos e perfis

### Formulários e validação

- React Hook Form — gerenciamento de formulários
- Zod — validação de dados

### Testes

- Vitest — testes unitários
- Playwright — testes End-to-End (E2E)

### Qualidade e padronização

- Biome — formatação e análise estática
- Husky — Git Hooks
- Commitlint — validação das mensagens de commit
- Commitizen — criação de commits padronizados
- Conventional Commits — padronização dos commits

### CI/CD e Git

- GitHub Actions — CI
- Pull Requests
- Validações automatizadas antes da integração na main

## Preview

Projeto em Produção: [https://mindlist-next.vercel.app/](https://mindlist-next.vercel.app/)

<img width="400" height="178" alt="Captura de tela 2026-12-03 114220" src="https://github.com/user-attachments/assets/3342f6c8-9de5-4791-a739-d5fb2440c1aa" />
<img width="110" height="209" alt="iPhone-14-Pro-360x685" src="https://github.com/user-attachments/assets/475ef8a8-b490-4386-90e2-802f8fac6475" />

## Principais recursos

### Gerenciamento de projetos

- Criação, edição e exclusão de projetos
- Imagens de capa personalizadas
- Definição de prazo e prioridade
- Tags personalizadas
- Sistema de favoritos
- Controle de projetos pendentes e concluídos
- Identificação de projetos atrasados
- Acompanhamento do progresso por meio das listas

### Gerenciamento de listas

- Criação, edição e exclusão de listas
- Definição de prioridade
- Controle de status
- Organização das atividades dentro dos projetos

### Gerenciamento de tarefas

- Criação, edição e exclusão de tarefas
- Marcação de tarefas como concluídas ou pendentes
- Organização das tarefas dentro das listas

### Conta e autenticação

- Cadastro de usuários
- Login e logout
- Gerenciamento de sessão
- Atualização de informações do perfil
- Alteração e exclusão da foto de perfil

### Interface e experiência de usuário

- Interface responsiva
- Componentes reutilizáveis
- Notificações de sucesso e erro
- Alertas de confirmação para ações
- Formulários com validação
- Feedback visual durante as operações

## Arquitetura e funcionamento

O projeto utiliza recursos do Next.js para organizar o processamento de dados e as operações da aplicação.

### Server Components e Client Components

A aplicação utiliza Server Components e Client Components de acordo com a necessidade de cada parte da interface.

Os Server Components são utilizados para buscar dados e renderizar conteúdo no servidor, enquanto os Client Components são utilizados em partes que precisam de interatividade e gerenciamento de estado no navegador.

### Server Actions

As operações de criação, edição, exclusão e atualização de dados são organizadas utilizando Server Actions.

Entre as operações estão:

- Gerenciamento de projetos
- Gerenciamento de listas
- Gerenciamento de tarefas
- Atualização de status
- Gerenciamento de favoritos
- Atualização de informações do usuário

As operações que manipulam dados verificam a autenticação e utilizam o identificador do usuário para restringir o acesso aos registros.

### Banco de dados

O Neon é utilizado para persistência dos dados da aplicação, utilizando PostgreSQL.

Os dados são organizados em entidades relacionadas, como usuários, projetos, listas e tarefas.

### Armazenamento de imagens

O AWS S3 é utilizado para armazenar imagens de capa dos projetos e imagens de perfil.

O projeto também possui operações para substituição e exclusão de imagens, evitando manter arquivos sem utilização no armazenamento.

## Qualidade de código

O projeto utiliza ferramentas para manter a consistência e a organização durante o desenvolvimento.

### Biome

Utilizado para formatação e análise estática do código, mantendo um padrão consistente no projeto.

### Testes

O projeto possui diferentes níveis de testes automatizados:

- Vitest para testes unitários
- Playwright para testes End-to-End (E2E)

Os testes podem ser executados localmente por meio dos scripts configurados no projeto.

### CI

O projeto possui uma pipeline de CI com GitHub Actions, responsável por executar automaticamente as validações em Pull Requests direcionados à branch `main`.

Entre as verificações estão:

- Instalação das dependências
- Lint e análise estática com Biome
- Build da aplicação
- Instalação dos navegadores do Playwright
- Execução dos testes End-to-End

### Git Hooks

O Husky executa verificações durante o fluxo de Git.

O Commitlint valida as mensagens de commit, seguindo o padrão definido pelo Conventional Commits.

O Commitizen auxilia na criação de mensagens de commit padronizadas.

Exemplos:

```text
feat: add project creation
fix: correct task status update
test: add project action tests
````

## Instalação

Clone o repositório:
```
git clone https://github.com/rafaelottdev/mindlist-next.git
```

Entre na pasta:
```
cd mindlist-next
```

Instale as dependências:
```
npm install
```

Configure as variáveis de ambiente criando um arquivo `.env.local` na raiz do projeto:
```
DATABASE_URL=
NEON_AUTH_BASE_URL=
NEON_AUTH_COOKIE_SECRET=

AWS_ENDPOINT_URL_S3=
AWS_ACCESS_KEY_ID=
AWS_SECRET_ACCESS_KEY=
```

As variáveis devem ser preenchidas com as credenciais e configurações dos serviços utilizados:

- Neon: conexão com o banco de dados.
- Neon Auth: configuração da autenticação.
- AWS S3: endpoint e credenciais de acesso ao armazenamento.

Execute o projeto em desenvolvimento:
```
npm run dev
```

O projeto estará disponível em:
```
http://localhost:3000
```

## Testes

Para executar os testes unitários com Vitest:
```
npm test
```

Para executar os testes End-to-End com Playwright:
```
npm run test:e2e
```

Para executar a análise estática do código:
```
npm run lint
```

## Evolução do projeto

O Mind List Next foi desenvolvido como uma evolução do Mind List original, trazendo melhorias na arquitetura, organização do código e experiência de desenvolvimento.

Entre as principais evoluções estão:

- Reconstrução utilizando Next.js e React
- Migração para TypeScript
- Utilização de Server Components e Client Components
- Implementação de Server Actions
- Integração com banco de dados Neon
- Implementação de autenticação com Neon Auth
- Armazenamento de imagens utilizando AWS S3
- Formulários com React Hook Form e Zod
- Organização das operações de projetos, listas e tarefas
- Notificações e alertas de confirmação
- Testes unitários com Vitest
- Testes End-to-End com Playwright
- CI com GitHub Actions
- Padronização de código com Biome
- Padronização de commits com Commitizen e Commitlint
- Git Hooks com Husky

## Desenvolvido por

**Rafael Ott**

* [LinkedIn](https://www.linkedin.com/in/rafael-ott-8435572b1/)
* [GitHub](https://github.com/rafaelottdev)

## Licença

Projeto desenvolvido para fins educacionais e de portfólio.
