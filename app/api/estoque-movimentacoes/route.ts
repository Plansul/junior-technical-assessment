import { NextResponse } from "next/server";
import * as service from "@/services/estoque_movimentacoes.service";
import { tipo_movimentacao } from "@/app/generated/prisma/enums";
import { estoque_movimentacoes } from "@/generated/prisma/client";

export async function GET() {
  try {
    const movimentacoes = await service.findAll();

    const serialized = movimentacoes.map((item: estoque_movimentacoes) =>
      JSON.parse(
        JSON.stringify(item, (key, value) =>
          typeof value === "bigint" ? value.toString() : value,
        ),
      ),
    );

    return NextResponse.json(serialized);
  } catch (error) {
    console.error("Erro ao buscar movimentações:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Falha desconhecida" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { produto_id, quantidade, tipo } = body;

    if (!produto_id || !quantidade || !tipo) {
      return NextResponse.json(
        { error: "produto_id, quantidade e tipo são obrigatórios" },
        { status: 400 },
      );
    }

    if (
      !(tipo === tipo_movimentacao.entrada || tipo === tipo_movimentacao.saida)
    ) {
      return NextResponse.json({ error: "Tipo inválido" }, { status: 400 });
    }

    const novaMovimentacao = await service.create({
      produto_id: BigInt(produto_id),
      quantidade,
      tipo,
    });

    const serialized = JSON.parse(
      JSON.stringify(novaMovimentacao, (key, value) =>
        typeof value === "bigint" ? value.toString() : value,
      ),
    );

    return NextResponse.json(serialized, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Erro desconhecido" },
      { status: 500 },
    );
  }
}
