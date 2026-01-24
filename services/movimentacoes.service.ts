import {
    EstoqueMovimentacao,
    CreateMovimentacaoInput
} from "@/types/movimentacoes.types";

class MovimentacoesService {
    private readonly baseUrl = "/api/estoque_movimentacoes";

    async getAll(filters?: { search?: string; tipo?: string; statusEstoque?: string; ordem?: string }): Promise<EstoqueMovimentacao[]> {
        const params = new URLSearchParams();
        if (filters?.search) params.append("search", filters.search);
        if (filters?.tipo) params.append("tipo", filters.tipo);
        if (filters?.statusEstoque) params.append("statusEstoque", filters.statusEstoque);
        if (filters?.ordem) params.append("ordem", filters.ordem);

        const response = await fetch(`${this.baseUrl}?${params.toString()}`);
        return response.json();
    }

    async getByProdutoId(produtoId: string): Promise<EstoqueMovimentacao[]> {
        const response = await fetch(`${this.baseUrl}?produto_id=${produtoId}`);
        if (!response.ok) throw new Error(`Erro ao buscar movimentações`);
        return response.json();
    }

    async create(data: CreateMovimentacaoInput): Promise<EstoqueMovimentacao> {
        const response = await fetch(this.baseUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || "Erro ao criar movimentação");
        }
        return response.json();
    }
}

export const movimentacoesService = new MovimentacoesService();