import { NextResponse } from 'next/server';
import * as service from '@/services/estoque.service';

export async function GET() {
  try {
    const historico = await service.getHistoricoMovimentacoes();
    
    const serializedData = JSON.parse(
      JSON.stringify(historico, (key, value) =>
        typeof value === 'bigint' ? value.toString() : value
      )
    );
    
    return NextResponse.json(serializedData);
  } catch (error) {
    console.error('Erro ao buscar histórico:', error);
    return NextResponse.json({ error: 'Falha ao carregar histórico' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { produto_id, quantidade, tipo } = body;

    if (!produto_id || !quantidade || !tipo) {
      return NextResponse.json({ error: 'Dados incompletos' }, { status: 400 });
    }

    const novaMovimentacao = await service.registrarMovimentacao({
      produto_id: BigInt(produto_id),
      quantidade: Number(quantidade),
      tipo: tipo as 'entrada' | 'saida'
    });

    const serializedData = JSON.parse(
      JSON.stringify(novaMovimentacao, (key, value) =>
        typeof value === 'bigint' ? value.toString() : value
      )
    );

    return NextResponse.json(serializedData, { status: 201 });
  } catch (error) {
    console.error('Erro ao registrar movimentação:', error);
    const message = error instanceof Error ? error.message : 'Falha ao registrar movimentação';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}