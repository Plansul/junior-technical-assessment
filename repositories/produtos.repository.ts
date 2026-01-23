import prisma from '@/lib/db';
import { produtos } from '@/generated/prisma/client';

export const findAll = async (): Promise<produtos[]> => {
  return prisma.produtos.findMany({
    include: { categorias: true },
  });
};

export const findById = async (id: bigint): Promise<produtos | null> => {
  return prisma.produtos.findUnique({
    where: { id },
    include: { categorias: true },
  });
};

export const update = async (id: bigint, data: Partial<Omit<produtos, 'id' | 'criado_em'>>): Promise<produtos> => {
  return prisma.produtos.update({
    where: { id },
    data,
  });
};

export const create = async (data: any) => {
  return prisma.produtos.create({
    data: {
      nome: data.nome,
      sku: data.sku,
      marca: data.marca,
      estoque_minimo: data.estoque_minimo,
      categoria_id: data.categoria_id ? BigInt(data.categoria_id) : null,
    }
  });
};

export const remove = async (id: bigint) => {
  return prisma.produtos.delete({
    where: { id }
  });
};
