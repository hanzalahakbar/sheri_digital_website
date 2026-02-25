"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Heart, Eye } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { formatPrice } from "@/lib/utils";
import { getProductBrand } from "@/lib/product-images";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem } = useCart();
  const { isInWishlist, toggleItem } = useWishlist();
  const inWishlist = isInWishlist(product.id);
  const brand = getProductBrand(product.slug);

  return (
    <div
      className="group relative bg-surface border border-border rounded-2xl overflow-hidden transition-all duration-300 hover:border-gold/30 hover:shadow-lg hover:shadow-gold/5 animate-fade-in-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Image area */}
      <div
        className="relative aspect-square flex items-center justify-center overflow-hidden"
        style={{
          background: product.image_url
            ? undefined
            : `linear-gradient(135deg, ${brand.gradient[0]}, ${brand.gradient[1]})`,
        }}
      >
        {product.image_url ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : brand.image ? (
          <Image
            src={brand.image}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-contain p-6 drop-shadow-lg"
          />
        ) : (
          <div className="flex flex-col items-center gap-2 p-6">
            <span
              className="text-5xl font-bold opacity-90 font-[family-name:var(--font-space-grotesk)]"
              style={{ color: brand.textColor }}
            >
              {product.name.split(" ").map(w => w[0]).slice(0, 3).join("")}
            </span>
            <span
              className="text-xs font-medium opacity-60 text-center leading-tight max-w-[120px]"
              style={{ color: brand.textColor }}
            >
              {product.name}
            </span>
          </div>
        )}

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3">
            <Badge variant={product.badge === "Hot" ? "hot" : "sale"}>
              {product.badge}
            </Badge>
          </div>
        )}

        {/* Discount */}
        {product.discountPercent && (
          <div className="absolute top-3 right-3">
            <Badge variant="discount">-{product.discountPercent}%</Badge>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
          <button
            onClick={() => toggleItem(product)}
            className={`p-2.5 rounded-full transition-all cursor-pointer ${
              inWishlist
                ? "bg-gold text-black"
                : "bg-white/10 text-white hover:bg-white/20"
            }`}
          >
            <Heart size={16} fill={inWishlist ? "currentColor" : "none"} />
          </button>
          <Link
            href={`/product/${product.slug}`}
            className="p-2.5 bg-white/10 text-white rounded-full hover:bg-white/20 transition-all"
          >
            <Eye size={16} />
          </Link>
          <button
            onClick={() => addItem(product)}
            className="p-2.5 bg-gold text-black rounded-full hover:bg-gold-dark transition-all cursor-pointer"
          >
            <ShoppingCart size={16} />
          </button>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <Link href={`/product/${product.slug}`}>
          <h3 className="text-sm font-medium text-white/90 line-clamp-2 hover:text-gold transition-colors leading-snug">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1.5 mt-2">
          <StarRating rating={product.rating} size={12} />
          <span className="text-xs text-muted">({product.reviewCount})</span>
        </div>

        <div className="flex items-center gap-2 mt-2">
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
    </div>
  );
}
