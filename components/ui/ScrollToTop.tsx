"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-24 right-6 z-40 p-3 bg-surface border border-border rounded-full hover:border-gold/30 hover:bg-elevated transition-all cursor-pointer animate-scale-in"
      aria-label="Scroll to top"
    >
      <ArrowUp size={20} className="text-gold" />
    </button>
  );
}
