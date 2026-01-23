import prisma from '@/lib/db';
import { estoque } from '@/generated/prisma/client';

export const findAll = async () => {
  return prisma.estoque.findMany({
    include: { produtos: true }
  });
};

export const findByProdutoId = async (produto_id: bigint) => {
  return prisma.estoque.findUnique({
    where: { produto_id }
  });
};

// Esta função será usada internamente pelo serviço de movimentação
export const updateQuantidade = async (produto_id: bigint, novaQuantidade: number, tx?: any) => {
  const client = tx || prisma;
  return client.estoque.upsert({
    where: { produto_id },
    update: { quantidade: novaQuantidade },
    create: { produto_id, quantidade: novaQuantidade }
  });
};