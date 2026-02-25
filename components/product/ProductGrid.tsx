"use client";

import { useState, useMemo } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import type { Product } from "@/types";

type SortOption = "default" | "price-asc" | "price-desc" | "rating" | "name";

interface ProductGridProps {
  products: Product[];
  showSort?: boolean;
}

export function ProductGrid({ products, showSort = true }: ProductGridProps) {
  const [sort, setSort] = useState<SortOption>("default");

  const sorted = useMemo(() => {
    const arr = [...products];
    switch (sort) {
      case "price-asc":
        return arr.sort((a, b) => a.price - b.price);
      case "price-desc":
        return arr.sort((a, b) => b.price - a.price);
      case "rating":
        return arr.sort((a, b) => b.rating - a.rating);
      case "name":
        return arr.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return arr;
    }
  }, [products, sort]);

  return (
    <div>
      {showSort && (
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted">
            Showing <span className="text-white font-medium">{products.length}</span> results
          </p>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="bg-surface border border-border rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-gold/40 cursor-pointer"
          >
            <option value="default">Default sorting</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
            <option value="name">Alphabetical</option>
          </select>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {sorted.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center py-20 text-muted">
          <p className="text-lg">No products found.</p>
        </div>
      )}
    </div>
  );
}
