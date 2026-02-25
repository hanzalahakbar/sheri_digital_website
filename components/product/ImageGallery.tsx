"use client";

import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { getProductBrand } from "@/lib/product-images";

interface ImageGalleryProps {
  images: string[];
  badge?: "Hot" | "Sale";
  productName: string;
  productSlug: string;
  imageUrl?: string;
}

export function ImageGallery({ badge, productName, productSlug, imageUrl }: ImageGalleryProps) {
  const brand = getProductBrand(productSlug);

  return (
    <div className="space-y-4">
      {/* Main image */}
      <div
        className="relative aspect-square rounded-2xl overflow-hidden flex items-center justify-center"
        style={{
          background: imageUrl
            ? undefined
            : `linear-gradient(135deg, ${brand.gradient[0]}, ${brand.gradient[1]})`,
        }}
      >
        {imageUrl ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={imageUrl}
            alt={productName}
            className="w-full h-full object-cover"
          />
        ) : brand.image ? (
          <Image
            src={brand.image}
            alt={productName}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-contain p-10 drop-shadow-2xl"
            priority
          />
        ) : (
          <div className="flex flex-col items-center gap-3">
            <span
              className="text-7xl font-bold opacity-90 font-[family-name:var(--font-space-grotesk)]"
              style={{ color: brand.textColor }}
            >
              {productName.split(" ").map(w => w[0]).slice(0, 3).join("")}
            </span>
            <span
              className="text-sm font-medium opacity-60 text-center max-w-[200px]"
              style={{ color: brand.textColor }}
            >
              {productName}
            </span>
          </div>
        )}

        {badge && (
          <div className="absolute top-4 left-4">
            <Badge variant={badge === "Hot" ? "hot" : "sale"} className="text-sm px-3 py-1">
              {badge}
            </Badge>
          </div>
        )}
      </div>
    </div>
  );
}
