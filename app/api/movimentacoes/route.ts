import { NextResponse } from 'next/server';
import * as service from '@/services/estoque.service';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);

    const filtros: any = {};

    const tipo = searchParams.get('tipo');
    if (tipo === 'entrada' || tipo === 'saida') {
      filtros.tipo = tipo;
    }

    const produto_id = searchParams.get('produto_id');
    if (produto_id) {
      filtros.produto_id = BigInt(produto_id);
    }

    const data_inicio = searchParams.get('data_inicio');
    if (data_inicio) {
      filtros.data_inicio = new Date(data_inicio);
    }

    const data_fim = searchParams.get('data_fim');
    if (data_fim) {
      filtros.data_fim = new Date(data_fim);
    }

    const movimentacoes = await service.getMovimentacoes(filtros);
    const movimentacoesSerialized = JSON.parse(
      JSON.stringify(movimentacoes, (key, value) =>
        typeof value === 'bigint' ? value.toString() : value
      )
    );
    return NextResponse.json(movimentacoesSerialized);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Falha ao buscar movimentações' }, { status: 500 });
  }
}
