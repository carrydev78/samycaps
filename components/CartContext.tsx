"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import type { CapProduct, HeadwearCategory } from "@/lib/products";

export interface CartItem {
  product: CapProduct;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  isCartOpen: boolean;
  searchQuery: string;
  selectedCategory: HeadwearCategory;
  totalItems: number;
  subtotal: number;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: HeadwearCategory) => void;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: CapProduct, color?: string, size?: string) => void;
  updateQuantity: (productId: string, color: string, delta: number) => void;
  removeItem: (productId: string, color: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] =
    useState<HeadwearCategory>("Todas");

  const addToCart = (product: CapProduct, color?: string, size?: string) => {
    const resolvedColor = color ?? product.colors[0]?.name ?? "Estándar";
    const resolvedSize = size ?? product.sizes[0] ?? "Única";

    setItems((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.product.id === product.id &&
          item.selectedColor === resolvedColor &&
          item.selectedSize === resolvedSize
      );
      if (existingIdx >= 0) {
        return prev.map((item, idx) =>
          idx === existingIdx
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          product,
          selectedColor: resolvedColor,
          selectedSize: resolvedSize,
          quantity: 1,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (productId: string, color: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.selectedColor === color
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (productId: string, color: string) => {
    setItems((prev) =>
      prev.filter(
        (item) =>
          !(item.product.id === productId && item.selectedColor === color)
      )
    );
  };

  const clearCart = () => setItems([]);

  const { totalItems, subtotal } = useMemo(() => {
    return items.reduce(
      (acc, item) => {
        acc.totalItems += item.quantity;
        acc.subtotal += item.product.price * item.quantity;
        return acc;
      },
      { totalItems: 0, subtotal: 0 }
    );
  }, [items]);

  const value: CartContextValue = {
    items,
    isCartOpen,
    searchQuery,
    selectedCategory,
    totalItems,
    subtotal,
    setSearchQuery,
    setSelectedCategory,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
