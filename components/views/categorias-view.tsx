"use client";

import { useState } from "react";
import { useCategories, Categoria } from "@/hooks/use-categorias";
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
import { categoriaColumns } from "@/components/categorias/categoria-columns";
import { AddCategoryModal } from "@/components/categorias/categoria-add-modal";
import { EditCategoryModal } from "@/components/categorias/categoria-edit-modal";
import { DeleteCategoryDialog } from "@/components/categorias/categoria-delete-dialog";

export function CategoriasView() {
  const [search, setSearch] = useState("");
  const [ordem, setOrdem] = useState("desc"); 

  const { data: categories, isLoading, isError, error } = useCategories({ search, ordem });

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Categoria | null>(null);
  const [categoryIdToDelete, setCategoryIdToDelete] = useState<string | null>(null);

  const handleEdit = (id: string) => {
    const categoryToEdit = categories?.find((cat) => cat.id === id);
    if (categoryToEdit) {
      setSelectedCategory(categoryToEdit);
      setIsEditModalOpen(true);
    }
  };

  const handleDelete = (id: string) => {
    setCategoryIdToDelete(id);
    setIsDeleteModalOpen(true);
  };

  if (isError) {
    return (
      <div className="p-4 text-red-500 bg-red-50 rounded-md border border-red-200">
        Erro: {error?.message || "Falha ao carregar categorias."}
      </div>
    );
  }

  return (
    <>
      <DataTable
        columns={categoriaColumns}
        data={categories || []}
        onEdit={handleEdit}
        onDelete={handleDelete}
        isLoading={isLoading}
       
        searchComponent={
          <Input
            placeholder="Buscar categorias por nome..."
            className="max-w-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        }

        filterComponent={
          <Select value={ordem} onValueChange={setOrdem}>
            <SelectTrigger className="w-[200px]">
              <SelectValue placeholder="Ordenar por..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="desc">Mais recentes primeiro</SelectItem>
              <SelectItem value="asc">Mais antigas primeiro</SelectItem>
            </SelectContent>
          </Select>
        }
        actionButtons={[
          <Button
            key="new-category"
            className="cursor-pointer"
            onClick={() => setIsAddModalOpen(true)}
          >
            Nova Categoria
          </Button>,
        ]}
      />

      <AddCategoryModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
      />

      <EditCategoryModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedCategory(null);
        }}
        category={selectedCategory}
      />

      <DeleteCategoryDialog
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setCategoryIdToDelete(null);
        }}
        categoryId={categoryIdToDelete}
      />
    </>
  );
}