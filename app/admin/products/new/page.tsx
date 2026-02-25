"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, Loader2 } from "lucide-react";
import { createDbProduct } from "@/lib/admin-products";
import { Button } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";
import ImageUpload from "@/components/admin/ImageUpload";

export default function NewProductPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    price: "",
    original_price: "",
    image_url: "",
    description: "",
    category: "",
    stock: "In stock",
  });

  const updateField = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) {
      setError("Product name is required");
      return;
    }

    setSaving(true);
    try {
      const { error, data } = await createDbProduct({
        name: form.name.trim(),
        price: parseInt(form.price) || 0,
        original_price: form.original_price ? parseInt(form.original_price) : null,
        image_url: form.image_url.trim(),
        description: form.description.trim(),
        category: form.category.trim(),
        stock: form.stock,
      });
      setSaving(false);

      if (error) {
        setError(error);
      } else if (data) {
        router.push("/admin/products");
      } else {
        setError("Product was not created. No data returned. Check RLS policies in Supabase.");
      }
    } catch (err) {
      setSaving(false);
      setError(`Unexpected error: ${err instanceof Error ? err.message : String(err)}`);
    }
  };

  return (
    <div>
      <Link
        href="/admin/products"
        className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-gold transition-colors mb-6"
      >
        <ChevronLeft size={16} />
        Back to Products
      </Link>

      <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold mb-6">
        Add New Product
      </h2>

      <GlassCard className="p-6 max-w-2xl">
        {error && (
          <div className="mb-4 p-3 bg-red/10 border border-red/20 rounded-xl text-sm text-red">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <FormField label="Product Name" required>
            <input
              type="text"
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="e.g. ChatGPT Plus Subscription"
              className="w-full px-4 py-2.5 bg-elevated border border-border rounded-xl text-white text-sm placeholder:text-muted/50 focus:outline-none focus:border-gold/50 transition-colors"
              required
            />
          </FormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Price (PKR)">
              <input
                type="number"
                value={form.price}
                onChange={(e) => updateField("price", e.target.value)}
                placeholder="e.g. 1500"
                min="0"
                className="w-full px-4 py-2.5 bg-elevated border border-border rounded-xl text-white text-sm placeholder:text-muted/50 focus:outline-none focus:border-gold/50 transition-colors"
              />
            </FormField>

            <FormField label="Original Price (PKR)">
              <input
                type="number"
                value={form.original_price}
                onChange={(e) => updateField("original_price", e.target.value)}
                placeholder="e.g. 3000 (for discount display)"
                min="0"
                className="w-full px-4 py-2.5 bg-elevated border border-border rounded-xl text-white text-sm placeholder:text-muted/50 focus:outline-none focus:border-gold/50 transition-colors"
              />
            </FormField>
          </div>

          <FormField label="Product Image">
            <ImageUpload
              value={form.image_url}
              onChange={(url) => updateField("image_url", url)}
            />
          </FormField>

          <FormField label="Category">
            <input
              type="text"
              value={form.category}
              onChange={(e) => updateField("category", e.target.value)}
              placeholder="e.g. AI Tools, VPN, Study/Educational"
              className="w-full px-4 py-2.5 bg-elevated border border-border rounded-xl text-white text-sm placeholder:text-muted/50 focus:outline-none focus:border-gold/50 transition-colors"
            />
          </FormField>

          <FormField label="Stock Status">
            <select
              value={form.stock}
              onChange={(e) => updateField("stock", e.target.value)}
              className="w-full px-4 py-2.5 bg-elevated border border-border rounded-xl text-white text-sm focus:outline-none focus:border-gold/50 transition-colors cursor-pointer"
            >
              <option value="In stock">In stock</option>
              <option value="Out of stock">Out of stock</option>
            </select>
          </FormField>

          <FormField label="Description">
            <textarea
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
              placeholder="Write a short description of the product..."
              rows={4}
              className="w-full px-4 py-2.5 bg-elevated border border-border rounded-xl text-white text-sm placeholder:text-muted/50 focus:outline-none focus:border-gold/50 transition-colors resize-none"
            />
          </FormField>

          <div className="flex items-center gap-3 pt-2">
            <Button type="submit" size="lg" disabled={saving}>
              {saving ? <Loader2 size={18} className="animate-spin" /> : "Add Product"}
            </Button>
            <Link href="/admin/products">
              <Button as="span" variant="secondary" size="lg">
                Cancel
              </Button>
            </Link>
          </div>
        </form>
      </GlassCard>
    </div>
  );
}

function FormField({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-sm text-muted mb-1.5">
        {label}
        {required && <span className="text-gold ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}
