import prisma from "@/lib/db";

export const findAll = async () => {
    return prisma.estoque_movimentacoes.findMany({
        include: {
            produto: {
                select: {
                    id: true,
                    nome: true,
                    sku: true,
                }
            },
        },
        orderBy: {
            criado_em: "desc",
        },
    });
};

export const create = async (data: {
    produto_id: bigint;
    tipo: "entrada" | "saida";
    quantidade: number;
}) => {
    return prisma.estoque_movimentacoes.create({
        data,
    });
};