FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY prisma ./prisma
COPY prisma.config.ts ./
COPY tsconfig.json ./
COPY src ./src

ENV DATABASE_URL="postgresql://inventory:inventory_password@database:5432/inventory_db?schema=public"

RUN npm run build

EXPOSE 5000

CMD ["npm", "run", "start"]
