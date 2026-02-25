"use client";

import Link from "next/link";
import Image from "next/image";
import { X, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { formatPrice } from "@/lib/utils";
import { buildCartCheckoutLink } from "@/lib/whatsapp";
import { getProductBrand } from "@/lib/product-images";
import { createOrder } from "@/lib/orders";
import { Button } from "@/components/ui/Button";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import type { OrderItem } from "@/types";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, cartTotal, removeItem, updateQuantity } = useCart();
  const { user } = useAuth();

  const handleWhatsAppCheckout = async () => {
    // Log order to Supabase if user is signed in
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

    // Open WhatsApp link
    window.open(buildCartCheckoutLink(items), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {open && (
        <>
          <div
            onClick={onClose}
            className="overlay-backdrop animate-fade-in"
          />
          <div className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-background border-l border-border z-50 flex flex-col animate-slide-in-right">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold">
                Shopping Cart ({items.length})
              </h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-elevated rounded-lg cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 text-muted">
                <ShoppingBag size={48} className="text-border" />
                <p>Your cart is empty</p>
                <Button variant="secondary" size="sm" onClick={onClose}>
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {items.map((item) => {
                    const brand = getProductBrand(item.product.slug);
                    return (
                    <div
                      key={item.product.id}
                      className="flex gap-3 bg-surface rounded-xl p-3 border border-border"
                    >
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
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">
                          {item.product.name}
                        </p>
                        <p className="text-sm text-gold font-bold mt-0.5">
                          {formatPrice(item.product.price)}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                          <QuantitySelector
                            value={item.quantity}
                            onChange={(qty) =>
                              updateQuantity(item.product.id, qty)
                            }
                          />
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="p-1.5 text-muted hover:text-red transition-colors cursor-pointer"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                    );
                  })}
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-border space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted">Subtotal</span>
                    <span className="text-lg font-bold text-gold">
                      {formatPrice(cartTotal)}
                    </span>
                  </div>
                  <Link href="/checkout" onClick={onClose}>
                    <Button as="span" className="w-full" size="lg">
                      Proceed to Checkout
                    </Button>
                  </Link>
                  <Link href="/cart" onClick={onClose}>
                    <Button as="span" variant="secondary" className="w-full mt-2" size="md">
                      View Cart
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </>
  );
}
