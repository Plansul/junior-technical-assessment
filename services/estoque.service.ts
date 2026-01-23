import { EstoqueItem } from "@/types/estoque.types";

class EstoqueService {
    private readonly baseUrl = "/api/estoque";

    async getAll(): Promise<EstoqueItem[]> {
        const response = await fetch(this.baseUrl);

        if (!response.ok) {
            throw new Error("Erro ao buscar estoque");
        }
        const data = await response.json();
        return data.map((item: any) => ({
            id: item.id,
            produto_id: item.id,
            nome: item.nome,
            sku: item.sku,
            estoque: item.estoque,
            estoque_minimo: item.estoque_minimo,
        }));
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