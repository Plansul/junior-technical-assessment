"use client";

import { useState } from "react";
import { useMovimentacoes } from "@/hooks/use-movimentacoes";
import { DataTable } from "@/components/custom/data-table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AddMovimentacaoModal, movimentacoesColumns } from "../estoque-movimentacoes";

export function MovimentacoesView() {
    const [search, setSearch] = useState("");
    const [tipo, setTipo] = useState("all");
    const [statusEstoque, setStatusEstoque] = useState("all");
    const [ordem, setOrdem] = useState("desc");
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { data, isLoading } = useMovimentacoes({
        search,
        tipo: tipo === "all" ? undefined : tipo,
        statusEstoque: statusEstoque === "all" ? undefined : statusEstoque,
        ordem 
    });

    return (
        <>
            <DataTable
                columns={movimentacoesColumns}
                data={data || []}
                isLoading={isLoading}
                searchComponent={
                    <Input
                        placeholder="Buscar por produto ou SKU..."
                        className="max-w-xs"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                }
                filterComponent={
                    <div className="flex gap-2">
                        {/* Filtro de Tipo */}
                        <Select value={tipo} onValueChange={setTipo}>
                            <SelectTrigger className="w-[130px]">
                                <SelectValue placeholder="Tipo" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Todos Tipos</SelectItem>
                                <SelectItem value="entrada">Entrada</SelectItem>
                                <SelectItem value="saida">Saída</SelectItem>
                            </SelectContent>
                        </Select>

                        {/* Filtro de Status de Estoque */}
                        {/* <Select value={statusEstoque} onValueChange={setStatusEstoque}>
                            <SelectTrigger className="w-[160px]">
                                <SelectValue placeholder="Status Produto" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Todos Status</SelectItem>
                                <SelectItem value="critico">🔴 Esgotado</SelectItem>
                                <SelectItem value="baixo">⚠️ Estoque Baixo</SelectItem>
                                <SelectItem value="ok">✅ Estoque OK</SelectItem>
                            </SelectContent>
                        </Select> */}

                        {/* Filtro de Data (Ordenação) */}
                        <Select value={ordem} onValueChange={setOrdem}>
                            <SelectTrigger className="w-[150px]">
                                <SelectValue placeholder="Data" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="desc">Mais Recentes</SelectItem>
                                <SelectItem value="asc">Mais Antigos</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                }
                actionButtons={[
                    <Button key="new-movimentacao" onClick={() => setIsModalOpen(true)}>
                        Nova Movimentação
                    </Button>,
                ]}
            />

            <AddMovimentacaoModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    );
}