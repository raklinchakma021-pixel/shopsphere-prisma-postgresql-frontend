"use client";

import { useEffect, useState } from "react";
import {
  createOrder,
  getOrders,
  updateOrderStatus,
  Order,
  OrderStatus,
} from "@/src/services/order.service";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [productId, setProductId] = useState("");
  const [quantity, setQuantity] = useState("1");

  async function loadOrders() {
    try {
      setLoading(true);
      setError("");

      const result = await getOrders();

      setOrders(result.data);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to load orders"
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrders();
  }, []);

  async function handleCreateOrder(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    try {
      setError("");

      await createOrder(productId, Number(quantity));

      setProductId("");
      setQuantity("1");

      await loadOrders();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to create order"
      );
    }
  }

  async function handleStatusChange(
    id: string,
    status: OrderStatus
  ) {
    try {
      setError("");

      await updateOrderStatus(id, status);

      await loadOrders();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to update order"
      );
    }
  }

  if (loading) {
    return (
      <main className="p-8">
        <p>Loading orders...</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="mx-auto max-w-7xl">

        <h1 className="mb-8 text-3xl font-bold">
          ShopSphere Orders
        </h1>

        {error && (
          <div className="mb-6 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </div>
        )}

        {/* Create Order */}

        <section className="mb-10 rounded-xl bg-white p-6 shadow">
          <h2 className="mb-5 text-xl font-semibold">
            Create Order
          </h2>

          <form
            onSubmit={handleCreateOrder}
            className="grid gap-4 md:grid-cols-3"
          >
            <input
              className="rounded-lg border p-3"
              placeholder="Product ID"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              required
            />

            <input
              className="rounded-lg border p-3"
              type="number"
              min="1"
              placeholder="Quantity"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              required
            />

            <button
              type="submit"
              className="rounded-lg bg-black px-6 py-3 font-medium text-white"
            >
              Create Order
            </button>
          </form>
        </section>

        {/* Orders */}

        <section>
          <h2 className="mb-5 text-xl font-semibold">
            My Orders
          </h2>

          {orders.length === 0 ? (
            <div className="rounded-xl bg-white p-8 text-center shadow">
              No orders found.
            </div>
          ) : (
            <div className="space-y-5">
              {orders.map((order) => (
                <article
                  key={order.id}
                  className="rounded-xl bg-white p-6 shadow"
                >
                  <div className="flex flex-col justify-between gap-4 md:flex-row">
                    <div>
                      <h3 className="text-lg font-bold">
                        Order #{order.id.slice(0, 8)}
                      </h3>

                      <p className="mt-2 text-gray-600">
                        Product ID: {order.productId}
                      </p>

                      <p className="text-gray-600">
                        Quantity: {order.quantity}
                      </p>

                      {order.totalPrice !== undefined && (
                        <p className="font-semibold">
                          Total: ${order.totalPrice}
                        </p>
                      )}
                    </div>

                    <div>
                      <span className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium">
                        {order.status}
                      </span>
                    </div>
                  </div>

                  {/* Admin status control */}

                  <div className="mt-5">
                    <label className="mb-2 block text-sm font-medium">
                      Update Status
                    </label>

                    <select
                      value={order.status}
                      onChange={(e) =>
                        handleStatusChange(
                          order.id,
                          e.target.value as OrderStatus
                        )
                      }
                      className="rounded-lg border p-3"
                    >
                      <option value="PENDING">PENDING</option>
                      <option value="CONFIRMED">CONFIRMED</option>
                      <option value="SHIPPED">SHIPPED</option>
                      <option value="DELIVERED">DELIVERED</option>
                      <option value="CANCELLED">CANCELLED</option>
                    </select>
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
