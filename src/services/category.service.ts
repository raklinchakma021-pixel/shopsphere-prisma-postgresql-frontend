import { apiFetch } from "@/src/lib/api";

export interface Category {
  id: string;
  name: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface CategoriesResponse {
  success: boolean;
  message: string;
  data: Category[];
}

interface CategoryResponse {
  success: boolean;
  message: string;
  data: Category;
}

export async function getCategories() {
  return apiFetch<CategoriesResponse>("/categories");
}

export async function getCategoryById(id: string) {
  return apiFetch<CategoryResponse>(`/categories/${id}`);
}

export async function createCategory(category: {
  name: string;
  description?: string;
}) {
  const token = localStorage.getItem("accessToken");

  return apiFetch<CategoryResponse>("/categories", {
    method: "POST",
    token: token ?? undefined,
    body: JSON.stringify(category),
  });
}

export async function updateCategory(
  id: string,
  category: {
    name?: string;
    description?: string;
  }
) {
  const token = localStorage.getItem("accessToken");

  return apiFetch<CategoryResponse>(`/categories/${id}`, {
    method: "PATCH",
    token: token ?? undefined,
    body: JSON.stringify(category),
  });
}

export async function deleteCategory(id: string) {
  const token = localStorage.getItem("accessToken");

  return apiFetch<{
    success: boolean;
    message: string;
  }>(`/categories/${id}`, {
    method: "DELETE",
    token: token ?? undefined,
  });
}
