"use client";

import { createContext, useContext, useReducer, useEffect, type ReactNode } from "react";
import type { Product } from "@/types";

type WishlistAction =
  | { type: "ADD_ITEM"; product: Product }
  | { type: "REMOVE_ITEM"; productId: string }
  | { type: "HYDRATE"; items: Product[] };

type WishlistState = {
  items: Product[];
};

type WishlistContextType = {
  items: Product[];
  wishlistCount: number;
  isInWishlist: (productId: string) => boolean;
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  toggleItem: (product: Product) => void;
};

const WishlistContext = createContext<WishlistContextType | null>(null);

function wishlistReducer(state: WishlistState, action: WishlistAction): WishlistState {
  switch (action.type) {
    case "ADD_ITEM": {
      if (state.items.find((item) => item.id === action.product.id)) {
        return state;
      }
      return { items: [...state.items, action.product] };
    }
    case "REMOVE_ITEM":
      return { items: state.items.filter((item) => item.id !== action.productId) };
    case "HYDRATE":
      return { items: action.items };
    default:
      return state;
  }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(wishlistReducer, { items: [] });

  useEffect(() => {
    const stored = localStorage.getItem("sheri-wishlist");
    if (stored) {
      try {
        dispatch({ type: "HYDRATE", items: JSON.parse(stored) });
      } catch {}
    }
  }, []);

  useEffect(() => {
    if (state.items.length > 0) {
      localStorage.setItem("sheri-wishlist", JSON.stringify(state.items));
    } else {
      localStorage.removeItem("sheri-wishlist");
    }
  }, [state.items]);

  const isInWishlist = (productId: string) =>
    state.items.some((item) => item.id === productId);

  const value: WishlistContextType = {
    items: state.items,
    wishlistCount: state.items.length,
    isInWishlist,
    addItem: (product) => dispatch({ type: "ADD_ITEM", product }),
    removeItem: (productId) => dispatch({ type: "REMOVE_ITEM", productId }),
    toggleItem: (product) => {
      if (isInWishlist(product.id)) {
        dispatch({ type: "REMOVE_ITEM", productId: product.id });
      } else {
        dispatch({ type: "ADD_ITEM", product });
      }
    },
  };

  return <WishlistContext value={value}>{children}</WishlistContext>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used within WishlistProvider");
  return context;
}
