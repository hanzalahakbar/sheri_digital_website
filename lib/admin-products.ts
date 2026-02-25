import { createClient } from "@/lib/supabase";
import type { Product } from "@/types";

export type DbProduct = {
  id: string;
  name: string;
  slug: string;
  price: number;
  original_price: number | null;
  image_url: string;
  description: string;
  category: string;
  stock: string;
  created_at: string;
};

function getSupabase() {
  return createClient();
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function uploadProductImage(
  file: File
): Promise<{ url: string | null; error: string | null }> {
  const supabase = getSupabase();
  const timestamp = Date.now();
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const filePath = `${timestamp}-${safeName}`;

  const { error } = await supabase.storage
    .from("product-images")
    .upload(filePath, file);

  if (error) {
    return { url: null, error: error.message };
  }

  const { data: urlData } = supabase.storage
    .from("product-images")
    .getPublicUrl(filePath);

  return { url: urlData.publicUrl, error: null };
}

export async function getDbProducts(): Promise<{
  data: DbProduct[];
  error: string | null;
}> {
  const { data, error } = await getSupabase()
    .from("db_products")
    .select("id, name, slug, price, original_price, image_url, description, category, stock, created_at")
    .order("created_at", { ascending: false });

  return {
    data: (data as DbProduct[]) ?? [],
    error: error?.message ?? null,
  };
}

export async function getDbProduct(id: string): Promise<{
  data: DbProduct | null;
  error: string | null;
}> {
  const { data, error } = await getSupabase()
    .from("db_products")
    .select("id, name, slug, price, original_price, image_url, description, category, stock, created_at")
    .eq("id", id)
    .single();

  return {
    data: data as DbProduct | null,
    error: error?.message ?? null,
  };
}

export async function createDbProduct(product: {
  name: string;
  price: number;
  original_price?: number | null;
  image_url: string;
  description: string;
  category: string;
  stock: string;
}): Promise<{ data: DbProduct | null; error: string | null }> {
  const supabase = getSupabase();

  // Check auth state
  const { data: authData } = await supabase.auth.getUser();
  if (!authData?.user) {
    return { data: null, error: "Not authenticated. Please sign in again." };
  }

  const { data, error } = await supabase
    .from("db_products")
    .insert({
      ...product,
      slug: slugify(product.name),
    })
    .select()
    .single();

  if (error) {
    console.error("Create product error:", error);
  }

  return {
    data: data as DbProduct | null,
    error: error?.message ?? null,
  };
}

export async function updateDbProduct(
  id: string,
  product: {
    name?: string;
    price?: number;
    original_price?: number | null;
    image_url?: string;
    description?: string;
    category?: string;
    stock?: string;
  }
): Promise<{ error: string | null }> {
  try {
    const supabase = getSupabase();

    const { data: authData } = await supabase.auth.getUser();
    if (!authData?.user) {
      return { error: "Not authenticated. Please sign in again." };
    }

    const updates: Record<string, unknown> = { ...product };
    if (product.name) {
      updates.slug = slugify(product.name);
    }

    const { error } = await supabase
      .from("db_products")
      .update(updates)
      .eq("id", id)
      .select();

    if (error) {
      console.error("Update product error:", error);
    }

    return { error: error?.message ?? null };
  } catch (err) {
    console.error("[updateDbProduct] Exception:", err);
    return { error: err instanceof Error ? err.message : "Failed to update product" };
  }
}

export async function deleteDbProduct(id: string): Promise<{ error: string | null }> {
  const { error } = await getSupabase()
    .from("db_products")
    .delete()
    .eq("id", id);

  return { error: error?.message ?? null };
}

export function dbProductToProduct(dbProduct: DbProduct): Product {
  return {
    id: dbProduct.id,
    slug: dbProduct.slug,
    name: dbProduct.name,
    price: dbProduct.price,
    originalPrice: dbProduct.original_price ?? undefined,
    category: [dbProduct.category],
    images: [],
    stock: dbProduct.stock === "In stock" ? "In stock" : "Out of stock",
    description: dbProduct.description,
    features: [],
    rating: 0,
    reviewCount: 0,
    image_url: dbProduct.image_url,
  };
}

export async function getDbFeaturedProducts(limit = 4): Promise<{
  data: DbProduct[];
  error: string | null;
}> {
  const { data, error } = await getSupabase()
    .from("db_products")
    .select("id, name, slug, price, original_price, image_url, description, category, stock, created_at")
    .order("created_at", { ascending: false })
    .limit(limit);

  return {
    data: (data as DbProduct[]) ?? [],
    error: error?.message ?? null,
  };
}

export async function getDbProductsByCategory(category: string, limit = 4): Promise<{
  data: DbProduct[];
  error: string | null;
}> {
  const { data, error } = await getSupabase()
    .from("db_products")
    .select("id, name, slug, price, original_price, image_url, description, category, stock, created_at")
    .eq("category", category)
    .order("created_at", { ascending: false })
    .limit(limit);

  return {
    data: (data as DbProduct[]) ?? [],
    error: error?.message ?? null,
  };
}

export async function getDbRelatedProducts(category: string, excludeId: string, limit = 4): Promise<{
  data: DbProduct[];
  error: string | null;
}> {
  const { data, error } = await getSupabase()
    .from("db_products")
    .select("id, name, slug, price, original_price, image_url, description, category, stock, created_at")
    .eq("category", category)
    .neq("id", excludeId)
    .order("created_at", { ascending: false })
    .limit(limit);

  return {
    data: (data as DbProduct[]) ?? [],
    error: error?.message ?? null,
  };
}

export async function getDbProductBySlug(slug: string): Promise<{
  data: DbProduct | null;
  error: string | null;
}> {
  const { data, error } = await getSupabase()
    .from("db_products")
    .select("id, name, slug, price, original_price, image_url, description, category, stock, created_at")
    .eq("slug", slug)
    .single();

  return {
    data: data as DbProduct | null,
    error: error?.message ?? null,
  };
}
