import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { cartService } from '../services/cartService';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState({ items: [], totalItems: 0, subtotal: 0 });
  const [loading, setLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart({ items: [], totalItems: 0, subtotal: 0 });
      return;
    }
    try {
      setLoading(true);
      const { data } = await cartService.get();
      setCart(data.data || { items: [], totalItems: 0, subtotal: 0 });
    } catch {
      setCart({ items: [], totalItems: 0, subtotal: 0 });
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addToCart = async (productId, quantity = 1) => {
    const { data } = await cartService.addItem(productId, quantity);
    setCart(data.data);
    return data.data;
  };

  const updateQuantity = async (itemId, quantity) => {
    const { data } = await cartService.updateItem(itemId, quantity);
    setCart(data.data);
    return data.data;
  };

  const removeItem = async (itemId) => {
    const { data } = await cartService.removeItem(itemId);
    setCart(data.data);
    return data.data;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        totalItems: cart.totalItems || 0,
        addToCart,
        updateQuantity,
        removeItem,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
