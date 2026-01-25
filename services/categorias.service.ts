import { categorias } from '@/generated/prisma/client';
import * as repository from '@/repositories/categorias.repository';

export const getAllCategorias = async (filters?: { search?: string, ordem?: 'asc' | 'desc' }): Promise<categorias[]> => {
  return repository.findAll(filters);
};

export const getCategoriaById = async (id: bigint): Promise<categorias | null> => {
  return repository.findById(id);
};

export const createCategoria = async (data: Omit<categorias, 'id' | 'criado_em'>): Promise<categorias> => {
  return repository.create(data);
};

export const updateCategoria = async (id: bigint, data: Partial<Omit<categorias, 'id' | 'criado_em'>>): Promise<categorias> => {
  return repository.update(id, data);
};

export const deleteCategoria = async (id: bigint): Promise<categorias> => {
  try {
    return await repository.remove(id);
  } catch (error: any) {
    if (error.code === 'P2003') {
      throw new Error("Não é possível excluir! Existem produtos vinculados a esta categoria.");
    }
    throw error;
  }
};
