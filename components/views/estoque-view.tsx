"use client";

import { useEstoque } from "@/hooks/use-estoque";
import { DataTable } from "@/components/custom/data-table";
import { Input } from "@/components/ui/input";
import { estoqueColumns } from "@/components/estoque/estoque-columns";

export function EstoqueView() {
    const { data, isLoading, isError, error } = useEstoque();

    if (isError) {
        return (
            <div className="text-red-500">
                {error?.message || "Erro ao carregar o estoque"}
            </div>
        );
    }

    return (
        <DataTable
            columns={estoqueColumns}
            data={data || []}
            isLoading={isLoading}
            searchComponent={
                <Input
                    placeholder="Buscar produto..."
                    className="max-w-sm"
                />
            }
        />
    );
}
