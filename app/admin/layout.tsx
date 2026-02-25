"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, Package, ShoppingBag, LogOut, Loader2 } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const navItems = [
  { href: "/admin", label: "Orders", icon: Package },
  { href: "/admin/products", label: "Products", icon: ShoppingBag },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, profile, isAdmin, isLoading, signOut } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && (!user || !isAdmin)) {
      router.push("/");
    }
  }, [user, isAdmin, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 size={32} className="animate-spin text-gold" />
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <Shield size={48} className="mx-auto text-red mb-4" />
          <p className="text-lg font-medium">Access Denied</p>
          <p className="text-sm text-muted mt-1">Admin privileges required.</p>
        </div>
      </div>
    );
  }

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      {/* Topbar */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
        <div className="flex items-center gap-3">
          <Shield size={24} className="text-gold" />
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-xl font-bold">
            Admin <span className="text-gold">Dashboard</span>
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <div className="w-8 h-8 bg-gold/20 border border-gold/30 rounded-full flex items-center justify-center">
              <span className="text-xs font-bold text-gold">
                {profile?.full_name
                  ? profile.full_name.split(" ").map(w => w[0]).slice(0, 2).join("").toUpperCase()
                  : "A"}
              </span>
            </div>
            <span className="text-sm font-medium">{profile?.full_name || "Admin"}</span>
          </div>
          <button
            onClick={handleSignOut}
            className="flex items-center gap-2 px-3 py-2 text-sm text-muted hover:text-red hover:bg-red/5 rounded-lg transition-colors cursor-pointer"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-6">
        {/* Sidebar */}
        <nav className="flex lg:flex-col gap-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm transition-colors ${
                  isActive
                    ? "bg-gold/10 text-gold border border-gold/20"
                    : "text-muted hover:text-white hover:bg-elevated"
                }`}
              >
                <item.icon size={18} />
                {item.label}
              </Link>
            );
          })}

          {/* Logout in sidebar (visible on mobile) */}
          <button
            onClick={handleSignOut}
            className="lg:mt-auto flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-sm text-muted hover:text-red hover:bg-red/5 transition-colors cursor-pointer"
          >
            <LogOut size={18} />
            Logout
          </button>
        </nav>

        {/* Content */}
        <div>{children}</div>
      </div>
    </div>
  );
}
