import {
    useQuery,
    useMutation,
    useQueryClient,
    UseQueryResult,
    UseMutationResult
} from "@tanstack/react-query";
import {
    EstoqueMovimentacao,
    CreateMovimentacaoInput
} from "@/types/movimentacoes.types";
import { movimentacoesService } from "@/services/movimentacoes.service";
import { estoqueKeys } from "./use-estoque";

export const movimentacoesKeys = {
    all: ["estoque_movimentacoes"] as const,
    byProduto: (produtoId: string) => ["estoque_movimentacoes", "produto", produtoId] as const,
};

export interface MovimentacoesFilters {
    search?: string;
    tipo?: string;
    statusEstoque?: string;
    ordem?: string;
}

export const useMovimentacoes = (
    filters?: MovimentacoesFilters
): UseQueryResult<EstoqueMovimentacao[], Error> => {
    return useQuery<EstoqueMovimentacao[], Error>({
        queryKey: [...movimentacoesKeys.all, filters?.search, filters?.tipo, filters?.statusEstoque, filters?.ordem],
        queryFn: () => movimentacoesService.getAll(filters),
        staleTime: 1000 * 60 * 2,
    });
};

export const useMovimentacoesByProduto = (
    produtoId: string
): UseQueryResult<EstoqueMovimentacao[], Error> => {
    return useQuery<EstoqueMovimentacao[], Error>({
        queryKey: movimentacoesKeys.byProduto(produtoId),
        queryFn: () => movimentacoesService.getByProdutoId(produtoId),
        enabled: !!produtoId,
        staleTime: 1000 * 60 * 2,
    });
};

export const useCreateMovimentacao = (): UseMutationResult<
    EstoqueMovimentacao,
    Error,
    CreateMovimentacaoInput
> => {
    const queryClient = useQueryClient();

    return useMutation<EstoqueMovimentacao, Error, CreateMovimentacaoInput>({
        mutationFn: (data) => movimentacoesService.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: estoqueKeys.all });
            queryClient.invalidateQueries({ queryKey: movimentacoesKeys.all });
        },
    });
};