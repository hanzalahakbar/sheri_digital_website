import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { categories } from "@/data/categories";
import { ShopClient } from "./ShopClient";
import { getDbProducts, dbProductToProduct } from "@/lib/admin-products";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop",
  description: "Browse our complete collection of premium digital subscriptions and services.",
};

export default async function ShopPage() {
  const { data: dbProducts } = await getDbProducts();
  const allProducts = dbProducts.map(dbProductToProduct);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted mb-8">
        <Link href="/" className="hover:text-gold transition-colors">Home</Link>
        <ChevronRight size={14} />
        <span className="text-white">Shop</span>
      </nav>

      <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold mb-8">
        All <span className="text-gold">Products</span>
      </h1>

      <ShopClient products={allProducts} categories={categories} />
    </div>
  );
}
