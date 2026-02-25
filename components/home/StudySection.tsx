import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { ArrowRight, GraduationCap } from "lucide-react";
import type { Product } from "@/types";

interface StudySectionProps {
  products: Product[];
}

export function StudySection({ products }: StudySectionProps) {
  if (products.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex items-center justify-between mb-8 animate-fade-in-up">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-gold/10 rounded-xl">
            <GraduationCap size={24} className="text-gold" />
          </div>
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold">
            Study / <span className="text-gold">Educational</span>
          </h2>
        </div>
        <Link
          href="/product-category/study-educational"
          className="flex items-center gap-1 text-sm text-gold hover:underline"
        >
          More Products <ArrowRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </section>
  );
}
