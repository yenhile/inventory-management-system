# Inventory Management System

Full-stack inventory management project with an Express + TypeScript + Prisma backend, a React + Vite + TailwindCSS frontend, and SQLite.

## Structure

```text
inventory-management-system/
  backend/           Express, TypeScript, Prisma
  frontend/          React, Vite, TailwindCSS
  backend/prisma/    SQLite database and migrations
```

## Local Backend

```bash
cd backend
npm install
cp .env.example .env
npx prisma migrate dev --name init
npm run dev
```

## Local Frontend

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## Useful URLs

- Frontend: http://localhost:5173
- Backend health: http://localhost:5000/health
- Prisma Studio: `cd backend && npx prisma studio`
