import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { ArrowRight } from "lucide-react";
import type { Product } from "@/types";

interface BestOffersProps {
  products: Product[];
}

export function BestOffers({ products }: BestOffersProps) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex items-center justify-between mb-8 animate-fade-in-up">
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold">
          The Best <span className="text-gold">Offers</span>
        </h2>
        <Link
          href="/shop"
          className="flex items-center gap-1 text-sm text-gold hover:underline"
        >
          View All <ArrowRight size={14} />
        </Link>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 text-muted">
          <p>No products available yet. Check back soon!</p>
        </div>
      )}
    </section>
  );
}
