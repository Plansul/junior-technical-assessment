"use client";

import { useState } from "react";
import { useMovimentacoes } from "@/hooks/use-movimentacoes";
import { DataTable } from "@/components/custom/data-table";
import { movimentacoesColumns } from "./movimentacoes-columns";
import { AddMovimentacaoModal } from "./add-movimentacao-modal";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Plus, ClipboardList, AlertTriangle } from "lucide-react";

export function MovimentacoesTable() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const { data, isLoading, error } = useMovimentacoes();

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
          <p className="text-sm text-muted-foreground">
            Carregando movimentações...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          Erro ao carregar movimentações: {error.message}
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <ClipboardList className="h-5 w-5" />
                Histórico de Movimentações
              </CardTitle>
              <CardDescription className="mt-1.5">
                Registro de todas as entradas e saídas de produtos
              </CardDescription>
            </div>
            <Button onClick={() => setIsAddModalOpen(true)}>
              <Plus className="mr-2 h-4 w-4" />
              Nova Movimentação
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <DataTable columns={movimentacoesColumns} data={data ?? []} />
        </CardContent>
      </Card>

      <AddMovimentacaoModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />
    </div>
  );
}