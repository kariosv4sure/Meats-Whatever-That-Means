import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
import { Product, products as allProducts } from '@/data/products';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';

export interface CartItem {
  product: Product;
  quantity: number;
}

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  valentineDiscount: boolean;
  setValentineDiscount: (v: boolean) => void;
  promoCode: string;
  setPromoCode: (code: string) => void;
  applyPromo: () => boolean;
  cartLoading: boolean;
}

const CartContext = createContext<CartContextType | null>(null);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [valentineDiscount, setValentineDiscount] = useState(false);
  const [promoCode, setPromoCode] = useState('');
  const [cartLoading, setCartLoading] = useState(false);
  const syncingRef = useRef(false);
  const prevUserIdRef = useRef<string | null>(null);

  // Helper: find product by ID from our catalog (including valentine deals)
  const findProduct = (productId: number): Product | undefined => {
    return allProducts.find(p => p.id === productId);
  };

  // Load cart from DB when user logs in
  useEffect(() => {
    const userId = user?.id ?? null;

    // Only reload if user actually changed
    if (userId === prevUserIdRef.current) return;
    prevUserIdRef.current = userId;

    if (!userId) {
      // User logged out — clear cart
      setItems([]);
      return;
    }

    const loadCart = async () => {
      setCartLoading(true);
      try {
        const { data, error } = await supabase
          .from('cart_items')
          .select('product_id, quantity')
          .eq('user_id', userId);

        if (error) {
          console.error('Error loading cart:', error);
          setCartLoading(false);
          return;
        }

        if (data && data.length > 0) {
          const loaded: CartItem[] = [];
          for (const row of data) {
            const product = findProduct(row.product_id);
            if (product) {
              loaded.push({ product, quantity: row.quantity });
            }
          }
          setItems(loaded);
        } else {
          setItems([]);
        }
      } catch (err) {
        console.error('Cart load error:', err);
      }
      setCartLoading(false);
    };

    loadCart();
  }, [user?.id]);

  // Sync cart to DB (debounced)
  const syncToDb = useCallback(async (cartItems: CartItem[]) => {
    if (!user || syncingRef.current) return;
    syncingRef.current = true;

    try {
      // Delete all existing cart items for this user
      await supabase
        .from('cart_items')
        .delete()
        .eq('user_id', user.id);

      // Insert current items
      if (cartItems.length > 0) {
        const rows = cartItems.map(item => ({
          user_id: user.id,
          product_id: item.product.id,
          quantity: item.quantity,
          updated_at: new Date().toISOString(),
        }));

        await supabase.from('cart_items').insert(rows);
      }
    } catch (err) {
      console.error('Cart sync error:', err);
    }
    syncingRef.current = false;
  }, [user]);

  // Debounced sync whenever items change (only if user is logged in)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!user) return;
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      syncToDb(items);
    }, 800);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [items, user, syncToDb]);

  const addToCart = useCallback((product: Product) => {
    setItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  const removeFromCart = useCallback((productId: number) => {
    setItems(prev => prev.filter(item => item.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    if (quantity <= 0) {
      setItems(prev => prev.filter(item => item.product.id !== productId));
      return;
    }
    setItems(prev =>
      prev.map(item =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalPrice = valentineDiscount ? Math.round(subtotal * 0.85) : subtotal;

  const applyPromo = useCallback(() => {
    if (promoCode.toUpperCase() === 'VALENTINE15' || promoCode.toUpperCase() === 'LOVE2026') {
      setValentineDiscount(true);
      return true;
    }
    return false;
  }, [promoCode]);

  return (
    <CartContext.Provider
      value={{
        items, addToCart, removeFromCart, updateQuantity, clearCart,
        totalItems, totalPrice, isCartOpen, setIsCartOpen,
        valentineDiscount, setValentineDiscount, promoCode, setPromoCode, applyPromo,
        cartLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
};
