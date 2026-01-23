export type TipoMovimentacao = "entrada" | "saida";

export type EstoqueMovimentacao = {
    id: string;
    produto_id: string;
    tipo: TipoMovimentacao;
    quantidade: number;
    criado_em: string;
    produto?: {
        id: string;
        nome: string;
        sku: string;
    };
};

export type CreateMovimentacaoInput = {
    produto_id: string;
    tipo: TipoMovimentacao;
    quantidade: number;
};