"use client";

import { MessageCircle } from "lucide-react";
export function WhatsAppFloatBtn() {
  return (
    <a
      href="https://wa.me/923352134788"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-14 h-14 bg-[#25D366] rounded-full shadow-lg shadow-[#25D366]/30 cursor-pointer transition-transform hover:scale-110 animate-fade-in-up"
      style={{ animationDelay: "1s" }}
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle size={24} className="text-white" />
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20" />
    </a>
  );
}
