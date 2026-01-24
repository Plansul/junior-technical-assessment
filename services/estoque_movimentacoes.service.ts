import prisma from "@/lib/db";
import { estoque_movimentacoes } from "@/generated/prisma/client";
import { tipo_movimentacao } from "@/app/generated/prisma/enums";

interface dataTypes {
  produto_id: bigint;
  quantidade: number;
  tipo: tipo_movimentacao;
}

export const findAll = async () => {
  return prisma.estoque_movimentacoes.findMany({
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
  data: dataTypes,
): Promise<estoque_movimentacoes> => {
  return prisma.$transaction(async (transaction) => {
    const estoque = await transaction.estoque.findUnique({
      where: { produto_id: data.produto_id },
    });

    if (!estoque) {
      throw new Error("Estoque não encontrado");
    }

    let novaQuantidade = estoque.quantidade;

    if (data.tipo === tipo_movimentacao.entrada) {
      novaQuantidade += data.quantidade;
    }

    if (data.tipo === tipo_movimentacao.saida) {
      if (estoque.quantidade < data.quantidade) {
        throw new Error("Estoque insuficiente");
      }
      novaQuantidade -= data.quantidade;
    }

    if (novaQuantidade < 0) {
      throw new Error("Quantidade em estoque não pode ser negativa");
    }

    await transaction.estoque.update({
      where: { produto_id: data.produto_id },
      data: {
        quantidade: novaQuantidade,
        atualizado_em: new Date(),
      },
    });

    return transaction.estoque_movimentacoes.create({
      data,
    });
  });
};
