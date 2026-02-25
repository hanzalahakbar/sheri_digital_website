import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getDbProductBySlug, getDbRelatedProducts, dbProductToProduct } from "@/lib/admin-products";
import { ImageGallery } from "@/components/product/ImageGallery";
import { ProductDetail } from "@/components/product/ProductDetail";
import { ReviewSection } from "@/components/product/ReviewSection";
import { RelatedProducts } from "@/components/product/RelatedProducts";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

async function resolveProduct(slug: string) {
  const { data: dbProduct } = await getDbProductBySlug(slug);
  if (dbProduct) return dbProductToProduct(dbProduct);
  return null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await resolveProduct(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: product.description.slice(0, 160),
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await resolveProduct(slug);

  if (!product) notFound();

  const { data: relatedDb } = await getDbRelatedProducts(
    product.category[0],
    product.id,
    4
  );
  const relatedProducts = relatedDb.map(dbProductToProduct);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted mb-8">
        <Link href="/" className="hover:text-gold transition-colors">
          Home
        </Link>
        <ChevronRight size={14} />
        <Link href="/shop" className="hover:text-gold transition-colors">
          Shop
        </Link>
        <ChevronRight size={14} />
        <span className="text-white truncate max-w-[200px]">{product.name}</span>
      </nav>

      {/* Product layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <ImageGallery
          images={product.images}
          badge={product.badge}
          productName={product.name}
          productSlug={product.slug}
          imageUrl={product.image_url}
        />
        <ProductDetail product={product} />
      </div>

      {/* Description + Reviews */}
      <ReviewSection product={product} />

      {/* Related */}
      <RelatedProducts products={relatedProducts} />
    </div>
  );
}
