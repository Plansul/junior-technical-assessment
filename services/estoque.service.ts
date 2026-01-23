import * as repository from '@/repositories/estoque.repository';
import { estoque, estoque_movimentacoes } from '@/generated/prisma/client';

export const getAllEstoque = async (): Promise<estoque[]> => {
  return repository.findAllEstoque();
};

export const getMovimentacoes = async (filtros?: {
  tipo?: 'entrada' | 'saida';
  produto_id?: bigint;
  data_inicio?: Date;
  data_fim?: Date;
}): Promise<estoque_movimentacoes[]> => {
  return repository.findAllMovimentacoes(filtros);
};
