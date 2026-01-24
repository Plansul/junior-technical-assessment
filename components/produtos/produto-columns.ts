"use client";

import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import { Produto } from "@/hooks/use-produtos";

export const produtoColumns: ColumnDef<Produto>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "sku",
    header: "SKU",
  },
  {
    accessorKey: "nome",
    header: "Nome",
  },
  {
    accessorKey: "categorias.nome",
    header: "Categoria",
    cell: ({ row }) => {
      const category = row.original.categorias;
      return category ? category.nome : "Sem Categoria";
    },
  },
  {
    accessorKey: "estoque_minimo",
    header: "Estoque Mínimo",
  },
  {
    accessorKey: "marca",
    header: "Marca",
    cell: ({ row }) => row.getValue("marca") || "Genérico",
  },
  {
    accessorKey: "criado_em",
    header: "Criado Em",
    cell: ({ row }) => {
      const dateStr = row.getValue("criado_em");
      if (!dateStr) return "-";
      const date = new Date(dateStr as string);
      return format(date, "dd/MM/yyyy HH:mm");
    },
  },
];