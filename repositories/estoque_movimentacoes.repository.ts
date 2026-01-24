import prisma from "@/lib/db";
import { estoque_movimentacoes } from "@/generated/prisma/client";

export const findAll = async (): Promise<estoque_movimentacoes[]> => {
  return prisma.estoque_movimentacoes.findMany({
    include: { produto: true },
    orderBy: { criado_em: "desc" },
  });
};

export const findByProdutoId = async (
  produtoId: bigint,
): Promise<estoque_movimentacoes[]> => {
  return prisma.estoque_movimentacoes.findMany({
    where: { produto_id: produtoId },
    orderBy: { criado_em: "desc" },
  });
};

export const create = async (
  data: Omit<estoque_movimentacoes, "id" | "criado_em">,
): Promise<estoque_movimentacoes> => {
  return prisma.estoque_movimentacoes.create({
    data,
  });
};
