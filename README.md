# PW-P-LAB-048863 — API Gestão de Filmes 🎬

API REST para gestão de filmes, desenvolvida com Node.js, Express e Prisma ORM com SQLite.

**Unidade Curricular:** Programação Web  
**Curso:** CTeSP em Tecnologias e Programação de Sistemas de Informação  
**Ano Letivo:** 2025-2026

---

## Tecnologias

- Node.js
- Express
- Prisma ORM
- SQLite
- Nodemon
- Morgan
- CORS
- dotenv

## Instalação

```bash
git clone https://github.com/SEU-USERNAME/PW-P-LAB-048863.git
cd PW-P-LAB-048863
npm install
```

## Configuração

Criar um ficheiro `.env` na raiz do projeto:

```
SERVER_PORT=4242
DATABASE_URL="file:./dev.db"
```

Configurar a base de dados:

```bash
npx prisma generate
npx prisma db push
```

## Como correr

```bash
npm run dev
```

O servidor arranca em `http://localhost:4242`

## Endpoints

| Método | URL | Descrição |
|--------|-----|-----------|
| GET | /movies | Listar todos os filmes |
| GET | /movies/:id | Obter um filme por ID |
| POST | /movies | Criar um filme |
| PUT | /movies/:id | Atualizar um filme |
| DELETE | /movies/:id | Apagar um filme |

### POST /movies — Body (JSON)

```json
{
    "title": "Inception",
    "year": 2010
}
```

### PUT /movies/:id — Body (JSON)

```json
{
    "title": "Inception Editado",
    "year": 2025
}
```

## Status Codes

| Código | Significado |
|--------|-------------|
| 200 | Sucesso |
| 201 | Recurso criado |
| 400 | Pedido inválido (campos em falta) |
| 404 | Recurso não encontrado |
| 500 | Erro interno do servidor |
