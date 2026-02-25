import type { Product, CartItem } from "@/types";

const WHATSAPP_NUMBER = "923352134788";

export function buildBuyNowLink(product: Product, qty: number = 1) {
  const total = product.price * qty;
  const message = `Hi, I want to order:\n*${product.name}*\nQuantity: ${qty}\nTotal: PKR ${total.toLocaleString()}\n\nPlease confirm availability.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildCartCheckoutLink(items: CartItem[]) {
  const lines = items.map(
    (item) =>
      `- ${item.product.name} x${item.quantity} = PKR ${(item.product.price * item.quantity).toLocaleString()}`
  );
  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const message = `Hi! I want to order the following:\n\n${lines.join("\n")}\n\n*Grand Total: PKR ${total.toLocaleString()}*\n\nPlease confirm availability and payment details.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildContactLink(subject?: string) {
  const message = subject
    ? `Hi, I want to inquire about: ${subject}`
    : "Hi, I'd like to get in touch.";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
