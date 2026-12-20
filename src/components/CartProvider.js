"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getProduct } from "@/data/products";

const CartContext = createContext(null);
const KEY = "moreva-cart";
export const useCart = () => useContext(CartContext);

export default function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(saved)) setItems(saved.filter((i) => getProduct(i.handle) && i.qty > 0));
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {}
  }, [items, loaded]);

  const add = useCallback((handle, qty = 1) => {
    setItems((now) =>
      now.some((i) => i.handle === handle)
        ? now.map((i) => (i.handle === handle ? { ...i, qty: Math.min(20, i.qty + qty) } : i))
        : [...now, { handle, qty }]
    );
    setOpen(true);
  }, []);

  const setQty = useCallback((handle, qty) => {
    setItems((now) => (qty < 1 ? now.filter((i) => i.handle !== handle) : now.map((i) => (i.handle === handle ? { ...i, qty: Math.min(20, qty) } : i))));
  }, []);

  const value = useMemo(() => {
    const lines = items.map((i) => ({ ...i, product: getProduct(i.handle) }));
    return {
      lines, add, setQty, open, setOpen,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((n, l) => n + l.qty * l.product.price, 0),
    };
  }, [items, add, setQty, open]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
