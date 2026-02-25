import { createClient } from "@/lib/supabase";
import type { Order, OrderItem } from "@/types";

function getSupabase() {
  return createClient();
}

export async function createOrder(
  userId: string,
  items: OrderItem[],
  total: number
): Promise<{ data: Order | null; error: string | null }> {
  const { data, error } = await getSupabase()
    .from("orders")
    .insert({
      user_id: userId,
      items,
      total,
      whatsapp_sent: true,
      status: "pending",
    })
    .select()
    .single();

  return {
    data: data as Order | null,
    error: error?.message ?? null,
  };
}

export async function getUserOrders(
  userId: string
): Promise<{ data: Order[]; error: string | null }> {
  const { data, error } = await getSupabase()
    .from("orders")
    .select("id, user_id, status, total, items, whatsapp_sent, notes, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  return {
    data: (data as Order[]) ?? [],
    error: error?.message ?? null,
  };
}

export type OrderWithCustomer = Order & {
  customer_name: string | null;
  customer_email: string | null;
};

export async function getAllOrders(): Promise<{
  data: OrderWithCustomer[];
  error: string | null;
}> {
  const { data, error } = await getSupabase()
    .from("orders")
    .select("*, profiles(full_name)")
    .order("created_at", { ascending: false });

  if (error) {
    return { data: [], error: error.message };
  }

  // Map the joined profile data into a flat structure
  const orders: OrderWithCustomer[] = (data ?? []).map((row: Record<string, unknown>) => {
    const profiles = row.profiles as { full_name: string | null } | null;
    return {
      id: row.id as string,
      user_id: row.user_id as string,
      status: row.status as Order["status"],
      total: row.total as number,
      items: row.items as OrderItem[],
      whatsapp_sent: row.whatsapp_sent as boolean,
      notes: row.notes as string | null,
      created_at: row.created_at as string,
      customer_name: profiles?.full_name ?? null,
      customer_email: null,
    };
  });

  return { data: orders, error: null };
}

export async function updateOrderStatus(
  orderId: string,
  status: Order["status"]
): Promise<{ error: string | null }> {
  const { error } = await getSupabase()
    .from("orders")
    .update({ status })
    .eq("id", orderId);

  return { error: error?.message ?? null };
}
