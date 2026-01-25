import * as repository from '@/repositories/produtos.repository';
import { Prisma, produtos } from '@/generated/prisma/client';

export const getAllProdutos = async (filters?: { search?: string, categoriaId?: string, filterEstoque?: string }): Promise<produtos[]> => {
  return repository.findAll(filters);
};

export const getProdutoById = async (id: bigint): Promise<produtos | null> => {
  return repository.findById(id);
};

export const createProduto = async (data: Prisma.produtosUncheckedCreateInput): Promise<produtos> => {
  return repository.create(data);
};

export const updateProduto = async (id: bigint, data: Partial<Omit<produtos, 'id' | 'criado_em'>>): Promise<produtos> => {
  return repository.update(id, data);
};

export const deleteProduto = async (id: bigint): Promise<produtos> => {
  try {
    return await repository.remove(id);
  } catch (error: any) {
    if (error.code === 'P2003') {
      throw new Error("Não é possível excluir o produto pois ele possui histórico de movimentações ou saldo em estoque.");
    }
    throw error;
  }
};
