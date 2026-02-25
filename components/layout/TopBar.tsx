"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Headphones, Globe, Award } from "lucide-react";
import { categories } from "@/data/categories";

export function TopBar() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-surface border-b border-border">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-10 text-sm">
        <div className="relative">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center gap-1.5 text-muted hover:text-white transition-colors cursor-pointer"
          >
            <span className="font-medium">All Categories</span>
            <ChevronDown
              size={14}
              className={`transition-transform ${open ? "rotate-180" : ""}`}
            />
          </button>
          {open && (
              <div className="absolute top-full left-0 mt-1 w-64 bg-surface border border-border rounded-xl shadow-2xl z-50 py-2 max-h-[400px] overflow-y-auto animate-drop-in">
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/product-category/${cat.slug}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between px-4 py-2 hover:bg-elevated transition-colors"
                  >
                    <span className="text-white/90">{cat.name}</span>
                    <span className="text-xs text-muted">
                      {cat.productCount}
                    </span>
                  </Link>
                ))}
              </div>
          )}
        </div>

        <div className="hidden md:flex items-center gap-6 text-muted">
          <div className="flex items-center gap-1.5">
            <Headphones size={14} className="text-gold" />
            <span>24/7 Support</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Globe size={14} className="text-gold" />
            <span>Worldwide</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Award size={14} className="text-gold" />
            <span>High Quality</span>
          </div>
        </div>
      </div>
    </div>
  );
}
