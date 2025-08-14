# Desafio Node.js — API de Projetos e Tarefas

## O que foi feito
- Projeto padronizado para usar **Prisma** como ORM.
- CRUD de Projetos e Tarefas.
- Autenticação JWT (registro / login).
- Integração com GitHub (busca de repositórios, cache via util `utils/cache.js` usando Redis ou fallback in-memory).
- Proteções: somente proprietário pode alterar/deletar projetos e criar/editar tarefas.
- Testes básicos atualizados para Prisma.

## Como rodar (local)
1. Criar arquivo `.env` com:
```
PORT=3000
DATABASE_URL=mysql://user:pass@localhost:3306/desafio_db
JWT_SECRET=uma_chave
GITHUB_CACHE_TTL=600
REDIS_HOST=localhost
REDIS_PORT=6379
```
2. Instalar dependências:
```
npm install
```
3. Gerar client Prisma e rodar migração:
```
npx prisma generate
npx prisma migrate dev --name init
```
4. Rodar:
```
npm run dev
```

5. Executar testes:
```
npm test
```

5. Script para popular o banco de dados:
```
npx prisma db seed
```


## Docker (opcional)
Rode `docker-compose up -d` para subir MySQL, Redis e a API (veja `docker-compose.yml`).

