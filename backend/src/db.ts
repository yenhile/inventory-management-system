import 'dotenv/config';
import path from 'node:path';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';
import { PrismaClient } from './generated/prisma/client.js';

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('DATABASE_URL is required');
}

const sqliteUrl = databaseUrl.startsWith('file:./')
  ? `file:${path.resolve('prisma', databaseUrl.slice('file:./'.length)).replace(/\\/g, '/')}`
  : databaseUrl;

export const prisma = new PrismaClient({
  adapter: new PrismaBetterSqlite3({ url: sqliteUrl }),
});
