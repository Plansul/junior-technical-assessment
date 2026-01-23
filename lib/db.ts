import "dotenv/config";
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@/generated/prisma/client';
import { Pool } from 'pg';

// Isso garante que qualquer BigInt retornado pelo Prisma seja tratado como String 
// na hora de transformar em JSON para o Frontend.
(BigInt.prototype as any).toJSON = function () {
  return this.toString();
};

const pool = new Pool({ 
  connectionString: process.env.DATABASE_URL 
});

const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

export default prisma;