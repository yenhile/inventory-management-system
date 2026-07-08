# Inventory Management System

Full-stack inventory management project with an Express + TypeScript + Prisma backend, a React + Vite + TailwindCSS frontend, and PostgreSQL.

## Structure

```text
inventory-management-system/
  backend/           Express, TypeScript, Prisma
  frontend/          React, Vite, TailwindCSS
  docker-compose.yml Postgres + backend + frontend
```

## Run with Docker

```bash
docker compose up --build
```

Services:

- Frontend: http://localhost:5173
- Backend health: http://localhost:5000/health
- Database: localhost:5432

The backend container runs `prisma db push` on startup so the PostgreSQL schema is created from `backend/prisma/schema.prisma`.

## Local Backend

```bash
cd backend
npm install
cp .env.example .env
npm run prisma:push
npm run dev
```

## Local Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
