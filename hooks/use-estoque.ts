import { useQuery } from "@tanstack/react-query";

// Types
export type Estoque = {
  id: string;
  produto_id: string;
  quantidade: number;
  atualizado_em: string;
  produtos: {
    id: string;
    sku: string;
    nome: string;
    estoque_minimo: number | null;
    categorias: {
      id: string;
      nome: string;
    } | null;
  };
};

// API Functions
const fetchEstoque = async (): Promise<Estoque[]> => {
  const response = await fetch("/api/estoque");
  if (!response.ok) {
    throw new Error("Failed to fetch estoque");
  }
  return response.json();
};

// React Query Hooks
export const useEstoque = () => {
  return useQuery<Estoque[], Error>({
    queryKey: ["estoque"],
    queryFn: fetchEstoque,
  });
};
