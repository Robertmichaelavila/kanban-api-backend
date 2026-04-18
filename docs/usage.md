# Exemplos de uso da API Kanban

Base URL padrão: `http://localhost:5000`

> Esta API utiliza autenticação JWT enviada em cookie HTTP-only `token`. As chamadas abaixo assumem que o cookie está presente no navegador ou que o token foi incluído no cabeçalho `Authorization: Bearer <token>`.

## 1. Signup

```bash
curl -X POST http://localhost:5000/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "João Silva",
    "email": "joao@example.com",
    "password": "senha123"
  }'
```

## 2. Signin

```bash
curl -i -X POST http://localhost:5000/signin \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@example.com",
    "password": "senha123"
  }'
```

- O token JWT será retornado no cookie `token`.
- Se quiser enviar o token manualmente em outra requisição, use o cabeçalho `Authorization: Bearer <token>`.

## 3. Criar projeto

```bash
curl -X POST http://localhost:5000/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "name": "Projeto Kanban"
  }'
```

## 4. Listar projetos

```bash
curl http://localhost:5000/projects \
  -H "Authorization: Bearer $TOKEN"
```

## 5. Detalhar projeto

```bash
curl http://localhost:5000/projects/<PROJECT_ID> \
  -H "Authorization: Bearer $TOKEN"
```

## 6. Criar status/coluna

```bash
curl -X POST http://localhost:5000/projects/<PROJECT_ID>/status \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "name": "Backlog"
  }'
```

## 7. Listar status/colunas do projeto

```bash
curl http://localhost:5000/projects/<PROJECT_ID>/status \
  -H "Authorization: Bearer $TOKEN"
```

## 8. Reordenar colunas/status

```bash
curl -X PATCH http://localhost:5000/projects/<PROJECT_ID>/status/reorder \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "statuses": ["<STATUS_ID_1>", "<STATUS_ID_2>", "<STATUS_ID_3>"]
  }'
```

## 9. Criar tarefa

```bash
curl -X POST http://localhost:5000/projects/<PROJECT_ID>/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "Implementar endpoint",
    "description": "Criar exemplo de uso no README",
    "dueDate": "2026-05-01",
    "statusId": "<STATUS_ID>",
    "userId": "<USER_ID>"
  }'
```

## 10. Listar tarefas do projeto

```bash
curl http://localhost:5000/projects/<PROJECT_ID>/tasks \
  -H "Authorization: Bearer $TOKEN"
```

## 11. Atualizar tarefa

```bash
curl -X PATCH http://localhost:5000/projects/<PROJECT_ID>/tasks/<TASK_ID> \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "title": "Tarefa atualizada",
    "description": "Descrição atualizada",
    "dueDate": "2026-05-02",
    "statusId": "<NEW_STATUS_ID>",
    "order": 1
  }'
```

## 12. Mover tarefa entre colunas

```bash
curl -X PATCH http://localhost:5000/projects/<PROJECT_ID>/tasks/<TASK_ID>/move \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "statusId": "<NEW_STATUS_ID>",
    "order": 0
  }'
```

## 13. Adicionar membro ao projeto

```bash
curl -X POST http://localhost:5000/projects/<PROJECT_ID>/members \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "email": "membro@example.com",
    "name": "Membro do Projeto",
    "role": "MEMBER"
  }'
```

## 14. Atualizar role de membro

```bash
curl -X PATCH http://localhost:5000/projects/<PROJECT_ID>/members/<USER_ID> \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "role": "AUTH"
  }'
```

## 15. Remover membro do projeto

```bash
curl -X DELETE http://localhost:5000/projects/<PROJECT_ID>/members/<USER_ID> \
  -H "Authorization: Bearer $TOKEN"
```

## 16. Consultar dados do usuário atual

```bash
curl http://localhost:5000/me \
  -H "Authorization: Bearer $TOKEN"
```

## 17. Alterar senha

```bash
curl -X POST http://localhost:5000/change-password \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "currentPassword": "senha123",
    "newPassword": "novaSenha123"
  }'
```

## 18. Excluir conta

```bash
curl -X DELETE http://localhost:5000/me \
  -H "Authorization: Bearer $TOKEN"
```

## 19. Exemplo com JavaScript (fetch)

```js
const token = '<SEU_JWT_TOKEN>'

const response = await fetch('http://localhost:5000/projects', {
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
  }
})

const projects = await response.json()
console.log(projects)
```
