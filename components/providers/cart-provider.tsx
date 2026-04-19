"use client";

import {
  createContext,
  startTransition,
  useContext,
  useState,
  type PropsWithChildren
} from "react";
import type { LaptopProduct } from "@/lib/products";

type CartItem = LaptopProduct & {
  quantity: number;
  selectedColor: string;
};

type CartContextValue = {
  items: CartItem[];
  isOpen: boolean;
  totalItems: number;
  subtotal: number;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: LaptopProduct, selectedColor?: string) => void;
  removeItem: (slug: string, selectedColor: string) => void;
  updateQuantity: (slug: string, selectedColor: string, quantity: number) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: PropsWithChildren) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  const addItem = (product: LaptopProduct, selectedColor = "space gray") => {
    setItems((current) => {
      const existing = current.find(
        (item) => item.slug === product.slug && item.selectedColor === selectedColor
      );

      if (existing) {
        return current.map((item) =>
          item.slug === product.slug && item.selectedColor === selectedColor
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1, selectedColor }];
    });

    startTransition(() => {
      setIsOpen(true);
    });
  };

  const removeItem = (slug: string, selectedColor: string) => {
    setItems(
      (current) =>
        current.filter(
          (item) => !(item.slug === slug && item.selectedColor === selectedColor)
        )
    );
  };

  const updateQuantity = (slug: string, selectedColor: string, quantity: number) => {
    setItems((current) =>
      current
        .map((item) =>
          item.slug === slug && item.selectedColor === selectedColor
            ? { ...item, quantity }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const totalItems = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce((total, item) => total + item.quantity * item.price, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        totalItems,
        subtotal,
        openCart: () => setIsOpen(true),
        closeCart: () => setIsOpen(false),
        addItem,
        removeItem,
        updateQuantity
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}
