import prisma from "@/lib/db";
import { Prisma } from "@/generated/prisma/client";

export type EstoqueFilters = {
  search?: string;
  status?: string;
};

export const findAll = async (filters: EstoqueFilters = {}) => {
  const { search, status } = filters;

  const where: Prisma.produtosWhereInput = {};

  // Busca por Nome ou SKU
  if (search) {
    where.OR = [
      { nome: { contains: search, mode: 'insensitive' } },
      { sku: { contains: search, mode: 'insensitive' } },
    ];
  }

  // Filtragem por Status de Estoque
  if (status && status !== "all") {
    if (status === "esgotado") {
      where.estoque = { equals: 0 };
    } else if (status === "critico") {
      where.estoque = {
        gt: 0,
        lte: prisma.produtos.fields.estoque_minimo
      };
    } else if (status === "ok") {
      where.estoque = {
        gt: prisma.produtos.fields.estoque_minimo
      }
    }
  }

  const produtos = await prisma.produtos.findMany({
    where,
    select: {
      id: true,
      nome: true,
      sku: true,
      estoque: true,
      estoque_minimo: true,
    },
    orderBy: { nome: "asc" },
  });

  return produtos.map((produto) => ({
    ...produto,
    id: produto.id.toString(),
  }));
};