
import { Prisma } from "@/generated/prisma/client";
import prisma from "@/lib/db";

type CriarMovimentacaoInput = {
    produto_id: bigint;
    tipo: "entrada" | "saida";
    quantidade: number;
};

export const criarMovimentacao = async ({
    produto_id,
    tipo,
    quantidade,
}: CriarMovimentacaoInput) => {
    if (quantidade <= 0) {
        throw new Error("Quantidade deve ser maior que zero");
    }

    return prisma.$transaction(async (tx: Prisma.TransactionClient) => {
        const produto = await tx.produtos.findUnique({
            where: { id: produto_id },
        });

        if (!produto) {
            throw new Error("Produto não encontrado");
        }

        if (tipo === "saida" && produto.estoque < quantidade) {
            throw new Error("Estoque insuficiente");
        }

        const novoEstoque =
            tipo === "entrada"
                ? produto.estoque + quantidade
                : produto.estoque - quantidade;

        const movimentacao = await tx.estoque_movimentacoes.create({
            data: {
                produto_id,
                tipo,
                quantidade,
            },
        });

        await tx.produtos.update({
            where: { id: produto_id },
            data: {
                estoque: novoEstoque,
            },
        });

        return movimentacao;
    });
};
