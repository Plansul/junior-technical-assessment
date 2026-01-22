import prisma from '@/lib/db';
import { estoque } from '@/generated/prisma/client';

export const findAllEstoque = async (): Promise<estoque[]> => {
  return prisma.estoque.findMany({
    include: {
      produtos: {
        include: {
          categorias: true,
        },
      },
    },
  });
};
