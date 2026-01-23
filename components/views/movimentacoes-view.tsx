"use client";

import { useMovimentacoes } from "@/hooks/use-estoque";
import { DataTable } from "@/components/custom/data-table";
import { ColumnDef } from "@tanstack/react-table";
import { Movimentacao } from "@/hooks/use-estoque";

const columns: ColumnDef<Movimentacao>[] = [
  { 
    accessorKey: "criado_em", 
    header: "Data",
    cell: ({ row }) => new Date(row.original.criado_em).toLocaleString('pt-BR')
  },
  { accessorKey: "produto.nome", header: "Produto" },
  { 
    accessorKey: "tipo", 
    header: "Operação",
    cell: ({ row }) => (
      <span className={row.original.tipo === 'entrada' ? "text-green-600 font-medium" : "text-red-600 font-medium"}>
        {row.original.tipo.toUpperCase()}
      </span>
    )
  },
  { accessorKey: "quantidade", header: "Qtd" }
];

export function MovimentacoesView() {
  const { data: movs, isLoading } = useMovimentacoes();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Histórico</h2>
      <DataTable columns={columns} data={movs || []} isLoading={isLoading} />
    </div>
  );
}