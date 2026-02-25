"use client";

import Link from "next/link";
import Image from "next/image";
import { ChevronRight, Heart, Trash2 } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import { getProductBrand } from "@/lib/product-images";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import { StarRating } from "@/components/ui/StarRating";

export default function WishlistPage() {
  const { items, removeItem } = useWishlist();
  const { addItem } = useCart();

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted mb-8">
        <Link href="/" className="hover:text-gold transition-colors">Home</Link>
        <ChevronRight size={14} />
        <span className="text-white">Wishlist</span>
      </nav>

      <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold mb-8">
        My <span className="text-gold">Wishlist</span>
      </h1>

      {items.length === 0 ? (
        <div className="text-center py-20">
          <Heart size={64} className="mx-auto text-border mb-4" />
          <p className="text-lg text-muted mb-4">
            No saved items yet. Start browsing.
          </p>
          <Link href="/shop">
            <Button as="span">Browse Products</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((product) => {
            const brand = getProductBrand(product.slug);
            return (
            <GlassCard key={product.id} className="p-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                {/* Product thumbnail */}
                <div
                  className="w-20 h-20 rounded-lg flex-shrink-0 relative overflow-hidden flex items-center justify-center"
                  style={{ background: `linear-gradient(135deg, ${brand.gradient[0]}, ${brand.gradient[1]})` }}
                >
                  {brand.image ? (
                    <Image
                      src={brand.image}
                      alt={product.name}
                      fill
                      sizes="80px"
                      className="object-contain p-2"
                    />
                  ) : (
                    <span className="text-2xl font-bold opacity-80" style={{ color: brand.textColor }}>
                      {product.name.split(" ").map(w => w[0]).slice(0, 2).join("")}
                    </span>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/product/${product.slug}`}
                    className="font-medium hover:text-gold transition-colors"
                  >
                    {product.name}
                  </Link>
                  <div className="flex items-center gap-2 mt-1">
                    <StarRating rating={product.rating} size={12} />
                    <span className="text-xs text-muted">
                      ({product.reviewCount})
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-lg font-bold text-gold">
                      {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    onClick={() => addItem(product)}
                  >
                    Add to Cart
                  </Button>
                  <button
                    onClick={() => removeItem(product.id)}
                    className="p-2 text-muted hover:text-red transition-colors cursor-pointer"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            </GlassCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
