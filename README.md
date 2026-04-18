# 🧠 Kanban API - Backend

Backend REST modular em Node.js/TypeScript para gerenciamento de projetos, membros, quadros Kanban, colunas e tarefas com ordenação dinâmica.

---

# 📑 Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Arquitetura](#arquitetura)
- [Tecnologias](#tecnologias)
- [Instalação](#instalacao)
- [Configuração de ambiente](#configuracao-de-ambiente)
- [Execução](#execucao)
- [API](#api)
- [Documentação Swagger](#documentacao-swagger)
- [Contribuição](#contribuicao)
- [Licença](#licenca)

---

# 📌 Sobre o projeto

Projeto API REST para um painel Kanban com:

- Projetos com membros e permissões
- Colunas de status dinâmicas
- Tarefas ordenáveis dentro de colunas
- Movimentação de tarefas entre colunas
- Autenticação via JWT em cookie HTTP-only
- Arquitetura modular inspirada em DDD

---

# ⚡ Funcionalidades

- Autenticação: signup, signin, logout
- Criação e listagem de projetos
- Gestão de membros de projeto (adicionar, remover, atualizar role)
- Criação e edição de status de Kanban
- Reordenação de colunas/status
- Criação, listagem, atualização e movimentação de tarefas
- Alteração de senha e exclusão de conta do usuário autenticado
- Proteções de segurança: Helmet, CORS e rate limiting

---

# 🧱 Arquitetura

O código está organizado por módulos:

- `src/modules/auth`: autenticação, login, logout e cadastro
- `src/modules/users`: usuários, permissões e membros de projeto
- `src/modules/projects`: gerenciamento de projetos
- `src/modules/tasks`: tarefas, status e ordenação Kanban
- `src/infra/prisma`: cliente Prisma e esquema de banco de dados
- `src/shared`: configuração, middleware, validações e utilitários
- `src/routes/routes.ts`: definição das rotas REST

---

# 🧰 Tecnologias

- Node.js
- TypeScript
- Express
- Prisma ORM
- PostgreSQL
- Zod
- Swagger
- Docker / Docker Compose
- helmet, cors, express-rate-limit

---

# ⚙️ Instalação

1. Clone o projeto:

```bash
git clone <repo-url>
cd ddd
```

2. Instale as dependências:

```bash
pnpm install
```

3. Configure o `.env`.

---

# 🔧 Configuração de ambiente

Exemplo de `.env`:

```env
NODE_ENV=development
PORT=5000
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/kanban?schema=public"
JWT_SECRET="SEU_NOVO_SECRET_DE_PELO_MENOS_32_CARACTERES"
LOG_LEVEL=info
CORS_ORIGIN=http://localhost:3000
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX=100
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=kanban
```

> O `JWT_SECRET` deve ter pelo menos 32 caracteres.

---

# ▶️ Execução

### Local

```bash
pnpm dev
```

### Docker

```bash
docker compose up -d
```

A API ficará disponível em `http://localhost:5000`.

---

# 📡 API

Base URL: `http://localhost:5000`

## Healthcheck

- `GET /health`
- Retorna status do serviço.

## Autenticação

### `POST /signup`

Body:

```json
{
  "name": "Nome do Usuário",
  "email": "usuario@example.com",
  "password": "senha123"
}
```

### `POST /signin`

Body:

```json
{
  "email": "usuario@example.com",
  "password": "senha123"
}
```

Response:

```json
{
  "id": "uuid",
  "name": "Nome do Usuário",
  "email": "usuario@example.com",
  "role": "AUTH"
}
```

> O token JWT é enviado em cookie `token` HTTP-only. A API também aceita `Authorization: Bearer <token>`.

### `POST /logout`

Response:

```json
{ "message": "Logout successful" }
```

## Projetos

### `POST /projects`

Body:

```json
{ "name": "Nome do Projeto" }
```

### `GET /projects`

Lista projetos do usuário autenticado.

### `GET /projects/:id`

Retorna o projeto pelo ID.

### `DELETE /projects/:id`

Remove o projeto.

## Membros

### `POST /projects/:projectId/members`

Body:

```json
{
  "email": "membro@example.com",
  "name": "Nome do Membro",
  "role": "MEMBER"
}
```

> O usuário autenticado precisa ter função `AUTH` no projeto.

### `DELETE /projects/:projectId/members/:userId`

Remove um membro do projeto.

### `PATCH /projects/:projectId/members/:userId`

Body:

```json
{ "role": "AUTH" }
```

Altera a role do membro.

## Colunas / Status

### `GET /projects/:projectId/status`

Lista os status (colunas) do projeto.

### `POST /projects/:projectId/status`

Body:

```json
{ "name": "Backlog" }
```

### `PATCH /projects/:projectId/status/reorder`

Body:

```json
{ "statuses": ["statusId1", "statusId2", "statusId3"] }
```

### `PATCH /projects/:projectId/status/:statusId`

Body:

```json
{
  "name": "Doing",
  "order": 1
}
```

### `DELETE /projects/:projectId/status/:statusId`

Remove um status.

## Tarefas

### `POST /projects/:projectId/tasks`

Body:

```json
{
  "title": "Criar card",
  "description": "Detalhes da tarefa",
  "dueDate": "2026-05-01",
  "statusId": "status-uuid",
  "userId": "opcional-user-uuid"
}
```

### `GET /projects/:projectId/tasks`

Lista tarefas do projeto.

### `PATCH /projects/:projectId/tasks/:taskId`

Body parcial:

```json
{
  "title": "Atualizar título",
  "description": "Nova descrição",
  "dueDate": "2026-05-02",
  "statusId": "novo-status-uuid",
  "order": 2
}
```

### `PATCH /projects/:projectId/tasks/:taskId/move`

Body:

```json
{
  "statusId": "status-uuid",
  "order": 0
}
```

## Usuários

### `GET /users?page=1&limit=10`

Lista usuários com paginação.

### `GET /me`

Retorna o usuário autenticado.

### `POST /change-password`

Body:

```json
{
  "currentPassword": "senha-antiga",
  "newPassword": "senha-nova"
}
```

### `DELETE /me`

Exclui a conta do usuário autenticado e limpa o cookie.

---

# 📘 Documentação Swagger

A documentação Swagger está disponível em:

```text
http://localhost:5000/api-docs
```

---

# 🤝 Contribuição

1. `git clone https://github.com/Robertmichaelavila/kanban-api-backend.git`
2. `git checkout -b feature/NOME-DAS-FUNCIONALIDADES`
3. Escreva código seguindo os padrões existentes.
4. Abra um Pull Request com descrição clara do que foi alterado.

---

# 📄 Licença

MIT
