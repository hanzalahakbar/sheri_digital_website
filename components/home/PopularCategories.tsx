"use client";

import Link from "next/link";
import { categories } from "@/data/categories";
import {
  Brain, Shield, Tv, GraduationCap, Share2, Palette, Linkedin,
  ShieldCheck, Monitor, Cloud, Music, Zap, Gamepad2, Code, Infinity, Package,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Brain, Shield, Tv, GraduationCap, Share2, Palette, Linkedin,
  ShieldCheck, Monitor, Cloud, Music, Zap, Gamepad2, Code, Infinity,
};

function getIcon(name: string): LucideIcon {
  return iconMap[name] || Package;
}

export function PopularCategories() {
  return (
    <section className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-10 animate-fade-in-up">
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl font-bold">
          Popular <span className="text-gold">Categories</span>
        </h2>
        <p className="text-muted mt-2">Browse our wide range of digital products</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {categories.map((cat, i) => {
          const Icon = getIcon(cat.icon);
          return (
            <div
              key={cat.slug}
              className="animate-fade-in-up"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <Link
                href={`/product-category/${cat.slug}`}
                className="flex flex-col items-center gap-3 p-5 bg-surface border border-border rounded-2xl hover:border-gold/30 hover:bg-elevated transition-all duration-300 group"
              >
                <div className="p-3 bg-gold/10 rounded-xl group-hover:bg-gold/20 transition-colors">
                  <Icon size={24} className="text-gold" />
                </div>
                <span className="text-sm font-medium text-white/90 text-center">
                  {cat.name}
                </span>
                {/* Product count hidden — now dynamic via DB */}
              </Link>
            </div>
          );
        })}
      </div>
    </section>
  );
}
