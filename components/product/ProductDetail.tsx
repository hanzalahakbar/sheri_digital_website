"use client";

import { useState, useEffect } from "react";
import { Heart, BarChart3, Facebook, Twitter, Linkedin, MessageCircle, Send, Share2 } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import { Badge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { QuantitySelector } from "@/components/ui/QuantitySelector";
import { Button } from "@/components/ui/Button";
import { formatPrice } from "@/lib/utils";
import { buildBuyNowLink } from "@/lib/whatsapp";
import { createOrder } from "@/lib/orders";
import type { Product, OrderItem } from "@/types";
interface ProductDetailProps {
  product: Product;
}

const socialIcons = [
  { icon: Facebook, label: "Facebook" },
  { icon: Twitter, label: "Twitter" },
  { icon: Linkedin, label: "LinkedIn" },
  { icon: MessageCircle, label: "WhatsApp" },
  { icon: Send, label: "Telegram" },
  { icon: Share2, label: "Share" },
];

export function ProductDetail({ product }: ProductDetailProps) {
  const [quantity, setQuantity] = useState(1);
  const [watching, setWatching] = useState<number | null>(null);
  const { addItem } = useCart();
  const { isInWishlist, toggleItem } = useWishlist();
  const { user } = useAuth();

  useEffect(() => {
    setWatching(Math.floor(Math.random() * 20) + 5);
  }, []);

  const handleBuyNow = async () => {
    if (user) {
      const orderItems: OrderItem[] = [
        {
          product_id: product.id,
          product_name: product.name,
          product_slug: product.slug,
          price: product.price,
          quantity,
        },
      ];
      const total = product.price * quantity;
      await createOrder(user.id, orderItems, total);
    }

    window.open(buildBuyNowLink(product, quantity), "_blank", "noopener,noreferrer");
  };

  return (
    <div className="space-y-6">
      {/* Name */}
      <h1 className="font-[family-name:var(--font-space-grotesk)] text-2xl md:text-3xl font-bold">
        {product.name}
      </h1>

      {/* Rating */}
      <div className="flex items-center gap-3">
        <StarRating rating={product.rating} size={18} />
        <span className="text-sm text-muted">
          ({product.reviewCount} reviews)
        </span>
      </div>

      {/* Price */}
      <div className="flex items-center gap-3">
        <span className="text-3xl font-bold text-gold">
          {formatPrice(product.price)}
        </span>
        {product.originalPrice && (
          <span className="text-lg text-muted line-through">
            {formatPrice(product.originalPrice)}
          </span>
        )}
        {product.discountPercent && (
          <Badge variant="discount">-{product.discountPercent}%</Badge>
        )}
      </div>

      {/* Stock */}
      <Badge variant={product.stock === "In stock" ? "stock" : "outOfStock"}>
        {product.stock}
      </Badge>

      {/* Warranty */}
      {product.warranty && (
        <p className="text-sm text-muted">
          Warranty: <span className="text-white">{product.warranty}</span>
        </p>
      )}

      {/* Quantity + Buttons */}
      <div className="flex flex-wrap items-center gap-4 pt-2">
        <QuantitySelector value={quantity} onChange={setQuantity} />
        <Button onClick={() => addItem(product, quantity)} size="lg">
          Add to Cart
        </Button>
        <Button variant="secondary" size="lg" onClick={handleBuyNow}>
          Buy Now
        </Button>
      </div>

      {/* Actions row */}
      <div className="flex items-center gap-4 text-sm text-muted">
        <button
          onClick={() => toggleItem(product)}
          className={`flex items-center gap-1.5 transition-colors cursor-pointer ${
            isInWishlist(product.id) ? "text-gold" : "hover:text-white"
          }`}
        >
          <Heart size={16} fill={isInWishlist(product.id) ? "currentColor" : "none"} />
          {isInWishlist(product.id) ? "In Wishlist" : "Add to Wishlist"}
        </button>
        <button className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
          <BarChart3 size={16} />
          Compare
        </button>
      </div>

      {/* Social share */}
      <div className="flex items-center gap-3 pt-2">
        <span className="text-sm text-muted">Share:</span>
        {socialIcons.map((social) => (
          <button
            key={social.label}
            className="p-2 bg-elevated rounded-lg hover:bg-gold/10 hover:text-gold transition-all cursor-pointer"
            aria-label={social.label}
          >
            <social.icon size={14} />
          </button>
        ))}
      </div>

      {/* People watching */}
      {watching !== null && (
        <div className="flex items-center gap-2 px-4 py-2.5 bg-gold/10 border border-gold/20 rounded-xl text-sm">
          <span className="text-gold font-medium">{watching} People</span>
          <span className="text-muted">watching this product now!</span>
        </div>
      )}

      {/* Payment methods */}
      <div className="flex items-center gap-2 pt-2">
        <span className="text-xs text-muted">Payment:</span>
        {["JazzCash", "EasyPaisa", "Bank Transfer", "WhatsApp Pay"].map(
          (method) => (
            <span
              key={method}
              className="px-2 py-1 bg-elevated rounded text-xs text-muted"
            >
              {method}
            </span>
          )
        )}
      </div>
    </div>
  );
}
