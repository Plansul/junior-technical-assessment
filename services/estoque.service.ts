import { EstoqueItem } from "@/types/estoque.types";

class EstoqueService {
    private readonly baseUrl = "/api/estoque";

    async getAll(filters?: { search?: string; status?: string }): Promise<EstoqueItem[]> {
        const params = new URLSearchParams();
        if (filters?.search) params.append("search", filters.search);
        if (filters?.status) params.append("status", filters.status);

        const response = await fetch(`${this.baseUrl}?${params.toString()}`);
        if (!response.ok) throw new Error("Erro ao buscar estoque");

        return response.json();
    }

    async getById(id: string): Promise<EstoqueItem> {
        const response = await fetch(`${this.baseUrl}/${id}`);

        if (!response.ok) {
            throw new Error(`Erro ao buscar estoque do produto ${id}`);
        }
        return response.json();
    }
}

export const estoqueService = new EstoqueService();