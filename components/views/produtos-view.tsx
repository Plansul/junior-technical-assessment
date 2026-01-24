"use client";

import { useState } from "react";
import { useProdutos } from "@/hooks/use-produtos";
import { useCategories } from "@/hooks/use-categorias"; // Importamos para listar as categorias no filtro
import { DataTable } from "@/components/custom/data-table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { produtoColumns } from "@/components/produtos/produto-columns";
import { AddProductModal } from "@/components/produtos/produto-add-modal";
import { EditProductModal } from "@/components/produtos/produto-edit-modal";
import { DeleteProductDialog } from "@/components/produtos/produto-delete-dialog";
import { Produto } from "@/hooks/use-produtos";

export function ProdutosView() {
  const [search, setSearch] = useState("");
  const [filterEstoque, setFilterEstoque] = useState("todos");
  const [categoriaId, setCategoriaId] = useState("all");
  const [ordem, setOrdem] = useState("desc");

  const { data: categories } = useCategories(); 
  const { data: produtos, isLoading, isError, error } = useProdutos({ 
    search, 
    filterEstoque,
    categoriaId,
    ordem 
  });

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  const [selectedProduct, setSelectedProduct] = useState<Produto | null>(null);
  const [productIdToDelete, setProductIdToDelete] = useState<string | null>(null);

  const handleEdit = (id: string) => {
    const productToEdit = produtos?.find((prod) => prod.id === id);
    if (productToEdit) {
      setSelectedProduct(productToEdit);
      setIsEditModalOpen(true);
    }
  };

  const handleDelete = (id: string) => {
    setProductIdToDelete(id);
    setIsDeleteModalOpen(true);
  };

  if (isError) {
    return (
      <div className="p-4 text-red-500 bg-red-50 border border-red-200 rounded-md">
        Erro ao carregar produtos: {error?.message || "Tente novamente mais tarde."}
      </div>
    );
  }

  return (
    <>
      <DataTable
        columns={produtoColumns}
        data={produtos || []}
        onEdit={handleEdit}
        onDelete={handleDelete}
        isLoading={isLoading}
        // Input de Busca (Nome, SKU ou Marca)
        searchComponent={
          <Input 
            placeholder="Buscar nome, SKU ou marca..." 
            className="max-w-xs" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        }
        // Conjunto de Filtros
        filterComponent={
          <div className="flex flex-wrap gap-2">
            {/* Filtro de Categoria Dinâmico */}
            <Select value={categoriaId} onValueChange={setCategoriaId}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas Categorias</SelectItem>
                {categories?.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    {cat.nome}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Filtro de Estoque Crítico */}
            <Select value={filterEstoque} onValueChange={setFilterEstoque}>
              <SelectTrigger className="w-[166px]">
                <SelectValue placeholder="Estoque" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="todos">Estado do estoque</SelectItem>
                <SelectItem value="baixo">⚠️ Estoque Baixo</SelectItem>
              </SelectContent>
            </Select>

            {/* Ordenação por Data */}
            <Select value={ordem} onValueChange={setOrdem}>
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Ordenar" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="desc">Mais recentes</SelectItem>
                <SelectItem value="asc">Mais antigos</SelectItem>
              </SelectContent>
            </Select>
          </div>
        }
        actionButtons={[
          <Button key="new-product" onClick={() => setIsAddModalOpen(true)}>
            Novo Produto
          </Button>,
        ]}
      />

      <AddProductModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />

      <EditProductModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedProduct(null);
        }}
        product={selectedProduct}
      />

      <DeleteProductDialog
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setProductIdToDelete(null);
        }}
        productId={productIdToDelete}
      />
    </>
  );
}