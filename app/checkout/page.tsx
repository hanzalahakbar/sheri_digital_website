"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ShoppingBag, Check, Loader2, Copy } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { formatPrice } from "@/lib/utils";
import { buildCartCheckoutLink } from "@/lib/whatsapp";
import { createOrder } from "@/lib/orders";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import type { OrderItem } from "@/types";

const paymentAccounts = [
  { name: "EasyPaisa", holder: "MANSOOR AHMED", number: "03218930760", color: "#4CAF50" },
  { name: "JazzCash", holder: "MANSOOR AHMED", number: "03218930760", color: "#E91E63" },
  { name: "HBL", holder: "MANSOOR AHMED", number: "00477948443603", color: "#1565C0" },
  { name: "Meezan Bank", holder: "SHAHARYAR AHMED", number: "99730107283103", color: "#00695C" },
];

const steps = ["Shopping Cart", "Checkout", "Order Complete"];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, cartTotal, clearCart } = useCart();
  const { user, profile } = useAuth();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    whatsapp: "",
    email: "",
    accountNumber: "",
    transactionId: "",
  });
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");
  const [copiedAccount, setCopiedAccount] = useState<string | null>(null);

  // Pre-fill from auth profile
  useEffect(() => {
    if (profile) {
      const parts = (profile.full_name || "").split(" ");
      setForm((prev) => ({
        ...prev,
        firstName: prev.firstName || parts[0] || "",
        lastName: prev.lastName || parts.slice(1).join(" ") || "",
        email: prev.email || profile.email || "",
        whatsapp: prev.whatsapp || profile.phone || "",
      }));
    }
  }, [profile]);

  // Redirect if cart is empty
  useEffect(() => {
    if (items.length === 0) {
      router.push("/cart");
    }
  }, [items.length, router]);

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const copyToClipboard = (text: string, accountName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedAccount(accountName);
    setTimeout(() => setCopiedAccount(null), 2000);
  };

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.firstName.trim() || !form.lastName.trim()) {
      setError("First name and last name are required.");
      return;
    }
    if (!form.whatsapp.trim()) {
      setError("WhatsApp number is required.");
      return;
    }
    if (!form.email.trim()) {
      setError("Email address is required.");
      return;
    }
    if (!form.accountNumber.trim()) {
      setError("Your account number is required.");
      return;
    }
    if (!form.transactionId.trim()) {
      setError("Transaction ID is required.");
      return;
    }

    setPlacing(true);

    // Create order in Supabase if logged in
    if (user && items.length > 0) {
      const orderItems: OrderItem[] = items.map((item) => ({
        product_id: item.product.id,
        product_name: item.product.name,
        product_slug: item.product.slug,
        price: item.product.price,
        quantity: item.quantity,
      }));

      await createOrder(user.id, orderItems, cartTotal);
    }

    // Build WhatsApp message with payment details
    const itemLines = items.map(
      (item) =>
        `- ${item.product.name} x${item.quantity} = PKR ${(item.product.price * item.quantity).toLocaleString()}`
    );
    const message = [
      `Hi! I have placed an order:`,
      ``,
      `*Customer:* ${form.firstName} ${form.lastName}`,
      `*WhatsApp:* ${form.whatsapp}`,
      `*Email:* ${form.email}`,
      ``,
      `*Order Items:*`,
      ...itemLines,
      ``,
      `*Grand Total: PKR ${cartTotal.toLocaleString()}*`,
      ``,
      `*Payment Details:*`,
      `Account Number: ${form.accountNumber}`,
      `Transaction ID: ${form.transactionId}`,
      ``,
      `Please confirm my order.`,
    ].join("\n");

    const whatsappLink = `https://wa.me/923352134788?text=${encodeURIComponent(message)}`;

    clearCart();
    window.open(whatsappLink, "_blank", "noopener,noreferrer");
    setPlacing(false);
    router.push("/cart");
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <ShoppingBag size={64} className="mx-auto text-border mb-4" />
        <p className="text-lg text-muted mb-4">Your cart is empty</p>
        <Link href="/shop">
          <Button as="span">Continue Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Progress Steps */}
      <div className="flex items-center justify-center gap-0 mb-10">
        {steps.map((step, i) => (
          <div key={step} className="flex items-center">
            <div className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border-2 ${
                  i === 1
                    ? "bg-gold text-black border-gold"
                    : i === 0
                    ? "bg-gold/20 text-gold border-gold/40"
                    : "bg-elevated text-muted border-border"
                }`}
              >
                {i < 1 ? <Check size={16} /> : i + 1}
              </div>
              <span
                className={`text-sm font-medium hidden sm:block ${
                  i === 1 ? "text-gold" : i === 0 ? "text-white" : "text-muted"
                }`}
              >
                {step}
              </span>
            </div>
            {i < steps.length - 1 && (
              <div className={`w-12 sm:w-20 h-0.5 mx-2 ${i === 0 ? "bg-gold/40" : "bg-border"}`} />
            )}
          </div>
        ))}
      </div>

      <form onSubmit={handlePlaceOrder}>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Column — Billing Details */}
          <div className="lg:col-span-3 space-y-6">
            {/* Billing Details */}
            <GlassCard className="p-6">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold mb-6">
                Billing <span className="text-gold">Details</span>
              </h2>

              {error && (
                <div className="mb-4 p-3 bg-red/10 border border-red/20 rounded-xl text-sm text-red">
                  {error}
                </div>
              )}

              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-muted mb-1.5">
                      First name <span className="text-gold">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.firstName}
                      onChange={(e) => updateField("firstName", e.target.value)}
                      className="w-full px-4 py-2.5 bg-elevated border border-border rounded-xl text-white text-sm placeholder:text-muted/50 focus:outline-none focus:border-gold/50 transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-muted mb-1.5">
                      Last name <span className="text-gold">*</span>
                    </label>
                    <input
                      type="text"
                      value={form.lastName}
                      onChange={(e) => updateField("lastName", e.target.value)}
                      className="w-full px-4 py-2.5 bg-elevated border border-border rounded-xl text-white text-sm placeholder:text-muted/50 focus:outline-none focus:border-gold/50 transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-muted mb-1.5">
                    WhatsApp Number <span className="text-gold">*</span>
                  </label>
                  <input
                    type="tel"
                    value={form.whatsapp}
                    onChange={(e) => updateField("whatsapp", e.target.value)}
                    placeholder="e.g. 03001234567"
                    className="w-full px-4 py-2.5 bg-elevated border border-border rounded-xl text-white text-sm placeholder:text-muted/50 focus:outline-none focus:border-gold/50 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted mb-1.5">
                    Email address <span className="text-gold">*</span>
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className="w-full px-4 py-2.5 bg-elevated border border-border rounded-xl text-white text-sm placeholder:text-muted/50 focus:outline-none focus:border-gold/50 transition-colors"
                    required
                  />
                </div>
              </div>
            </GlassCard>

            {/* Payment Information */}
            <GlassCard className="p-6">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold mb-4">
                Payment <span className="text-gold">Information</span>
              </h2>

              <div className="space-y-4">
                <div className="p-4 bg-elevated rounded-xl border border-border">
                  <p className="text-sm text-muted leading-relaxed">
                    Please complete your payment first, then fill up the form below.
                  </p>
                  <p className="text-sm text-muted leading-relaxed mt-2" dir="rtl">
                    براہِ مہربانی نیچے دیئے گئے نمبر پر پہلے رقم ٹرانسفر کریں پھر اپنا نمبر اور میسج کے ذریعے جو آئی ڈی ملے اسکو نیچے فارم میں درج کریں
                  </p>
                </div>

                {/* Payment accounts inline */}
                <div className="space-y-3">
                  {paymentAccounts.map((account) => (
                    <div
                      key={account.name}
                      className="flex items-center justify-between p-3 bg-elevated rounded-xl border border-border"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center text-white text-xs font-bold"
                          style={{ backgroundColor: account.color }}
                        >
                          {account.name.split(" ").map(w => w[0]).join("")}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{account.name}</p>
                          <p className="text-xs text-muted">{account.holder}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-mono font-bold text-gold">
                          {account.number}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyToClipboard(account.number, account.name)}
                          className="p-1.5 text-muted hover:text-gold transition-colors cursor-pointer"
                          title="Copy account number"
                        >
                          {copiedAccount === account.name ? (
                            <Check size={14} className="text-green" />
                          ) : (
                            <Copy size={14} />
                          )}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <label className="block text-sm text-muted mb-1.5">
                    Your Account Number <span className="text-gold">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.accountNumber}
                    onChange={(e) => updateField("accountNumber", e.target.value)}
                    placeholder="030XXXXXXXX"
                    className="w-full px-4 py-2.5 bg-elevated border border-border rounded-xl text-white text-sm placeholder:text-muted/50 focus:outline-none focus:border-gold/50 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-muted mb-1.5">
                    Transaction ID <span className="text-gold">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.transactionId}
                    onChange={(e) => updateField("transactionId", e.target.value)}
                    placeholder="e.g. 1898765478955"
                    className="w-full px-4 py-2.5 bg-elevated border border-border rounded-xl text-white text-sm placeholder:text-muted/50 focus:outline-none focus:border-gold/50 transition-colors"
                    required
                  />
                </div>
              </div>
            </GlassCard>

            {/* Place Order */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button type="submit" size="lg" className="flex-1" disabled={placing}>
                {placing ? (
                  <Loader2 size={20} className="animate-spin" />
                ) : (
                  "Place Order"
                )}
              </Button>
              <Link href="/cart" className="sm:flex-none">
                <Button as="span" variant="secondary" size="lg" className="w-full">
                  Back to Cart
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column — Order Summary + Payment Accounts */}
          <div className="lg:col-span-2 space-y-6">
            {/* Order Summary */}
            <GlassCard className="p-6 sticky top-24">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold mb-4">
                Your <span className="text-gold">Order</span>
              </h2>

              <div className="border-b border-border pb-3 mb-3">
                <div className="flex justify-between text-xs text-muted uppercase tracking-wider mb-3">
                  <span>Product</span>
                  <span>Subtotal</span>
                </div>

                <div className="space-y-3">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex justify-between items-start gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="text-sm truncate">{item.product.name}</p>
                        <p className="text-xs text-muted">Qty: {item.quantity}</p>
                      </div>
                      <span className="text-sm font-medium text-gold flex-shrink-0">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Subtotal</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Delivery</span>
                  <span className="text-green">Instant (Digital)</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between">
                  <span className="font-bold text-lg">Total</span>
                  <span className="text-2xl font-bold text-gold">
                    {formatPrice(cartTotal)}
                  </span>
                </div>
              </div>
            </GlassCard>

            {/* Payment Accounts Display */}
            <GlassCard className="p-6">
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold mb-4">
                Payment <span className="text-gold">Accounts</span>
              </h3>
              <div className="space-y-3">
                {paymentAccounts.map((account) => (
                  <div
                    key={account.name}
                    className="flex items-center gap-3 p-3 bg-elevated rounded-xl border border-border"
                  >
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                      style={{ backgroundColor: account.color }}
                    >
                      {account.name.split(" ").map(w => w[0]).join("")}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{account.name}</p>
                      <p className="text-xs text-muted">{account.holder}</p>
                    </div>
                    <span className="text-lg font-bold font-mono">{account.number}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </form>
    </div>
  );
}
