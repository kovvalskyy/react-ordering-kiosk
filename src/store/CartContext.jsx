import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { buildSignature, clampQty } from '@/lib/helpers';

const CartContext = createContext(null);

function toId() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  const addItem = useCallback((itemData) => {
    setItems((prevItems) => {
      const signature = buildSignature(itemData.productId, itemData.variantId, {
        removedIngredientIds: itemData.removedIngredientIds || [],
        selectedAddonIds: itemData.selectedAddonIds || []
      });

      const existing = prevItems.find((item) => item.signature === signature);
      if (existing) {
        return prevItems.map((item) => {
          if (item.signature !== signature) {
            return item;
          }

          return {
            ...item,
            qty: item.qty + clampQty(itemData.qty || 1)
          };
        });
      }

      return [
        ...prevItems,
        {
          ...itemData,
          id: toId(),
          signature,
          qty: clampQty(itemData.qty || 1)
        }
      ];
    });
  }, []);

  const removeItem = useCallback((itemId) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== itemId));
  }, []);

  const setQty = useCallback((itemId, nextQty) => {
    const safeQty = Math.floor(Number(nextQty));

    if (safeQty <= 0) {
      setItems((prevItems) => prevItems.filter((item) => item.id !== itemId));
      return;
    }

    setItems((prevItems) =>
      prevItems.map((item) => {
        if (item.id !== itemId) {
          return item;
        }

        return {
          ...item,
          qty: clampQty(safeQty)
        };
      })
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.qty, 0);
    const count = items.reduce((sum, item) => sum + item.qty, 0);

    return {
      subtotal: Math.round(subtotal * 100) / 100,
      count
    };
  }, [items]);

  const value = useMemo(
    () => ({
      items,
      addItem,
      removeItem,
      setQty,
      clearCart,
      totals
    }),
    [items, addItem, removeItem, setQty, clearCart, totals]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCartContext() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCartContext must be used within CartProvider');
  }
  return context;
}
