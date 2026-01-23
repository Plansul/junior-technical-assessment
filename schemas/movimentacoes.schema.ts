import * as z from "zod";

export const createMovimentacaoSchema = z.object({
    produto_id: z.string().min(1, "Produto é obrigatório"),
    tipo: z.enum(["entrada", "saida"] as const),
    quantidade: z.coerce
        .number()
        .min(1, "Quantidade deve ser maior que 0")
        .int("Quantidade deve ser um número inteiro"),
    observacao: z.string().optional(),
});

export type CreateMovimentacaoSchema = z.infer<typeof createMovimentacaoSchema>;
