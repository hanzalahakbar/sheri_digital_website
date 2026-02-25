"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Package, Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { getUserOrders } from "@/lib/orders";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import type { Order } from "@/types";

const statusColors: Record<Order["status"], string> = {
  pending: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
  confirmed: "bg-blue-500/10 text-blue-500 border-blue-500/20",
  delivered: "bg-green/10 text-green border-green/20",
  cancelled: "bg-red/10 text-red border-red/20",
};

type FilterStatus = "all" | Order["status"];

export default function OrdersPage() {
  const { user, isLoading } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [filter, setFilter] = useState<FilterStatus>("all");

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (user) {
      getUserOrders(user.id).then(({ data }) => {
        setOrders(data);
        setOrdersLoading(false);
      });
    }
  }, [user]);

  const filteredOrders = filter === "all" ? orders : orders.filter((o) => o.status === filter);

  if (isLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 size={32} className="animate-spin text-gold" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted mb-8">
        <Link href="/" className="hover:text-gold transition-colors">Home</Link>
        <ChevronRight size={14} />
        <Link href="/account" className="hover:text-gold transition-colors">Account</Link>
        <ChevronRight size={14} />
        <span className="text-white">Orders</span>
      </nav>

      <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold mb-8">
        My <span className="text-gold">Orders</span>
      </h1>

      {/* Filter tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {(["all", "pending", "confirmed", "delivered", "cancelled"] as FilterStatus[]).map(
          (status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-4 py-2 text-sm rounded-lg transition-colors cursor-pointer ${
                filter === status
                  ? "bg-gold text-black font-bold"
                  : "bg-elevated text-muted hover:text-white"
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
              {status !== "all" && (
                <span className="ml-1.5 text-xs opacity-70">
                  ({orders.filter((o) => o.status === status).length})
                </span>
              )}
            </button>
          )
        )}
      </div>

      {ordersLoading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 size={32} className="animate-spin text-gold" />
        </div>
      ) : filteredOrders.length === 0 ? (
        <GlassCard className="p-12 text-center">
          <Package size={48} className="mx-auto text-border mb-4" />
          <p className="text-muted mb-4">
            {filter === "all" ? "No orders yet" : `No ${filter} orders`}
          </p>
          <Link href="/shop">
            <Button as="span" size="sm">Start Shopping</Button>
          </Link>
        </GlassCard>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order, i) => (
            <div
              key={order.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${i * 40}ms` }}
            >
              <GlassCard className="p-5">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${statusColors[order.status]}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                      <span className="text-xs text-muted">
                        {new Date(order.created_at).toLocaleDateString("en-PK", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <p className="text-xs text-muted mt-1">
                      Order ID: {order.id.slice(0, 8)}...
                    </p>
                  </div>
                  <span className="text-lg font-bold text-gold">
                    {formatPrice(order.total)}
                  </span>
                </div>

                {/* Items */}
                <div className="space-y-2">
                  {order.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between py-2 border-t border-border first:border-t-0"
                    >
                      <div className="flex items-center gap-3">
                        <Link
                          href={`/product/${item.product_slug}`}
                          className="text-sm hover:text-gold transition-colors"
                        >
                          {item.product_name}
                        </Link>
                        <span className="text-xs text-muted">x{item.quantity}</span>
                      </div>
                      <span className="text-sm text-muted">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
