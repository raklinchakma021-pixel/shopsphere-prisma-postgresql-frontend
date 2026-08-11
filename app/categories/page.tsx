"use client";

import { useEffect, useState } from "react";
import {
  Category,
  createCategory,
  deleteCategory,
  getCategories,
  updateCategory,
} from "@/src/services/category.service";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);

  async function loadCategories() {
    try {
      setLoading(true);
      setError("");

      const result = await getCategories();

      setCategories(result.data);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to load categories"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCategories();
  }, []);

  function resetForm() {
    setName("");
    setDescription("");
    setEditingId(null);
  }

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    try {
      setError("");

      if (editingId) {
        await updateCategory(editingId, {
          name,
          description,
        });
      } else {
        await createCategory({
          name,
          description,
        });
      }

      resetForm();
      await loadCategories();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    }
  }

  function handleEdit(category: Category) {
    setEditingId(category.id);
    setName(category.name);
    setDescription(category.description || "");
  }

  async function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmed) return;

    try {
      setError("");

      await deleteCategory(id);
      await loadCategories();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to delete category"
      );
    }
  }

  if (loading) {
    return (
      <main className="p-8">
        <p>Loading categories...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-6xl">

        <h1 className="mb-8 text-3xl font-bold">
          ShopSphere Categories
        </h1>

        {error && (
          <div className="mb-6 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </div>
        )}

        {/* Category Form */}

        <section className="mb-10 rounded-xl bg-white p-6 shadow">
          <h2 className="mb-5 text-xl font-semibold">
            {editingId
              ? "Update Category"
              : "Create Category"}
          </h2>

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <input
              className="w-full rounded-lg border p-3"
              placeholder="Category name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              minLength={2}
            />

            <textarea
              className="w-full rounded-lg border p-3"
              placeholder="Category description"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              rows={4}
            />

            <div className="flex gap-3">
              <button
                type="submit"
                className="rounded-lg bg-black px-6 py-3 font-medium text-white"
              >
                {editingId
                  ? "Update Category"
                  : "Create Category"}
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

        {/* Category List */}

        <section>
          <h2 className="mb-5 text-xl font-semibold">
            All Categories
          </h2>

          {categories.length === 0 ? (
            <div className="rounded-xl bg-white p-8 text-center shadow">
              No categories found.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {categories.map((category) => (
                <article
                  key={category.id}
                  className="rounded-xl bg-white p-6 shadow"
                >
                  <h3 className="mb-2 text-xl font-bold">
                    {category.name}
                  </h3>

                  <p className="mb-4 text-gray-600">
                    {category.description ||
                      "No description"}
                  </p>

                  <p className="mb-4 break-all text-xs text-gray-400">
                    ID: {category.id}
                  </p>

                  <div className="flex gap-3">
                    <button
                      onClick={() => handleEdit(category)}
                      className="rounded-lg bg-blue-600 px-4 py-2 text-white"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(category.id)
                      }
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
