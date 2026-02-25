"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Plus, Search, Pencil, Trash2, Loader2, ShoppingBag, RefreshCw } from "lucide-react";
import { getDbProducts, deleteDbProduct, type DbProduct } from "@/lib/admin-products";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<DbProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    const { data } = await getDbProducts();
    setProducts(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    const { error } = await deleteDbProduct(deleteId);
    setDeleting(false);

    if (error) {
      setMessage({ type: "error", text: "Failed to delete product: " + error });
    } else {
      setProducts((prev) => prev.filter((p) => p.id !== deleteId));
      setMessage({ type: "success", text: "Product deleted successfully!" });
    }
    setDeleteId(null);
    setTimeout(() => setMessage(null), 3000);
  };

  const filtered = products.filter((p) => {
    if (!search) return true;
    const q = search.toLowerCase();
    return p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
  });

  return (
    <div>
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold">
          Products ({products.length})
        </h2>
        <Link href="/admin/products/new">
          <Button as="span" size="md">
            <Plus size={18} />
            Add Product
          </Button>
        </Link>
      </div>

      {/* Message */}
      {message && (
        <div
          className={`mb-4 p-3 rounded-xl text-sm border ${
            message.type === "success"
              ? "bg-green/10 border-green/20 text-green"
              : "bg-red/10 border-red/20 text-red"
          }`}
        >
          {message.text}
        </div>
      )}

      {/* Search + Refresh */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full pl-9 pr-4 py-2.5 bg-elevated border border-border rounded-xl text-sm text-white placeholder:text-muted/50 focus:outline-none focus:border-gold/50 transition-colors"
          />
        </div>
        <button
          onClick={fetchProducts}
          className="p-2.5 bg-elevated hover:bg-white/10 rounded-xl transition-colors cursor-pointer"
          title="Refresh"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
        </button>
      </div>

      {/* Products list */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <Loader2 size={32} className="animate-spin text-gold" />
        </div>
      ) : filtered.length === 0 ? (
        <GlassCard className="p-12 text-center">
          <ShoppingBag size={48} className="mx-auto text-border mb-4" />
          <p className="text-muted mb-4">
            {products.length === 0 ? "No products yet" : "No products match your search"}
          </p>
          {products.length === 0 && (
            <Link href="/admin/products/new">
              <Button as="span" size="sm">
                <Plus size={16} />
                Add Your First Product
              </Button>
            </Link>
          )}
        </GlassCard>
      ) : (
        <div className="space-y-3">
          {/* Desktop header */}
          <div className="hidden md:grid grid-cols-12 gap-4 px-5 py-2 text-xs text-muted uppercase tracking-wider">
            <div className="col-span-1">Image</div>
            <div className="col-span-3">Name</div>
            <div className="col-span-2">Price</div>
            <div className="col-span-2">Category</div>
            <div className="col-span-2">Stock</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>

          {filtered.map((product, i) => (
            <div
              key={product.id}
              className="animate-fade-in-up"
              style={{ animationDelay: `${i * 30}ms` }}
            >
              <GlassCard className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-4 items-center">
                  {/* Image */}
                  <div className="md:col-span-1">
                    {product.image_url ? (
                      <div className="w-12 h-12 rounded-lg overflow-hidden relative bg-elevated">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="w-full h-full object-cover"
                          onError={(e) => { e.currentTarget.style.display = "none"; }}
                        />
                      </div>
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-elevated flex items-center justify-center">
                        <ShoppingBag size={18} className="text-muted" />
                      </div>
                    )}
                  </div>

                  {/* Name */}
                  <div className="md:col-span-3">
                    <p className="text-sm font-medium truncate">{product.name}</p>
                  </div>

                  {/* Price */}
                  <div className="md:col-span-2">
                    <span className="md:hidden text-xs text-muted">Price: </span>
                    <span className="text-sm font-bold text-gold">
                      {product.price > 0 ? formatPrice(product.price) : "Contact"}
                    </span>
                    {product.original_price && product.original_price > product.price && (
                      <span className="ml-2 text-xs text-muted line-through">
                        {formatPrice(product.original_price)}
                      </span>
                    )}
                  </div>

                  {/* Category */}
                  <div className="md:col-span-2">
                    <span className="text-xs text-muted bg-elevated px-2 py-1 rounded">
                      {product.category || "Uncategorized"}
                    </span>
                  </div>

                  {/* Stock */}
                  <div className="md:col-span-2">
                    <span
                      className={`text-xs font-medium px-2 py-1 rounded-full border ${
                        product.stock === "In stock"
                          ? "bg-green/10 text-green border-green/20"
                          : "bg-red/10 text-red border-red/20"
                      }`}
                    >
                      {product.stock}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="md:col-span-2 flex items-center justify-end gap-2">
                    <Link href={`/admin/products/${product.id}/edit`} className="p-2 text-muted hover:text-gold hover:bg-gold/5 rounded-lg transition-colors cursor-pointer">
                      <Pencil size={16} />
                    </Link>
                    <button
                      onClick={() => setDeleteId(product.id)}
                      className="p-2 text-muted hover:text-red hover:bg-red/5 rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      )}

      {/* Delete confirmation modal */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
          <GlassCard className="p-6 max-w-sm w-full">
            <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold mb-2">
              Delete Product?
            </h3>
            <p className="text-sm text-muted mb-6">
              Are you sure you want to delete this product? This action cannot be undone.
            </p>
            <div className="flex items-center gap-3">
              <Button
                variant="secondary"
                size="sm"
                className="flex-1"
                onClick={() => setDeleteId(null)}
                disabled={deleting}
              >
                Cancel
              </Button>
              <Button
                variant="danger"
                size="sm"
                className="flex-1"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? <Loader2 size={16} className="animate-spin" /> : "Delete"}
              </Button>
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );
}
