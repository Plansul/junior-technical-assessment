"use client";

import { useState } from "react";
import { useMovimentacoes } from "@/hooks/use-movimentacoes";
import { DataTable } from "@/components/custom/data-table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AddMovimentacaoModal, movimentacoesColumns } from "../estoque-movimentacoes";

export function MovimentacoesView() {
    const { data, isLoading, isError, error } = useMovimentacoes();
    const [isModalOpen, setIsModalOpen] = useState(false);

    if (isError) {
        return (
            <div className="text-red-500">
                {error?.message || "Erro ao carregar movimentações"}
            </div>
        );
    }

    return (
        <>
            <DataTable
                columns={movimentacoesColumns}
                data={data || []}
                isLoading={isLoading}
                searchComponent={
                    <Input
                        placeholder="Buscar movimentações..."
                        className="max-w-sm"
                    />
                }
                actionButtons={[
                    <Button
                        key="new-movimentacao"
                        onClick={() => setIsModalOpen(true)}
                    >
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
