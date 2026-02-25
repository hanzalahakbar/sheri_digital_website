"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/types";

export function SearchBar() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const [dbProducts, setDbProducts] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Fetch DB products once on mount via REST API
  useEffect(() => {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
    if (!supabaseUrl || !supabaseKey) return;

    fetch(
      `${supabaseUrl}/rest/v1/db_products?select=id,name,slug,price,original_price,image_url,description,category,stock,created_at&order=created_at.desc`,
      {
        headers: {
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
      }
    )
      .then((res) => res.json())
      .then((data: Array<Record<string, unknown>>) => {
        if (Array.isArray(data) && data.length > 0) {
          const converted: Product[] = data.map((p) => ({
            id: p.id as string,
            slug: p.slug as string,
            name: p.name as string,
            price: p.price as number,
            originalPrice: (p.original_price as number | null) ?? undefined,
            category: [p.category as string],
            images: [],
            stock: p.stock === "In stock" ? "In stock" : ("Out of stock" as const),
            description: p.description as string,
            features: [],
            rating: 0,
            reviewCount: 0,
            image_url: p.image_url as string,
          }));
          setDbProducts(converted);
        }
      })
      .catch(() => {});
  }, []);

  const results = useMemo(() => {
    if (query.length < 2) return [];
    const q = query.toLowerCase();
    return dbProducts
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.some((c) => c.toLowerCase().includes(q))
      )
      .slice(0, 6);
  }, [query, dbProducts]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setFocused(false);
        inputRef.current?.blur();
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <div className="relative flex-1 max-w-md">
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 200)}
          placeholder="Search products..."
          className="w-full pl-10 pr-8 py-2 bg-elevated border border-border rounded-xl text-sm text-white placeholder:text-muted focus:outline-none focus:border-gold/40 transition-colors"
        />
        {query && (
          <button
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-white cursor-pointer"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {focused && results.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-surface border border-border rounded-xl shadow-2xl z-50 overflow-hidden animate-drop-in">
            {results.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                className="flex items-center gap-3 px-4 py-3 hover:bg-elevated transition-colors"
              >
                <SearchThumbnail product={product} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate">{product.name}</p>
                  <p className="text-xs text-gold font-medium">
                    {formatPrice(product.price)}
                  </p>
                </div>
              </Link>
            ))}
            <Link
              href={`/shop?q=${encodeURIComponent(query)}`}
              className="block px-4 py-2.5 text-center text-sm text-gold hover:bg-elevated transition-colors border-t border-border"
            >
              View all results
            </Link>
          </div>
      )}
    </div>
  );
}

function SearchThumbnail({ product }: { product: Product }) {
  if (product.image_url) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={product.image_url}
        alt={product.name}
        className="w-10 h-10 rounded-lg object-cover flex-shrink-0"
      />
    );
  }

  return (
    <div className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center bg-gold/10">
      <span className="text-xs font-bold text-gold">
        {product.name.split(" ").map(w => w[0]).slice(0, 2).join("")}
      </span>
    </div>
  );
}
