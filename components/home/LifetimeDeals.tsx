"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { Button } from "@/components/ui/Button";
import { Infinity, ArrowRight } from "lucide-react";
import type { Product } from "@/types";

interface LifetimeDealsProps {
  products: Product[];
}

export function LifetimeDeals({ products }: LifetimeDealsProps) {
  const [dealEndDate, setDealEndDate] = useState<Date | null>(null);

  useEffect(() => {
    setDealEndDate(new Date(Date.now() + 14 * 24 * 60 * 60 * 1000));
  }, []);

  if (products.length === 0) return null;

  return (
    <section className="relative py-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-gold/5 via-surface to-gold/5" />

      <div className="max-w-7xl mx-auto px-4 relative">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left promo banner */}
          <div className="bg-surface border border-border rounded-2xl p-8 flex flex-col justify-center animate-fade-in-up">
            <div className="flex items-center gap-2 text-gold mb-4">
              <Infinity size={28} />
              <span className="text-sm font-bold uppercase tracking-wider">
                Lifetime Deals
              </span>
            </div>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold leading-tight">
              Pay Once,<br />
              <span className="text-gold">Use Forever</span>
            </h2>
            <p className="text-muted mt-3 text-sm">
              No recurring fees. Get premium software with a single payment and
              lifetime access.
            </p>
            <div className="mt-6">
              {dealEndDate && <CountdownTimer targetDate={dealEndDate} />}
            </div>
            <Link href="/product-category/lifetime-deals" className="mt-6">
              <Button as="span" size="md">
                View All Offers <ArrowRight size={16} />
              </Button>
            </Link>
          </div>

          {/* Right product cards */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
