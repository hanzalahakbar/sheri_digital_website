"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronRight, Package, Save, Loader2 } from "lucide-react";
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

export default function AccountPage() {
  const { user, profile, isLoading, updateProfile } = useAuth();
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState("");

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/");
    }
  }, [user, isLoading, router]);

  useEffect(() => {
    if (profile) {
      setFullName(profile.full_name || "");
      setPhone(profile.phone || "");
    }
  }, [profile]);

  useEffect(() => {
    if (user) {
      getUserOrders(user.id).then(({ data }) => {
        setOrders(data);
        setOrdersLoading(false);
      });
    }
  }, [user]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaveMsg("");

    const { error } = await updateProfile({ full_name: fullName, phone });
    setSaving(false);
    setSaveMsg(error || "Profile updated successfully!");
  };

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
        <span className="text-white">Account</span>
      </nav>

      <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold mb-8">
        My <span className="text-gold">Account</span>
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Profile */}
        <div className="lg:col-span-1">
          <GlassCard className="p-6">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold mb-4">
              Profile Settings
            </h2>
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-sm text-muted mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-elevated border border-border rounded-xl text-white text-sm focus:outline-none focus:border-gold/50 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-1.5">Email</label>
                <input
                  type="email"
                  value={profile?.email || ""}
                  disabled
                  className="w-full px-4 py-2.5 bg-elevated/50 border border-border rounded-xl text-muted text-sm cursor-not-allowed"
                />
              </div>
              <div>
                <label className="block text-sm text-muted mb-1.5">Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+92 XXX XXXXXXX"
                  className="w-full px-4 py-2.5 bg-elevated border border-border rounded-xl text-white text-sm placeholder:text-muted/50 focus:outline-none focus:border-gold/50 transition-colors"
                />
              </div>

              {saveMsg && (
                <p className={`text-sm ${saveMsg.includes("error") || saveMsg.includes("Error") ? "text-red" : "text-green"}`}>
                  {saveMsg}
                </p>
              )}

              <Button type="submit" className="w-full" disabled={saving}>
                {saving ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <>
                    <Save size={16} />
                    Save Changes
                  </>
                )}
              </Button>
            </form>
          </GlassCard>
        </div>

        {/* Recent Orders */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold">
              Recent Orders
            </h2>
            <Link
              href="/account/orders"
              className="text-sm text-gold hover:text-gold-dark transition-colors"
            >
              View All
            </Link>
          </div>

          {ordersLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 size={24} className="animate-spin text-gold" />
            </div>
          ) : orders.length === 0 ? (
            <GlassCard className="p-8 text-center">
              <Package size={48} className="mx-auto text-border mb-4" />
              <p className="text-muted mb-4">No orders yet</p>
              <Link href="/shop">
                <Button as="span" size="sm">Start Shopping</Button>
              </Link>
            </GlassCard>
          ) : (
            <div className="space-y-3">
              {orders.slice(0, 5).map((order, i) => (
                <div
                  key={order.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <GlassCard className="p-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="text-sm font-medium">
                          {order.items.map((item) => item.product_name).join(", ")}
                        </p>
                        <p className="text-xs text-muted mt-1">
                          {new Date(order.created_at).toLocaleDateString("en-PK", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                          })}
                          {" "}
                          &middot; {order.items.length} item{order.items.length !== 1 ? "s" : ""}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={`px-2.5 py-1 text-xs font-medium rounded-full border ${statusColors[order.status]}`}>
                          {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        </span>
                        <span className="text-sm font-bold text-gold">
                          {formatPrice(order.total)}
                        </span>
                      </div>
                    </div>
                  </GlassCard>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
