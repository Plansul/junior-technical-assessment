import prisma from '@/lib/db';
import { estoque_movimentacoes } from '@/generated/prisma/client';

export const findAll = async () => {
  return prisma.estoque_movimentacoes.findMany({
    include: { produtos: true },
    orderBy: { criado_em: 'desc' }
  });
};

export const create = async (data: any, tx?: any) => {
  const client = tx || prisma;
  return client.estoque_movimentacoes.create({
    data
  });
};