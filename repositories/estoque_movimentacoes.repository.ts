import prisma from "@/lib/db";

export type MovimentacaoFilters = {
    search?: string;
    tipo?: string;
    statusEstoque?: string;
    ordem?: "asc" | "desc";
};

export const findAll = async (filters: MovimentacaoFilters = {}) => {
    const { search, tipo, statusEstoque, ordem = "desc" } = filters;

    const where: any = {};

    // filtragem de tipo
    if (tipo && tipo !== "all") {
        where.tipo = tipo;
    }

    //filtragem de status
    if (search || (statusEstoque && statusEstoque !== "all")) {
        where.produto = {};

        if (search) {
            where.produto.OR = [
                { nome: { contains: search, mode: 'insensitive' } },
                { sku: { contains: search, mode: 'insensitive' } }
            ];
        }

        if (statusEstoque && statusEstoque !== "all") {
            if (statusEstoque === "critico") {
                where.produto.estoque = 0; 
            } else if (statusEstoque === "baixo") {
                where.produto.estoque = { gt: 0, lte: 10 };
            } else if (statusEstoque === "ok") {
                where.produto.estoque = { gt: 10 };
            }
        }
    }

    return prisma.estoque_movimentacoes.findMany({
        where,
        include: {
            produto: true
        },
        orderBy: {
            criado_em: ordem, // filtragem de data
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