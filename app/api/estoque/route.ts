import { NextResponse } from 'next/server';
import * as service from '@/services/estoque.service';

export async function GET() {
  try {
    const estadoEstoque = await service.getEstadoEstoque();
    
    // Serialização para lidar com BigInt
    const serializedData = JSON.parse(
      JSON.stringify(estadoEstoque, (key, value) =>
        typeof value === 'bigint' ? value.toString() : value
      )
    );
    
    return NextResponse.json(serializedData);
  } catch (error) {
    console.error('Erro ao buscar estado do estoque:', error);
    return NextResponse.json({ error: 'Falha ao carregar estoque' }, { status: 500 });
  }
}