"use client";

import { useEffect, useState } from "react";
import {
  createReview,
  deleteReview,
  getReviews,
  updateReview,
  Review,
} from "@/src/services/review.service";

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [productId, setProductId] = useState("");
  const [rating, setRating] = useState("5");
  const [comment, setComment] = useState("");

  const [editingId, setEditingId] = useState<string | null>(null);

  async function loadReviews() {
    try {
      setLoading(true);
      setError("");

      const result = await getReviews();

      setReviews(result.data);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to load reviews"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadReviews();
  }, []);

  function resetForm() {
    setProductId("");
    setRating("5");
    setComment("");
    setEditingId(null);
  }

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    try {
      setError("");

      if (editingId) {
        await updateReview(editingId, {
          rating: Number(rating),
          comment,
        });
      } else {
        await createReview({
          productId,
          rating: Number(rating),
          comment,
        });
      }

      resetForm();
      await loadReviews();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to save review"
      );
    }
  }

  function handleEdit(review: Review) {
    setEditingId(review.id);
    setRating(String(review.rating));
    setComment(review.comment || "");
    setProductId(review.productId);
  }

  async function handleDelete(id: string) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmed) return;

    try {
      setError("");

      await deleteReview(id);
      await loadReviews();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to delete review"
      );
    }
  }

  if (loading) {
    return (
      <main className="p-8">
        <p>Loading reviews...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-6xl">

        <h1 className="mb-8 text-3xl font-bold">
          ShopSphere Reviews
        </h1>

        {error && (
          <div className="mb-6 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </div>
        )}

        {/* Create / Update Review */}

        <section className="mb-10 rounded-xl bg-white p-6 shadow">
          <h2 className="mb-5 text-xl font-semibold">
            {editingId ? "Update Review" : "Create Review"}
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!editingId && (
              <input
                className="w-full rounded-lg border p-3"
                placeholder="Product ID"
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
                required
              />
            )}

            <div>
              <label className="mb-2 block font-medium">Rating</label>

              <select
                value={rating}
                onChange={(e) => setRating(e.target.value)}
                className="rounded-lg border p-3"
              >
                <option value="5">5 - Excellent</option>
                <option value="4">4 - Very Good</option>
                <option value="3">3 - Good</option>
                <option value="2">2 - Poor</option>
                <option value="1">1 - Very Poor</option>
              </select>
            </div>

            <textarea
              className="w-full rounded-lg border p-3"
              placeholder="Write your review..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              maxLength={1000}
              rows={5}
            />

            <div className="flex gap-3">
              <button
                type="submit"
                className="rounded-lg bg-black px-6 py-3 font-medium text-white"
              >
                {editingId ? "Update Review" : "Submit Review"}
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

        {/* Reviews */}

        <section>
          <h2 className="mb-5 text-xl font-semibold">All Reviews</h2>

          {reviews.length === 0 ? (
            <div className="rounded-xl bg-white p-8 text-center shadow">
              No reviews found.
            </div>
          ) : (
            <div className="space-y-5">
              {reviews.map((review) => (
                <article
                  key={review.id}
                  className="rounded-xl bg-white p-6 shadow"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-bold">
                      {review.product?.name || "Product Review"}
                    </h3>

                    <span className="font-semibold">
                      {"★".repeat(review.rating)}
                      {"☆".repeat(5 - review.rating)}
                    </span>
                  </div>

                  <p className="mb-3 text-gray-700">
                    {review.comment || "No comment provided."}
                  </p>

                  <p className="mb-4 break-all text-xs text-gray-400">
                    Product ID: {review.productId}
                  </p>

                  <div className="flex gap-3">
                    <button
                      onClick={() => handleEdit(review)}
                      className="rounded-lg bg-blue-600 px-4 py-2 text-white"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(review.id)}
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
