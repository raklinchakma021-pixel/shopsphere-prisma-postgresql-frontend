import { apiFetch } from "@/src/lib/api";

export type OrderStatus =
  | "PENDING"
  | "CONFIRMED"
  | "SHIPPED"
  | "DELIVERED"
  | "CANCELLED";

export interface Order {
  id: string;
  productId: string;
  quantity: number;
  status: OrderStatus;
  totalPrice?: number;
  createdAt?: string;
  updatedAt?: string;

  product?: {
    id: string;
    name: string;
    price: number;
  };
}

interface OrdersResponse {
  success: boolean;
  message: string;
  data: Order[];
}

interface OrderResponse {
  success: boolean;
  message: string;
  data: Order;
}

export async function getOrders() {
  const token = localStorage.getItem("accessToken");

  return apiFetch<OrdersResponse>("/orders", {
    token: token ?? undefined,
  });
}

export async function getOrderById(id: string) {
  const token = localStorage.getItem("accessToken");

  return apiFetch<OrderResponse>(`/orders/${id}`, {
    token: token ?? undefined,
  });
}

export async function createOrder(
  productId: string,
  quantity: number
) {
  const token = localStorage.getItem("accessToken");

  return apiFetch<OrderResponse>("/orders", {
    method: "POST",
    token: token ?? undefined,
    body: JSON.stringify({
      productId,
      quantity,
    }),
  });
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus
) {
  const token = localStorage.getItem("accessToken");

  return apiFetch<OrderResponse>(`/orders/${id}/status`, {
    method: "PATCH",
    token: token ?? undefined,
    body: JSON.stringify({
      status,
    }),
  });
}
