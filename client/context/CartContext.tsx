import { createContext, useContext, useMemo, useState, ReactNode } from "react";
import { products as allProducts, Product } from "@/data/products";

export type CartLine = {
  product: Product;
  quantity: number;
};

type CartContextValue = {
  items: CartLine[];
  count: number;
  subtotal: number;
  add: (product: Product, qty?: number) => void;
  remove: (productId: string) => void;
  update: (productId: string, qty: number) => void;
  clear: () => void;
  products: Product[];
};

const CartContext = createContext<CartContextValue | null>(null);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartLine[]>([]);

  const add: CartContextValue["add"] = (product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((l) => l.product.id === product.id);
      if (existing) {
        return prev.map((l) =>
          l.product.id === product.id ? { ...l, quantity: l.quantity + qty } : l,
        );
      }
      return [...prev, { product, quantity: qty }];
    });
  };

  const remove: CartContextValue["remove"] = (productId) => {
    setItems((prev) => prev.filter((l) => l.product.id !== productId));
  };

  const update: CartContextValue["update"] = (productId, qty) => {
    setItems((prev) =>
      prev
        .map((l) => (l.product.id === productId ? { ...l, quantity: qty } : l))
        .filter((l) => l.quantity > 0),
    );
  };

  const clear = () => setItems([]);

  const count = useMemo(() => items.reduce((s, l) => s + l.quantity, 0), [items]);
  const subtotal = useMemo(
    () => items.reduce((s, l) => s + l.quantity * l.product.price, 0),
    [items],
  );

  const value: CartContextValue = {
    items,
    count,
    subtotal,
    add,
    remove,
    update,
    clear,
    products: allProducts,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
};
