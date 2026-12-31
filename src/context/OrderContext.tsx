import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  detail?: string;
}

interface OrderContextValue {
  items: CartItem[];
  totalCount: number;
  totalPrice: number;
  addItem: (item: Omit<CartItem, 'qty'>) => void;
  addMultiple: (items: Omit<CartItem, 'qty'>[]) => void;
  updateQty: (id: string, delta: number) => void;
  clearCart: () => void;
  getQty: (id: string) => number;
  lastAdded: string | null;
}

const OrderContext = createContext<OrderContextValue | null>(null);

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  const addItem = useCallback((item: Omit<CartItem, 'qty'>) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setLastAdded(item.name);
    window.setTimeout(() => setLastAdded(null), 1500);
  }, []);

  const addMultiple = useCallback((newItems: Omit<CartItem, 'qty'>[]) => {
    setItems((prev) => {
      const copy = [...prev];
      newItems.forEach((ni) => {
        const idx = copy.findIndex((c) => c.id === ni.id);
        if (idx >= 0) copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 };
        else copy.push({ ...ni, qty: 1 });
      });
      return copy;
    });
    setLastAdded(`${newItems.length} items`);
    window.setTimeout(() => setLastAdded(null), 1500);
  }, []);

  const updateQty = useCallback((id: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const clearCart = useCallback(() => setItems([]), []);
  const getQty = useCallback((id: string) => items.find((i) => i.id === id)?.qty ?? 0, [items]);
  const totalCount = useMemo(() => items.reduce((s, i) => s + i.qty, 0), [items]);
  const totalPrice = useMemo(() => items.reduce((s, i) => s + i.price * i.qty, 0), [items]);

  return (
    <OrderContext.Provider
      value={{ items, totalCount, totalPrice, addItem, addMultiple, updateQty, clearCart, getQty, lastAdded }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const ctx = useContext(OrderContext);
  if (!ctx) throw new Error('useOrder must be used inside OrderProvider');
  return ctx;
};
