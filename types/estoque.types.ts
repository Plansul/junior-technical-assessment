export type EstoqueItem = {
  id: string;
  produto_id: string;
  nome: string;
  sku: string;
  estoque: number;
  estoque_minimo: number | null;
};

export type EstoqueItemDetalhado = EstoqueItem & {
  atualizado_em: string;
  produto?: {
    id: string;
    nome: string;
    sku: string;
    categoria_id?: string;
    marca?: string;
  };
};