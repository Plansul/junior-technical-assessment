import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as z from "zod";

// 1. Zod Schema para Registrar Movimentação
export const registrarMovimentacaoSchema = z.object({
  produto_id: z.string().min(1, "Produto é obrigatório"),
  quantidade: z.coerce.number().int().min(1, "Quantidade deve ser pelo menos 1"),
  tipo: z.enum(["entrada", "saida"]),
  motivo: z.string().optional(),
});

// 2. Types
export type Estoque = {
  id: string;
  produto_id: string;
  quantidade: number;
  atualizado_em: string;
  produtos?: {
    nome: string;
    sku: string;
  };
};

export type Movimentacao = {
  id: string;
  produto_id: string;
  quantidade: number;
  tipo: "entrada" | "saida";
  criado_em: string;
  produtos?: {
    nome: string;
  };
};

export type RegistrarMovimentacaoPayload = z.infer<typeof registrarMovimentacaoSchema>;

// 3. API Functions
const fetchEstoque = async (): Promise<Estoque[]> => {
  const response = await fetch("/api/estoque");
  if (!response.ok) throw new Error("Falha ao carregar estado do estoque");
  return response.json();
};

const fetchMovimentacoes = async (): Promise<Movimentacao[]> => {
  const response = await fetch("/api/estoque/movimentacoes");
  if (!response.ok) throw new Error("Falha ao carregar histórico");
  return response.json();
};

const registrarMovimentacao = async (payload: RegistrarMovimentacaoPayload): Promise<Movimentacao> => {
  const response = await fetch("/api/estoque/movimentacoes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.error || "Erro ao registrar movimentação");
  }
  return response.json();
};

// 4. React Query Hooks
export const useEstoque = () => {
  return useQuery<Estoque[], Error>({
    queryKey: ["estoque"],
    queryFn: fetchEstoque,
  });
};

export const useMovimentacoes = () => {
  return useQuery<Movimentacao[], Error>({
    queryKey: ["movimentacoes"],
    queryFn: fetchMovimentacoes,
  });
};

export const useRegistrarMovimentacao = () => {
  const queryClient = useQueryClient();
  return useMutation<Movimentacao, Error, RegistrarMovimentacaoPayload>({
    mutationFn: registrarMovimentacao,
    onSuccess: () => {
      // Invalida todas as queries relacionadas para atualizar a UI automaticamente
      queryClient.invalidateQueries({ queryKey: ["estoque"] });
      queryClient.invalidateQueries({ queryKey: ["movimentacoes"] });
      queryClient.invalidateQueries({ queryKey: ["produtos"] });
    },
  });
};