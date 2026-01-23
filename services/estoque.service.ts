import * as estoqueRepo from '@/repositories/estoque.repository';
import * as movRepo from '@/repositories/movimentacoes.repository';
import prisma from '@/lib/db';

export const getEstadoEstoque = async () => {
  return estoqueRepo.findAll();
};

export const getHistoricoMovimentacoes = async () => {
  return movRepo.findAll();
};

export const registrarMovimentacao = async (data: {
  produto_id: bigint;
  quantidade: number;
  tipo: 'entrada' | 'saida';
}) => {
  // Iniciamos uma transação para garantir que todas as operações ocorram ou nenhuma ocorra
  return prisma.$transaction(async (tx) => {
    // 1. Busca o estoque atual dentro da transação para garantir consistência
    const estoqueAtual = await tx.estoque.findUnique({
      where: { produto_id: data.produto_id }
    });
    
    const saldoAnterior = estoqueAtual ? estoqueAtual.quantidade : 0;

    // 2. Mecanismo de Check-in: Calcula o novo saldo e valida saídas
    let novaQuantidade = saldoAnterior;
    
    if (data.tipo === 'entrada') {
      novaQuantidade += data.quantidade;
    } else if (data.tipo === 'saida') {
      // Impede que o estoque fique negativo
      if (saldoAnterior < data.quantidade) {
        throw new Error(`Saldo insuficiente para saída. Disponível: ${saldoAnterior}`);
      }
      novaQuantidade -= data.quantidade;
    }

    // 3. Registra a movimentação no histórico usando o cliente da transação (tx)
    await tx.estoque_movimentacoes.create({
      data: {
        produto_id: data.produto_id,
        quantidade: data.quantidade,
        tipo: data.tipo
      }
    });

    // 4. Atualiza o saldo na tabela de estoque (ou cria se não existir)
    return await tx.estoque.upsert({
      where: { produto_id: data.produto_id },
      update: { 
        quantidade: novaQuantidade,
        atualizado_em: new Date()
      },
      create: { 
        produto_id: data.produto_id, 
        quantidade: novaQuantidade 
      }
    });
  });
};