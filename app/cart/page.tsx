"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { formatPrice } from "@/lib/utils";
import { buildCartCheckoutLink } from "@/lib/whatsapp";
import { getProductBrand } from "@/lib/product-images";
import { createOrder } from "@/lib/orders";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import type { OrderItem } from "@/types";

export default function CartPage() {
  const { items, cartTotal, removeItem, updateQuantity } = useCart();
  const { user } = useAuth();

  const handleWhatsAppCheckout = async () => {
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

    window.open(buildCartCheckoutLink(items), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted mb-8">
        <Link href="/" className="hover:text-gold transition-colors">Home</Link>
        <ChevronRight size={14} />
        <span className="text-white">Cart</span>
      </nav>

      <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold mb-8">
        Shopping <span className="text-gold">Cart</span>
      </h1>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <ShoppingBag size={64} className="mx-auto text-border mb-4" />
          <p className="text-lg text-muted mb-4">Your cart is empty</p>
          <Link href="/shop">
            <Button as="span">Continue Shopping</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart items */}
          <div className="lg:col-span-2 space-y-4">
            {/* Header */}
            <div className="hidden md:grid grid-cols-12 gap-4 px-4 py-2 text-xs text-muted uppercase tracking-wider">
              <div className="col-span-5">Product</div>
              <div className="col-span-2 text-center">Price</div>
              <div className="col-span-3 text-center">Quantity</div>
              <div className="col-span-2 text-right">Subtotal</div>
            </div>

            {items.map((item) => {
              const brand = getProductBrand(item.product.slug);
              return (
              <GlassCard key={item.product.id} className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  {/* Product */}
                  <div className="md:col-span-5 flex items-center gap-3">
                    <div
                      className="w-16 h-16 rounded-lg flex-shrink-0 relative overflow-hidden flex items-center justify-center"
                      style={{ background: `linear-gradient(135deg, ${brand.gradient[0]}, ${brand.gradient[1]})` }}
                    >
                      {brand.image ? (
                        <Image
                          src={brand.image}
                          alt={item.product.name}
                          fill
                          sizes="64px"
                          className="object-contain p-1.5"
                        />
                      ) : (
                        <span className="text-lg font-bold opacity-80" style={{ color: brand.textColor }}>
                          {item.product.name.split(" ").map(w => w[0]).slice(0, 2).join("")}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <Link
                        href={`/product/${item.product.slug}`}
                        className="text-sm font-medium hover:text-gold transition-colors line-clamp-2"
                      >
                        {item.product.name}
                      </Link>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="md:col-span-2 text-center">
                    <span className="md:hidden text-xs text-muted mr-2">Price:</span>
                    <span className="text-sm text-gold font-medium">
                      {formatPrice(item.product.price)}
                    </span>
                  </div>

                  {/* Quantity */}
                  <div className="md:col-span-3 flex justify-center items-center gap-2">
                    <QuantitySelector
                      value={item.quantity}
                      onChange={(qty) => updateQuantity(item.product.id, qty)}
                    />
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="p-2 text-muted hover:text-red transition-colors cursor-pointer"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  {/* Subtotal */}
                  <div className="md:col-span-2 text-right">
                    <span className="md:hidden text-xs text-muted mr-2">Subtotal:</span>
                    <span className="text-sm font-bold text-gold">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </GlassCard>
              );
            })}
          </div>

          {/* Order summary */}
          <div>
            <GlassCard className="p-6 sticky top-24">
              <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold mb-4">
                Order Summary
              </h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Subtotal</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Delivery</span>
                  <span className="text-green">Instant (Digital)</span>
                </div>
                <div className="border-t border-border pt-3 flex justify-between">
                  <span className="font-bold">Total</span>
                  <span className="text-xl font-bold text-gold">
                    {formatPrice(cartTotal)}
                  </span>
                </div>
              </div>

              <Link href="/checkout">
                <Button as="span" className="w-full" size="lg">
                  Proceed to Checkout
                </Button>
              </Link>

              <Button
                className="w-full mt-3"
                size="md"
                variant="secondary"
                onClick={handleWhatsAppCheckout}
              >
                Order via WhatsApp
              </Button>

              <Link href="/shop" className="block mt-3">
                <Button as="span" variant="ghost" className="w-full" size="md">
                  Continue Shopping
                </Button>
              </Link>
            </GlassCard>
          </div>
        </div>
      )}
    </div>
  );
}
