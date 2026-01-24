"use client";

import { useState } from "react";
import { useEstoque } from "@/hooks/use-estoque";
import { DataTable } from "@/components/custom/data-table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { estoqueColumns } from "@/components/estoque/estoque-columns";

export function EstoqueView() {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState("all");

    const { data, isLoading, isError, error } = useEstoque({
        search,
        status: status === "all" ? undefined : status
    });

    if (isError) return <div className="text-red-500">{error?.message}</div>;

    return (
        <DataTable
            columns={estoqueColumns}
            data={data || []}
            isLoading={isLoading}
            searchComponent={
                <Input
                    placeholder="Buscar produto ou SKU..."
                    className="max-w-sm"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            }
            filterComponent={
                <Select value={status} onValueChange={setStatus}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">Todos os Status</SelectItem>
                        <SelectItem value="ok">✅ Estoque OK</SelectItem>
                        <SelectItem value="critico">⚠️ Nível Crítico</SelectItem>
                        <SelectItem value="esgotado">🚫 Esgotado</SelectItem>
                    </SelectContent>
                </Select>
            }
        />
    );
}