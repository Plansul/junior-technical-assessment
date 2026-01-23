"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CategoriasView } from "@/components/views/categorias-view";
import { EstoqueView } from "@/components/views/estoque-view";
import { MovimentacoesView } from "@/components/views/movimentacoes-view";
import { ProdutosView } from "@/components/views/produtos-view";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <div className="w-full font-mono text-sm lg:flex">
        <h1 className="text-4xl font-bold mb-8">Gestão de Estoque</h1>
      </div>

      <Tabs defaultValue="categorias" className="w-full">
        <TabsList className="flex w-full">
          <TabsTrigger className="cursor-pointer" value="categorias">Categorias</TabsTrigger>
          <TabsTrigger className="cursor-pointer" value="produtos">Produtos</TabsTrigger>
          <TabsTrigger className="cursor-pointer" value="estoque">Estado do Estoque</TabsTrigger>
          <TabsTrigger className="cursor-pointer" value="movimentacoes">Histórico de Movimentações</TabsTrigger>
        </TabsList>

        <TabsContent value="categorias">
          <CategoriasView />
        </TabsContent>

        <TabsContent value="produtos">
          <ProdutosView />
        </TabsContent>

        <TabsContent value="estoque">
          <EstoqueView />
        </TabsContent>

        <TabsContent value="movimentacoes">
          <MovimentacoesView />
        </TabsContent>
      </Tabs>
    </main>
  );
}