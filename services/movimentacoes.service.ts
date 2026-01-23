import {
    EstoqueMovimentacao,
    CreateMovimentacaoInput
} from "@/types/movimentacoes.types";

class MovimentacoesService {
    private readonly baseUrl = "/api/estoque_movimentacoes";

    async getAll(): Promise<EstoqueMovimentacao[]> {
        const response = await fetch(this.baseUrl);

        if (!response.ok) {
            throw new Error("Erro ao buscar movimentações");
        }

        return response.json();
    }

    async getByProdutoId(produtoId: string): Promise<EstoqueMovimentacao[]> {
        const response = await fetch(`${this.baseUrl}?produto_id=${produtoId}`);

        if (!response.ok) {
            throw new Error(`Erro ao buscar movimentações do produto ${produtoId}`);
        }

        return response.json();
    }

    async create(data: CreateMovimentacaoInput): Promise<EstoqueMovimentacao> {
        const response = await fetch(this.baseUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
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