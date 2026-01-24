import { estoque } from "@/generated/prisma/client";
import * as repository from "@/repositories/estoque.repository";

export const getAllEstoque = async (): Promise<estoque[]> => {
  return repository.findAll();
};
