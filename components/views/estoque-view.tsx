"use client";

import { useState, useMemo } from "react";
import { useEstoque, Estoque } from "@/hooks/use-estoque";
import { DataTable } from "@/components/custom/data-table";
import { EstoqueMovimentacaoModal } from "@/components/estoque/estoque-movimentacao-modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";
import { ColumnDef } from "@tanstack/react-table";

const estoqueColumns: ColumnDef<Estoque>[] = [
  { accessorKey: "produtos.sku", header: "SKU" },
  { accessorKey: "produtos.nome", header: "Produto" },
  { 
    accessorKey: "quantidade", 
    header: "Saldo Atual",
    cell: ({ row }) => (
      <span className={Number(row.original.quantidade) <= 0 ? "text-red-500 font-bold" : ""}>
        {row.original.quantidade}
      </span>
    )
  },
  { 
    accessorKey: "atualizado_em", 
    header: "Última Atualização",
    cell: ({ row }) => row.original.atualizado_em ? new Date(row.original.atualizado_em).toLocaleString('pt-BR') : "-"
  },
];

export function EstoqueView() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { data: estoque, isLoading } = useEstoque();

  const filteredData = useMemo(() => {
    if (!estoque) return [];
    return estoque.filter((item) => {
      const search = searchTerm.toLowerCase();
      return (
        item.produtos?.nome.toLowerCase().includes(search) ||
        item.produtos?.sku.toLowerCase().includes(search)
      );
    });
  }, [estoque, searchTerm]);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Estado do Estoque</h2>
          <p className="text-sm text-muted-foreground">Saldo consolidado de produtos.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" /> Nova Movimentação
        </Button>
      </div>
      
      <DataTable 
        columns={estoqueColumns} 
        data={filteredData} 
        isLoading={isLoading}
        searchComponent={
          <Input 
            placeholder="Buscar por produto ou SKU..." 
            className="max-w-sm" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        }
      />
      
      <EstoqueMovimentacaoModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}