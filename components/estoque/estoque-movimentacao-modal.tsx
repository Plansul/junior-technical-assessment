"use client";

import * as z from "zod";
import { useRegistrarMovimentacao, registrarMovimentacaoSchema } from "@/hooks/use-estoque";
import { useProdutos } from "@/hooks/use-produtos";
import { BaseModal } from "@/components/custom/base-modal";
import { DynamicForm } from "@/components/custom/dynamic-form";
import { toast } from "sonner";

export function EstoqueMovimentacaoModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  const { data: produtos } = useProdutos();
  const mutation = useRegistrarMovimentacao();

  const produtoOptions = produtos?.map((p) => ({
    label: p.nome,
    value: p.id,
  })) || [];

  const formFields = [
    {
      name: "produto_id" as const,
      label: "Produto",
      placeholder: "Selecione um produto",
      component: "select" as const,
      options: produtoOptions,
    },
    {
      name: "tipo" as const,
      label: "Tipo de Operação",
      component: "select" as const,
      options: [
        { label: "Entrada", value: "entrada" },
        { label: "Saída", value: "saida" },
      ],
    },
    {
      name: "quantidade" as const,
      label: "Quantidade",
      placeholder: "0",
      type: "number",
      component: "input" as const,
    },
  ];

  const handleSubmit = (data: z.infer<typeof registrarMovimentacaoSchema>) => {
    mutation.mutate(data, {
      onSuccess: () => {
        toast.success("Movimentação registrada com sucesso!");
        onClose();
      },
      onError: (error) => {
        toast.error(`Erro ao registrar: ${error.message}`);
      },
    });
  };

  return (
    <BaseModal
      title="Registrar Movimentação"
      description="Lance entradas ou saídas para atualizar o estoque."
      isOpen={isOpen}
      onClose={onClose}
    >
      <DynamicForm
        schema={registrarMovimentacaoSchema}
        onSubmit={handleSubmit}
        fields={formFields}
        defaultValues={{
          produto_id: "",
          tipo: "entrada",
          quantidade: 1,
        }}
        submitButtonText="Registrar"
        isSubmitting={mutation.isPending}
      />
    </BaseModal>
  );
}