"use client";

import { ColumnDef } from "@tanstack/react-table";
import { EstoqueItem } from "@/types/estoque.types";
import { Badge } from "@/components/ui/badge";

export const estoqueColumns: ColumnDef<EstoqueItem>[] = [
  {
    accessorKey: "nome",
    header: "Produto",
    cell: ({ row }) => (
      <div className="font-medium">{row.getValue("nome")}</div>
    ),
  },
  {
    accessorKey: "sku",
    header: "SKU",
    cell: ({ row }) => (
      <div className="text-sm text-muted-foreground">
        {row.getValue("sku")}
      </div>
    ),
  },
  {
    accessorKey: "estoque",
    header: "Quantidade",
    cell: ({ row }) => {
      const estoque = row.getValue<number>("estoque");
      const minimo = row.original.estoque_minimo ?? 0;
      const isLow = estoque < minimo;
      const isEmpty = estoque === 0;

      if (isEmpty) {
        return (
          <Badge variant="destructive" className="font-semibold">
            Esgotado
          </Badge>
        );
      }

      if (isLow) {
        return (
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="border-orange-500 text-orange-600">
              Estoque baixo
            </Badge>
            <span className="font-semibold text-orange-600">{estoque}</span>
          </div>
        );
      }

      return <span className="font-semibold">{estoque}</span>;
    },
  },
  {
    accessorKey: "estoque_minimo",
    header: "Estoque Mínimo",
    cell: ({ row }) => {
      const minimo = row.getValue<number | null>("estoque_minimo");
      return (
        <div className="text-sm text-muted-foreground">
          {minimo ?? "Não definido"}
        </div>
      );
    },
  },
];