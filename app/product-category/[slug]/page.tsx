import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { categories } from "@/data/categories";
import { getDbProducts, dbProductToProduct } from "@/lib/admin-products";
import { ProductGrid } from "@/components/product/ProductGrid";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) return { title: "Category Not Found" };
  return {
    title: category.name,
    description: `Browse products in ${category.name} at Sheri Digital Store.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);

  if (!category) notFound();

  const { data: dbProducts } = await getDbProducts();
  const products = dbProducts
    .map(dbProductToProduct)
    .filter((p) => p.category.includes(slug));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted mb-8">
        <Link href="/" className="hover:text-gold transition-colors">Home</Link>
        <ChevronRight size={14} />
        <Link href="/shop" className="hover:text-gold transition-colors">Shop</Link>
        <ChevronRight size={14} />
        <span className="text-white">{category.name}</span>
      </nav>

      <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold mb-2">
        {category.name}
      </h1>
      <p className="text-muted mb-8">{products.length} products found</p>

      <ProductGrid products={products} />
    </div>
  );
}
