"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Package, Search, Loader2, RefreshCw } from "lucide-react";
import { getAllOrders, updateOrderStatus, type OrderWithCustomer } from "@/lib/orders";
import { formatPrice } from "@/lib/utils";
import { GlassCard } from "@/components/ui/GlassCard";
import type { Order } from "@/types";

const statusColors: Record<Order["status"], string> = {
  pending: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  confirmed: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  delivered: "bg-green/10 text-green border-green/20",
  cancelled: "bg-red/10 text-red border-red/20",
};

const allStatuses: Order["status"][] = ["pending", "confirmed", "delivered", "cancelled"];

type FilterStatus = "all" | Order["status"];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<OrderWithCustomer[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    const { data } = await getAllOrders();
    setOrders(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const handleStatusChange = async (orderId: string, newStatus: Order["status"]) => {
    setUpdatingId(orderId);
    const { error } = await updateOrderStatus(orderId, newStatus);
    if (!error) {
      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
      );
    }
    setUpdatingId(null);
  };

  const filteredOrders = orders
    .filter((o) => filter === "all" || o.status === filter)
    .filter((o) => {
      if (!search) return true;
      const q = search.toLowerCase();
      return (
        o.id.toLowerCase().includes(q) ||
        (o.customer_name && o.customer_name.toLowerCase().includes(q)) ||
        o.items.some((item) => item.product_name.toLowerCase().includes(q))
      );
    });

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === "pending").length,
    confirmed: orders.filter((o) => o.status === "confirmed").length,
    delivered: orders.filter((o) => o.status === "delivered").length,
    revenue: orders
      .filter((o) => o.status !== "cancelled")
      .reduce((sum, o) => sum + o.total, 0),
  };

  return (
    <div>
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        <GlassCard className="p-4">
          <p className="text-xs text-muted uppercase tracking-wider">Total Orders</p>
          <p className="text-2xl font-bold mt-1">{stats.total}</p>
        </GlassCard>
        <GlassCard className="p-4">
          <p className="text-xs text-muted uppercase tracking-wider">Pending</p>
          <p className="text-2xl font-bold text-yellow-500 mt-1">{stats.pending}</p>
        </GlassCard>
        <GlassCard className="p-4">
          <p className="text-xs text-muted uppercase tracking-wider">Delivered</p>
          <p className="text-2xl font-bold text-green mt-1">{stats.delivered}</p>
        </GlassCard>
        <GlassCard className="p-4">
          <p className="text-xs text-muted uppercase tracking-wider">Revenue</p>
          <p className="text-2xl font-bold text-gold mt-1">{formatPrice(stats.revenue)}</p>
        </GlassCard>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search orders..."
            className="w-full pl-9 pr-4 py-2.5 bg-elevated border border-border rounded-xl text-sm text-white placeholder:text-muted/50 focus:outline-none focus:border-gold/50 transition-colors"
          />
        </div>

        {/* Filter */}
        <div className="flex flex-wrap gap-1.5">
          {(["all", ...allStatuses] as FilterStatus[]).map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-3 py-2 text-xs rounded-lg transition-colors cursor-pointer ${
                filter === status
                  ? "bg-gold text-black font-bold"
                  : "bg-elevated text-muted hover:text-white"
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {/* Refresh */}
        <button
          onClick={fetchOrders}
          className="p-2.5 bg-elevated hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
          title="Refresh orders"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
        </button>
      </div>

      {/* Orders table */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 size={32} className="animate-spin text-gold" />
        </div>
      ) : filteredOrders.length === 0 ? (
        <GlassCard className="p-12 text-center">
          <Package size={48} className="mx-auto text-border mb-4" />
          <p className="text-muted">No orders found</p>
        </GlassCard>
      ) : (
        <div className="space-y-3">
          {/* Desktop header */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-2 text-xs text-muted uppercase tracking-wider">
            <div className="col-span-2">Order ID</div>
            <div className="col-span-2">Customer</div>
            <div className="col-span-2">Items</div>
            <div className="col-span-2">Total</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2">Date</div>
          </div>

          {filteredOrders.map((order, i) => (
            <div
              key={order.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${i * 30}ms` }}
            >
              <GlassCard className="p-4 md:p-5">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center">
                  {/* Order ID */}
                  <div className="md:col-span-2">
                    <span className="md:hidden text-xs text-muted">Order: </span>
                    <span className="text-sm font-mono">{order.id.slice(0, 8)}</span>
                  </div>

                  {/* Customer */}
                  <div className="md:col-span-2">
                    <span className="md:hidden text-xs text-muted">Customer: </span>
                    <span className="text-sm truncate block">
                      {order.customer_name || <span className="text-muted italic">Unknown</span>}
                    </span>
                  </div>

                  {/* Items */}
                  <div className="md:col-span-2">
                    <div className="text-sm">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="truncate">
                          <Link
                            href={`/product/${item.product_slug}`}
                            className="hover:text-gold transition-colors"
                          >
                            {item.product_name}
                          </Link>
                          <span className="text-muted"> x{item.quantity}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Total */}
                  <div className="md:col-span-2">
                    <span className="md:hidden text-xs text-muted">Total: </span>
                    <span className="text-sm font-bold text-gold">
                      {formatPrice(order.total)}
                    </span>
                  </div>

                  {/* Status */}
                  <div className="md:col-span-2">
                    {updatingId === order.id ? (
                      <Loader2 size={16} className="animate-spin text-gold" />
                    ) : (
                      <select
                        value={order.status}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value as Order["status"])
                        }
                        className={`px-2.5 py-1.5 text-xs font-medium rounded-lg border cursor-pointer focus:outline-none ${statusColors[order.status]} bg-transparent`}
                      >
                        {allStatuses.map((s) => (
                          <option key={s} value={s} className="bg-surface text-white">
                            {s.charAt(0).toUpperCase() + s.slice(1)}
                          </option>
                        ))}
                      </select>
                    )}
                  </div>

                  {/* Date */}
                  <div className="md:col-span-2">
                    <span className="text-xs text-muted">
                      {new Date(order.created_at).toLocaleDateString("en-PK", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
