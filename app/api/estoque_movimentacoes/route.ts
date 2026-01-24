import { findAll } from "@/repositories/estoque_movimentacoes.repository";
import { criarMovimentacao } from "@/services/estoque_movimentacoes.service";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
    try {
        const { searchParams } = new URL(req.url);
        
        // Capturando todos os filtros da URL
        const filters = {
            search: searchParams.get("search") || undefined,
            tipo: searchParams.get("tipo") || undefined,
            statusEstoque: searchParams.get("statusEstoque") || undefined,
            ordem: (searchParams.get("ordem") as "asc" | "desc") || "desc",
        };

        // passando para o repository
        const movimentacoes = await findAll(filters);

        // Serialização
        const movimentacoesSerializadas = movimentacoes.map((mov) => ({
            id: mov.id.toString(),
            produto_id: mov.produto_id.toString(),
            tipo: mov.tipo,
            quantidade: mov.quantidade,
            criado_em: mov.criado_em.toISOString(),
            produto: mov.produto ? {
                id: mov.produto.id.toString(),
                nome: mov.produto.nome,
                sku: mov.produto.sku,
                estoque: mov.produto.estoque, 
            } : undefined,
        }));

        return NextResponse.json(movimentacoesSerializadas);
    } catch (error) {
        return NextResponse.json({ message: "Erro" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const body = await req.json();

        const movimentacao = await criarMovimentacao({
            produto_id: BigInt(body.produto_id),
            tipo: body.tipo,
            quantidade: body.quantidade,
        });

        const movimentacaoSerializada = {
            id: movimentacao.id.toString(),
            produto_id: movimentacao.produto_id.toString(),
            tipo: movimentacao.tipo,
            quantidade: movimentacao.quantidade,
            criado_em: movimentacao.criado_em.toISOString(),
        };

        return NextResponse.json(movimentacaoSerializada, { status: 201 });
    } catch (error: any) {
        console.error("Erro ao criar movimentação:", error);
        return NextResponse.json(
            { message: error.message || "Erro ao criar movimentação" },
            { status: 400 }
        );
    }
}