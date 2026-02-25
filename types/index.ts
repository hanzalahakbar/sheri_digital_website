export type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  category: string[];
  images: string[];
  badge?: "Hot" | "Sale";
  discountPercent?: number;
  stock: "In stock" | "Out of stock";
  warranty?: string;
  description: string;
  features: string[];
  rating: number;
  reviewCount: number;
  image_url?: string;
};

export type Category = {
  slug: string;
  name: string;
  icon: string;
  productCount: number;
};

export type BlogPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  author: string;
  date: string;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type Review = {
  id: string;
  productId: string;
  author: string;
  rating: number;
  valueForMoney: number;
  durability: number;
  deliverySpeed: number;
  comment: string;
  pros?: string;
  cons?: string;
  date: string;
};

export type UserProfile = {
  id: string;
  email: string;
  full_name: string | null;
  phone: string | null;
  role: "customer" | "admin";
};

export type Order = {
  id: string;
  user_id: string;
  status: "pending" | "confirmed" | "delivered" | "cancelled";
  total: number;
  items: OrderItem[];
  whatsapp_sent: boolean;
  notes: string | null;
  created_at: string;
};

export type OrderItem = {
  product_id: string;
  product_name: string;
  product_slug: string;
  price: number;
  quantity: number;
};
