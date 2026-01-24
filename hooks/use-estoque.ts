import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { EstoqueItem } from "@/types/estoque.types";
import { estoqueService } from "@/services/estoque.service";

export const estoqueKeys = {
  all: ["estoque"] as const,
  detail: (id: string) => ["estoque", id] as const,
};

export const useEstoque = (filters?: { search?: string; status?: string }): UseQueryResult<EstoqueItem[], Error> => {
  return useQuery<EstoqueItem[], Error>({
    queryKey: ["estoque", filters?.search, filters?.status],
    queryFn: () => estoqueService.getAll(filters),
    staleTime: 1000 * 60 * 5,
  });
};

export const useEstoqueItem = (
  id: string
): UseQueryResult<EstoqueItem, Error> => {
  return useQuery<EstoqueItem, Error>({
    queryKey: estoqueKeys.detail(id),
    queryFn: () => estoqueService.getById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
  });
};