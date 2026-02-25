"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { User, Package, Settings, LogOut, Shield, ChevronDown } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export function UserMenu() {
  const { profile, signOut, isAdmin } = useAuth();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const initials = profile?.full_name
    ? profile.full_name
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "U";

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 p-2 hover:bg-elevated rounded-lg transition-colors cursor-pointer"
      >
        <div className="w-7 h-7 bg-gold/20 border border-gold/30 rounded-full flex items-center justify-center">
          <span className="text-xs font-bold text-gold">{initials}</span>
        </div>
        <ChevronDown
          size={14}
          className={`text-muted transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
          <div className="absolute right-0 top-full mt-2 w-56 bg-surface border border-border rounded-xl overflow-hidden shadow-xl shadow-black/30 z-50 animate-drop-in">
            {/* User info */}
            <div className="px-4 py-3 border-b border-border">
              <p className="text-sm font-medium truncate">
                {profile?.full_name || "User"}
              </p>
              <p className="text-xs text-muted truncate">{profile?.email}</p>
            </div>

            {/* Menu items */}
            <div className="py-1">
              <MenuLink
                href="/account/orders"
                icon={Package}
                label="My Orders"
                onClick={() => setOpen(false)}
              />
              <MenuLink
                href="/account"
                icon={Settings}
                label="Account Settings"
                onClick={() => setOpen(false)}
              />
              {isAdmin && (
                <MenuLink
                  href="/admin"
                  icon={Shield}
                  label="Admin Dashboard"
                  onClick={() => setOpen(false)}
                  highlight
                />
              )}
            </div>

            {/* Sign out */}
            <div className="border-t border-border py-1">
              <button
                onClick={() => {
                  signOut();
                  setOpen(false);
                }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-muted hover:text-red hover:bg-red/5 transition-colors cursor-pointer"
              >
                <LogOut size={16} />
                Sign Out
              </button>
            </div>
          </div>
      )}
    </div>
  );
}

function MenuLink({
  href,
  icon: Icon,
  label,
  onClick,
  highlight,
}: {
  href: string;
  icon: React.ComponentType<{ size: number }>;
  label: string;
  onClick: () => void;
  highlight?: boolean;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`flex items-center gap-3 px-4 py-2.5 text-sm transition-colors ${
        highlight
          ? "text-gold hover:bg-gold/5"
          : "text-muted hover:text-white hover:bg-white/5"
      }`}
    >
      <Icon size={16} />
      {label}
    </Link>
  );
}
