import { apiFetch } from "@/src/lib/api";

export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  stock: number;
  status: "ACTIVE" | "INACTIVE" | "OUT_OF_STOCK";
  categoryId: string;
  createdAt?: string;
  updatedAt?: string;
}

interface ProductsResponse {
  success: boolean;
  message: string;
  data: Product[];
}

interface ProductResponse {
  success: boolean;
  message: string;
  data: Product;
}

export async function getProducts() {
  return apiFetch<ProductsResponse>("/products");
}

export async function getProductById(id: string) {
  return apiFetch<ProductResponse>(`/products/${id}`);
}

export async function createProduct(
  product: Omit<Product, "id" | "createdAt" | "updatedAt">
) {
  const token = localStorage.getItem("accessToken");

  return apiFetch<ProductResponse>("/products", {
    method: "POST",
    token: token ?? undefined,
    body: JSON.stringify(product),
  });
}

export async function updateProduct(id: string, product: Partial<Product>) {
  const token = localStorage.getItem("accessToken");

  return apiFetch<ProductResponse>(`/products/${id}`, {
    method: "PATCH",
    token: token ?? undefined,
    body: JSON.stringify(product),
  });
}

export async function deleteProduct(id: string) {
  const token = localStorage.getItem("accessToken");

  return apiFetch<{
    success: boolean;
    message: string;
  }>(`/products/${id}`, {
    method: "DELETE",
    token: token ?? undefined,
  });
}
