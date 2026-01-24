import prisma from '@/lib/db';
import { Prisma, produtos } from '@/generated/prisma/client';

export const findAll = async (filters?: {
  search?: string,
  filterEstoque?: string,
  categoriaId?: string,
  ordem?: 'asc' | 'desc'
}) => {
  const where: Prisma.produtosWhereInput = {};

  // Busca global: Nome, SKU ou Marca
  if (filters?.search) {
    where.OR = [
      { nome: { contains: filters.search, mode: 'insensitive' } },
      { sku: { contains: filters.search, mode: 'insensitive' } },
      { marca: { contains: filters.search, mode: 'insensitive' } },
    ];
  }

  // Filtro por Categoria específica
  if (filters?.categoriaId && filters.categoriaId !== "all") {
    where.categoria_id = BigInt(filters.categoriaId);
  }

  // Filtro de Estoque Baixo
  if (filters?.filterEstoque === "baixo") {
    where.estoque = { lte: 10 }; // Valor de exemplo
  }

  return prisma.produtos.findMany({
    where,
    include: { categorias: true },
    orderBy: { criado_em: filters?.ordem || 'desc' }
  });
};

export const findById = async (id: bigint): Promise<produtos | null> => {
  return prisma.produtos.findUnique({
    where: { id },
    include: { categorias: true },
  });
};

export const create = async (data: Prisma.produtosUncheckedCreateInput): Promise<produtos> => {
  return prisma.produtos.create({
    data,
  });
};

export const update = async (id: bigint, data: Partial<Omit<produtos, 'id' | 'criado_em'>>): Promise<produtos> => {
  return prisma.produtos.update({
    where: { id },
    data,
  });
};

export const remove = async (id: bigint): Promise<produtos> => {
  return prisma.produtos.delete({
    where: { id },
  });
};
