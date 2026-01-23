"use client";

import { useCreateMovimentacao } from "@/hooks/use-movimentacoes";
import { useProdutos } from "@/hooks/use-produtos";
import { BaseModal } from "@/components/custom/base-modal";
import { DynamicForm } from "@/components/custom/dynamic-form";
import { toast } from "sonner";
import { CreateMovimentacaoInput } from "@/types/movimentacoes.types";
import { createMovimentacaoSchema } from "@/schemas/movimentacoes.schema";
import z from "zod";

interface AddMovimentacaoModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function AddMovimentacaoModal({
    isOpen,
    onClose,
}: AddMovimentacaoModalProps) {
    const createMovimentacaoMutation = useCreateMovimentacao();
    const { data: produtos, isLoading: isLoadingProdutos } = useProdutos();
    type MovimentacaoFormValues = z.infer<typeof createMovimentacaoSchema>;

    const formFields: Array<{
        name: keyof MovimentacaoFormValues;
        label: string;
        placeholder?: string;
        type?: string;
        options?: { label: string; value: string }[];
        component: "input" | "select";
    }> = [
            {
                name: "produto_id",
                label: "Produto",
                placeholder: "Selecione um produto",
                component: "select",
                options:
                    produtos?.map((p) => ({
                        label: `${p.nome} (${p.sku})`,
                        value: p.id,
                    })) || [],
            },
            {
                name: "tipo",
                label: "Tipo de Movimentação",
                placeholder: "Selecione o tipo",
                component: "select",
                options: [
                    { label: "Entrada", value: "entrada" },
                    { label: "Saída", value: "saida" },
                ],
            },
            {
                name: "quantidade",
                label: "Quantidade",
                placeholder: "Digite a quantidade",
                component: "input",
                type: "number",
            }
        ];

    const handleSubmit = (data: CreateMovimentacaoInput) => {
        createMovimentacaoMutation.mutate(data, {
            onSuccess: () => {
                toast.success("Movimentação registrada com sucesso!");
                onClose();
            },
            onError: (error) => {
                toast.error(`Erro ao registrar movimentação: ${error.message}`);
            },
        });
    };

    if (isLoadingProdutos) {
        return (
            <BaseModal
                title="Nova Movimentação de Estoque"
                description="Carregando produtos..."
                isOpen={isOpen}
                onClose={onClose}
            >
                <div className="flex justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
                </div>
            </BaseModal>
        );
    }

    return (
        <BaseModal
            title="Nova Movimentação de Estoque"
            description="Registre uma entrada ou saída de produtos no estoque."
            isOpen={isOpen}
            onClose={onClose}
        >
            <DynamicForm
                schema={createMovimentacaoSchema}
                onSubmit={handleSubmit}
                defaultValues={{
                    produto_id: "",
                    tipo: "entrada",
                    quantidade: 1,
                }}
                fields={formFields}
                submitButtonText="Registrar Movimentação"
                isSubmitting={createMovimentacaoMutation.isPending}
            />
        </BaseModal>
    );
}