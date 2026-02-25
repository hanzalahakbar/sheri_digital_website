"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Heart, User, Menu } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { useAuth } from "@/context/AuthContext";
import dynamic from "next/dynamic";
import { SearchBar } from "@/components/common/SearchBar";
import { UserMenu } from "@/components/auth/UserMenu";

const CartDrawer = dynamic(
  () => import("@/components/common/CartDrawer").then((m) => m.CartDrawer),
  { ssr: false }
);
const MobileNav = dynamic(
  () => import("@/components/layout/MobileNav").then((m) => m.MobileNav),
  { ssr: false }
);
const AuthModal = dynamic(
  () => import("@/components/auth/AuthModal").then((m) => m.AuthModal),
  { ssr: false }
);
import { formatPrice } from "@/lib/utils";

export function Navbar() {
  const { cartCount, cartTotal } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, isLoading } = useAuth();
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/80 backdrop-blur-xl border-b border-border shadow-lg shadow-black/20"
            : "bg-background border-b border-border"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16 gap-4">
          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 hover:bg-elevated rounded-lg cursor-pointer"
          >
            <Menu size={22} />
          </button>

          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/logo.webp"
              alt="Sheri Digital Store"
              width={140}
              height={40}
              className="h-9 w-auto"
              priority
            />
          </Link>

          {/* Search */}
          <div className="hidden md:block flex-1 max-w-md">
            <SearchBar />
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-1">
            <Link
              href="/wishlist"
              className="relative p-2.5 hover:bg-elevated rounded-lg transition-colors"
            >
              <Heart size={20} className="text-muted" />
              {mounted && wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-gold text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <button
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-2 p-2.5 hover:bg-elevated rounded-lg transition-colors cursor-pointer"
            >
              <ShoppingCart size={20} className="text-muted" />
              {mounted && cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-gold text-black text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
              <span className="hidden sm:block text-sm text-gold font-medium" suppressHydrationWarning>
                {mounted ? formatPrice(cartTotal) : formatPrice(0)}
              </span>
            </button>

            {/* Auth: User icon or UserMenu */}
            {isLoading ? (
              <div className="p-2.5">
                <div className="w-5 h-5 rounded-full bg-elevated animate-pulse" />
              </div>
            ) : user ? (
              <UserMenu />
            ) : (
              <button
                onClick={() => setAuthOpen(true)}
                className="p-2.5 hover:bg-elevated rounded-lg transition-colors cursor-pointer"
              >
                <User size={20} className="text-muted" />
              </button>
            )}
          </div>
        </div>

        {/* Mobile search */}
        <div className="md:hidden px-4 pb-3">
          <SearchBar />
        </div>
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
}
