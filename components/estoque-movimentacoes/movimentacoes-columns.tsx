"use client";

import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import { EstoqueMovimentacao } from "@/types/movimentacoes.types";
import { Badge } from "@/components/ui/badge";
import { ArrowDownCircle, ArrowUpCircle } from "lucide-react";

export const movimentacoesColumns: ColumnDef<EstoqueMovimentacao>[] = [
  {
    accessorKey: "id",
    header: "ID",
    cell: ({ row }) => (
      <div className="font-mono text-xs text-muted-foreground">
        #{row.getValue("id")}
      </div>
    ),
  },
  {
    accessorKey: "produto.nome",
    header: "Produto",
    cell: ({ row }) => {
      const produto = row.original.produto;
      return (
        <div>
          <div className="font-medium">{produto?.nome || "N/A"}</div>
          <div className="text-sm text-muted-foreground">{produto?.sku}</div>
        </div>
      );
    },
  },
  {
    accessorKey: "tipo",
    header: "Tipo",
    cell: ({ row }) => {
      const tipo = row.getValue("tipo") as string;
      const isEntrada = tipo === "entrada";

      return (
        <Badge
          variant={isEntrada ? "default" : "destructive"}
          className="flex items-center gap-1 w-fit"
        >
          {isEntrada ? (
            <ArrowUpCircle className="h-3 w-3" />
          ) : (
            <ArrowDownCircle className="h-3 w-3" />
          )}
          {isEntrada ? "Entrada" : "Saída"}
        </Badge>
      );
    },
  },
  {
    accessorKey: "quantidade",
    header: "Quantidade",
    cell: ({ row }) => {
      const tipo = row.original.tipo;
      const quantidade = row.getValue<number>("quantidade");
      const isEntrada = tipo === "entrada";

      return (
        <div
          className={`font-semibold ${
            isEntrada ? "text-green-600" : "text-red-600"
          }`}
        >
          {isEntrada ? "+" : "-"}
          {quantidade}
        </div>
      );
    },
  },
  {
    accessorKey: "criado_em",
    header: "Data",
    cell: ({ row }) => {
      const date = new Date(row.getValue("criado_em"));
      return (
        <div className="text-sm">
          <div>{format(date, "dd/MM/yyyy", { locale: ptBR })}</div>
          <div className="text-xs text-muted-foreground">
            {format(date, "HH:mm", { locale: ptBR })}
          </div>
        </div>
      );
    },
  },
];