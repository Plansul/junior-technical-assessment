import prisma from "@/lib/db";

export const findAll = async () => {
  const produtos = await prisma.produtos.findMany({
    select: {
      id: true,
      nome: true,
      sku: true,
      estoque: true,
      estoque_minimo: true,
    },
    orderBy: {
      nome: "asc",
    },
  });

  return produtos.map((produto) => ({
    ...produto,
    id: produto.id.toString(),
  }));
};