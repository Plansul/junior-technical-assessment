"use client";

import { useEstoque } from "@/hooks/use-estoque";
import { DataTable } from "@/components/custom/data-table";
import { estoqueColumns } from "./estoque-columns";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Package, AlertTriangle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

export function EstoqueTable() {
  const { data, isLoading, error } = useEstoque();

  const stats = data
    ? {
      total: data.length,
      esgotados: data.filter((item) => item.estoque === 0).length,
      baixos: data.filter(
        (item) =>
          item.estoque > 0 &&
          item.estoque_minimo !== null &&
          item.estoque < item.estoque_minimo
      ).length,
    }
    : null;

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
          <p className="text-sm text-muted-foreground">Carregando estoque...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTriangle className="h-4 w-4" />
        <AlertDescription>
          Erro ao carregar estoque: {error.message}
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-6">
      {stats && (stats.esgotados > 0 || stats.baixos > 0) && (
        <div className="grid gap-4 md:grid-cols-2">
          {stats.esgotados > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-red-600">
                  Produtos Esgotados
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-red-600">
                  {stats.esgotados}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Necessita reposição urgente
                </p>
              </CardContent>
            </Card>
          )}

          {stats.baixos > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-orange-600">
                  Estoque Baixo
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">
                  {stats.baixos}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Abaixo do estoque mínimo
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            Estado do Estoque
          </CardTitle>
          <CardDescription>
            Visualize e gerencie o estoque de todos os produtos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable columns={estoqueColumns} data={data ?? []} />
        </CardContent>
      </Card>
    </div>
  );
}