"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ProductGrid } from "@/components/product/ProductGrid";
import type { Product, Category } from "@/types";

interface ShopClientProps {
  products: Product[];
  categories: Category[];
}

export function ShopClient({ products, categories }: ShopClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (!selectedCategory) return products;
    return products.filter((p) => p.category.includes(selectedCategory));
  }, [products, selectedCategory]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      {/* Sidebar */}
      <aside className="lg:col-span-1">
        <div className="bg-surface border border-border rounded-2xl p-5 sticky top-24">
          <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold mb-4">
            Categories
          </h3>
          <ul className="space-y-1">
            <li>
              <button
                onClick={() => setSelectedCategory(null)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                  selectedCategory === null
                    ? "bg-gold/10 text-gold"
                    : "text-muted hover:text-white hover:bg-elevated"
                }`}
              >
                All Products ({products.length})
              </button>
            </li>
            {categories.map((cat) => (
              <li key={cat.slug}>
                <button
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors cursor-pointer ${
                    selectedCategory === cat.slug
                      ? "bg-gold/10 text-gold"
                      : "text-muted hover:text-white hover:bg-elevated"
                  }`}
                >
                  {cat.name} ({cat.productCount})
                </button>
              </li>
            ))}
          </ul>
        </div>
      </aside>

      {/* Products */}
      <div className="lg:col-span-3">
        <ProductGrid products={filtered} />
      </div>
    </div>
  );
}
