import React, { createContext, useContext, useState, useEffect } from 'react';
import type { Product } from '../services/productService';

export interface CartExtra {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  key: string;
  product: Product;
  quantity: number;
  extras?: CartExtra[];
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: Product, quantity?: number, extras?: CartExtra[]) => void;
  removeFromCart: (itemKey: string) => void;
  updateQuantity: (itemKey: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const STORAGE_KEY = 'revotek_cart';

const buildItemKey = (productId: string, extras: CartExtra[] = []) => {
  const sortedExtras = [...extras].sort((a, b) => a.id.localeCompare(b.id));
  const extrasPart = sortedExtras.map(extra => extra.id).join('|');
  return `${productId}:${extrasPart}`;
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Carregar carrinho inicial do LocalStorage
  useEffect(() => {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      try {
        setCartItems(JSON.parse(data));
      } catch (e) {
        console.error('Erro ao ler carrinho do localStorage', e);
      }
    }
  }, []);

  const saveCart = (items: CartItem[]) => {
    setCartItems(items);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  };

  const addToCart = (product: Product, quantity = 1, extras: CartExtra[] = []) => {
    const itemKey = buildItemKey(product.id, extras);
    const existingIndex = cartItems.findIndex(item => item.key === itemKey);
    const newItems = [...cartItems];

    if (existingIndex > -1) {
      const newQty = newItems[existingIndex].quantity + quantity;
      newItems[existingIndex].quantity = Math.min(newQty, product.stock);
    } else {
      newItems.push({
        key: itemKey,
        product,
        quantity: Math.min(quantity, product.stock),
        extras: extras.length > 0 ? extras : undefined,
      });
    }

    saveCart(newItems);
    setIsCartOpen(true);
  };

  const removeFromCart = (itemKey: string) => {
    const filtered = cartItems.filter(item => item.key !== itemKey);
    saveCart(filtered);
  };

  const updateQuantity = (itemKey: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemKey);
      return;
    }

    const items = cartItems.map(item => {
      if (item.key === itemKey) {
        return { ...item, quantity: Math.min(quantity, item.product.stock) };
      }
      return item;
    });

    saveCart(items);
  };

  const clearCart = () => {
    saveCart([]);
  };

  const cartTotal = cartItems.reduce((total, item) => {
    const extrasTotal = item.extras?.reduce((sum, extra) => sum + extra.price, 0) ?? 0;
    return total + (item.product.price + extrasTotal) * item.quantity;
  }, 0);

  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart deve ser usado dentro de um CartProvider');
  }
  return context;
};
