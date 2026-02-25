"use client";

import Link from "next/link";
import { X, Home, ShoppingBag, Tag, Info, Phone, BookOpen, Heart, ShoppingCart } from "lucide-react";
import { categories } from "@/data/categories";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
}

const navLinks = [
  { href: "/", label: "Home", icon: Home },
  { href: "/shop", label: "Shop", icon: ShoppingBag },
  { href: "/wishlist", label: "Wishlist", icon: Heart },
  { href: "/cart", label: "Cart", icon: ShoppingCart },
  { href: "/about-us", label: "About Us", icon: Info },
  { href: "/contact", label: "Contact", icon: Phone },
  { href: "/blog", label: "Blog", icon: BookOpen },
];

export function MobileNav({ open, onClose }: MobileNavProps) {
  return (
    <>
      {open && (
        <>
          <div
            onClick={onClose}
            className="overlay-backdrop animate-fade-in"
          />
          <div className="fixed top-0 left-0 bottom-0 w-72 bg-background border-r border-border z-50 flex flex-col overflow-y-auto animate-slide-in-left">
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <span className="font-[family-name:var(--font-space-grotesk)] text-lg font-bold">
                <span className="text-gold">Sheri</span> Digital
              </span>
              <button
                onClick={onClose}
                className="p-2 hover:bg-elevated rounded-lg cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Nav links */}
            <nav className="p-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={onClose}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-elevated transition-colors text-white/80 hover:text-white"
                >
                  <link.icon size={18} className="text-muted" />
                  <span className="text-sm font-medium">{link.label}</span>
                </Link>
              ))}
            </nav>

            {/* Categories */}
            <div className="px-4 py-2">
              <p className="text-xs text-muted uppercase tracking-wider font-medium mb-2">
                Categories
              </p>
            </div>
            <nav className="px-2 pb-4">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/product-category/${cat.slug}`}
                  onClick={onClose}
                  className="flex items-center gap-3 px-4 py-2 rounded-xl hover:bg-elevated transition-colors"
                >
                  <Tag size={14} className="text-gold/60" />
                  <span className="text-sm text-white/70">{cat.name}</span>
                </Link>
              ))}
            </nav>
          </div>
        </>
      )}
    </>
  );
}
