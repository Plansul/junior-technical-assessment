"use client";

import { useState, useMemo } from "react";
import { useMovimentacoes, Movimentacao } from "@/hooks/use-estoque";
import { DataTable } from "@/components/custom/data-table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ColumnDef } from "@tanstack/react-table";

const columns: ColumnDef<Movimentacao>[] = [
  { 
    accessorKey: "criado_em", 
    header: "Data",
    cell: ({ row }) => new Date(row.original.criado_em).toLocaleString('pt-BR')
  },
  { accessorKey: "produtos.nome", header: "Produto" },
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
  const [searchTerm, setSearchTerm] = useState("");
  const [tipoFiltro, setTipoFiltro] = useState<string>("todos");
  const { data: movs, isLoading } = useMovimentacoes();

  const filteredMovs = useMemo(() => {
    if (!movs) return [];
    return movs.filter((m) => {
      const matchesSearch = m.produtos?.nome.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesTipo = tipoFiltro === "todos" ? true : m.tipo === tipoFiltro;
      return matchesSearch && matchesTipo;
    });
  }, [movs, searchTerm, tipoFiltro]);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-end gap-4">
        <div className="flex-1">
          <h2 className="text-2xl font-bold">Histórico</h2>
          <p className="text-sm text-muted-foreground">Registro de todas as movimentações.</p>
        </div>
        <div className="flex gap-2">
          <Input 
            placeholder="Filtrar por produto..." 
            className="w-64" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <Select value={tipoFiltro} onValueChange={setTipoFiltro}>
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="Tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="todos">Todos</SelectItem>
              <SelectItem value="entrada">Entrada</SelectItem>
              <SelectItem value="saida">Saída</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <DataTable columns={columns} data={filteredMovs} isLoading={isLoading} />
    </div>
  );
}