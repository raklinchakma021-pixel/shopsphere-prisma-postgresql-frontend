"use client";

import { useEffect, useState } from "react";
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
  Product,
} from "@/src/services/product.service";

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [categoryId, setCategoryId] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);

  async function loadProducts() {
    try {
      setLoading(true);
      setError("");

      const result = await getProducts();

      setProducts(result.data);
    } catch (error) {
      setError(
        error instanceof Error ? error.message : "Failed to load products"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function resetForm() {
    setName("");
    setDescription("");
    setPrice("");
    setStock("");
    setCategoryId("");
    setEditingId(null);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    try {
      setError("");

      const productData = {
        name,
        description,
        price: Number(price),
        stock: Number(stock),
        categoryId,
        status: "ACTIVE" as const,
      };

      if (editingId) {
        await updateProduct(editingId, productData);
      } else {
        await createProduct(productData);
      }

      resetForm();
      await loadProducts();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Something went wrong");
    }
  }

  function handleEdit(product: Product) {
    setEditingId(product.id);
    setName(product.name);
    setDescription(product.description || "");
    setPrice(String(product.price));
    setStock(String(product.stock));
    setCategoryId(product.categoryId);
  }

  async function handleDelete(id: string) {
    const confirmed = window.confirm("Are you sure you want to delete this product?");

    if (!confirmed) return;

    try {
      await deleteProduct(id);
      await loadProducts();
    } catch (error) {
      setError(error instanceof Error ? error.message : "Failed to delete product");
    }
  }

  if (loading) {
    return (
      <main className="p-8">
        <p>Loading products...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-7xl">
        <h1 className="mb-8 text-3xl font-bold">ShopSphere Products</h1>

        {error && (
          <div className="mb-6 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </div>
        )}

        <section className="mb-10 rounded-xl bg-white p-6 shadow">
          <h2 className="mb-5 text-xl font-semibold">
            {editingId ? "Update Product" : "Create Product"}
          </h2>

          <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
            <input
              className="rounded-lg border p-3"
              placeholder="Product name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <input
              className="rounded-lg border p-3"
              placeholder="Category ID"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              required
            />

            <input
              className="rounded-lg border p-3"
              type="number"
              placeholder="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              min="0"
            />

            <input
              className="rounded-lg border p-3"
              type="number"
              placeholder="Stock"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
              required
              min="0"
            />

            <textarea
              className="rounded-lg border p-3 md:col-span-2"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
            />

            <div className="flex gap-3 md:col-span-2">
              <button
                type="submit"
                className="rounded-lg bg-black px-6 py-3 font-medium text-white"
              >
                {editingId ? "Update Product" : "Create Product"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg border px-6 py-3"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section>
          <h2 className="mb-5 text-xl font-semibold">All Products</h2>

          {products.length === 0 ? (
            <div className="rounded-xl bg-white p-8 text-center shadow">
              No products found.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <article key={product.id} className="rounded-xl bg-white p-6 shadow">
                  <h3 className="mb-2 text-xl font-bold">{product.name}</h3>

                  <p className="mb-4 text-gray-600">{product.description}</p>

                  <div className="space-y-2">
                    <p>
                      <strong>Price:</strong> ${product.price}
                    </p>

                    <p>
                      <strong>ID:</strong> {product.id}
                    </p>

                    <p>
                      <strong>Stock:</strong> {product.stock}
                    </p>

                    <p>
                      <strong>Status:</strong> {product.status}
                    </p>

                    <p className="break-all text-sm text-gray-500">
                      Category: {product.categoryId}
                    </p>
                  </div>

                  <div className="mt-5 flex gap-3">
                    <button
                      onClick={() => handleEdit(product)}
                      className="rounded-lg bg-blue-600 px-4 py-2 text-white"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(product.id)}
                      className="rounded-lg bg-red-600 px-4 py-2 text-white"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
