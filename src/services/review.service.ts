import { apiFetch } from "@/src/lib/api";

export interface Review {
  id: string;
  rating: number;
  comment?: string;
  productId: string;
  userId?: string;
  createdAt?: string;
  updatedAt?: string;

  product?: {
    id: string;
    name: string;
    price?: number;
  };

  user?: {
    id: string;
    name: string;
    email?: string;
  };
}

interface ReviewsResponse {
  success: boolean;
  message: string;
  data: Review[];
}

interface ReviewResponse {
  success: boolean;
  message: string;
  data: Review;
}

export async function getReviews() {
  return apiFetch<ReviewsResponse>("/reviews");
}

export async function getReviewById(id: string) {
  return apiFetch<ReviewResponse>(`/reviews/${id}`);
}

export async function createReview(data: {
  rating: number;
  comment?: string;
  productId: string;
}) {
  const token = localStorage.getItem("accessToken");

  return apiFetch<ReviewResponse>("/reviews", {
    method: "POST",
    token: token ?? undefined,
    body: JSON.stringify(data),
  });
}

export async function updateReview(
  id: string,
  data: {
    rating?: number;
    comment?: string;
  }
) {
  const token = localStorage.getItem("accessToken");

  return apiFetch<ReviewResponse>(`/reviews/${id}`, {
    method: "PATCH",
    token: token ?? undefined,
    body: JSON.stringify(data),
  });
}

export async function deleteReview(id: string) {
  const token = localStorage.getItem("accessToken");

  return apiFetch<{
    success: boolean;
    message: string;
  }>(`/reviews/${id}`, {
    method: "DELETE",
    token: token ?? undefined,
  });
}
