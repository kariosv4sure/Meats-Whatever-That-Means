import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, MessageCircle, Tag, ArrowRight, Loader2 } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';
import { formatPrice } from '@/data/products';
import { useAuth } from '@/contexts/AuthContext';

const CartSidebar: React.FC = () => {
  const {
    items, removeFromCart, updateQuantity, clearCart,
    totalItems, totalPrice, isCartOpen, setIsCartOpen,
    valentineDiscount, promoCode, setPromoCode, applyPromo,
    cartLoading,
  } = useCart();
  const { user } = useAuth();
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState(false);


  const handleApplyPromo = () => {
    const success = applyPromo();
    if (success) {
      setPromoSuccess(true);
      setPromoError('');
    } else {
      setPromoError('Invalid promo code. Try VALENTINE15');
      setPromoSuccess(false);
    }
  };

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleWhatsAppCheckout = () => {
    const itemsList = items.map(item =>
      `${item.quantity}x ${item.product.name} (${item.product.weight}) - ${formatPrice(item.product.price * item.quantity)}`
    ).join('%0A');
    const message = `Hi! I'd like to order from SIVA PORKS 'n' MEATS:%0A%0A${itemsList}%0A%0ASubtotal: ${formatPrice(subtotal)}${valentineDiscount ? '%0AValentine Discount (15%): -' + formatPrice(Math.round(subtotal * 0.15)) : ''}%0ATotal: ${formatPrice(totalPrice)}%0A%0APlease confirm availability. Thank you!`;
    window.open(`https://wa.me/2347050917238?text=${message}`, '_blank');
  };

  return (
    <>
      {/* Overlay */}
      {isCartOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[80] transition-opacity duration-300"
          onClick={() => setIsCartOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white dark:bg-zinc-900 shadow-2xl z-[90] transform transition-transform duration-500 ease-out ${
          isCartOpen ? 'translate-x-0' : 'translate-x-full'
        } flex flex-col`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-700 to-orange-500 flex items-center justify-center">
              <ShoppingBag className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-lg text-gray-900 dark:text-white">Your Cart</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">{totalItems} item{totalItems !== 1 ? 's' : ''}</p>
            </div>
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
          >
            <X className="w-6 h-6 text-gray-500" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <ShoppingBag className="w-16 h-16 text-gray-300 dark:text-zinc-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-500 dark:text-gray-400">Cart is empty</h3>
              <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Add some premium cuts to get started!</p>
              <button
                onClick={() => setIsCartOpen(false)}
                className="mt-6 px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-700 to-orange-500 text-white font-medium hover:shadow-lg transition-all"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <>
              {items.map(item => (
                <div
                  key={item.product.id}
                  className="flex gap-4 p-3 rounded-xl bg-gray-50 dark:bg-zinc-800/50 hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors group"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-sm text-gray-900 dark:text-white truncate">{item.product.name}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{item.product.weight}</p>
                    <p className="font-bold text-orange-500 mt-1">{formatPrice(item.product.price * item.quantity)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-lg bg-white dark:bg-zinc-700 border border-gray-200 dark:border-zinc-600 flex items-center justify-center hover:bg-orange-50 dark:hover:bg-zinc-600 transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold text-gray-900 dark:text-white">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-lg bg-white dark:bg-zinc-700 border border-gray-200 dark:border-zinc-600 flex items-center justify-center hover:bg-orange-50 dark:hover:bg-zinc-600 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="ml-auto p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Promo Code */}
              <div className="pt-2">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      type="text"
                      value={promoCode}
                      onChange={e => { setPromoCode(e.target.value); setPromoError(''); setPromoSuccess(false); }}
                      placeholder="Promo code"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-sm text-gray-900 dark:text-white focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                  </div>
                  <button
                    onClick={handleApplyPromo}
                    className="px-4 py-2.5 rounded-xl bg-amber-800 hover:bg-amber-900 text-white text-sm font-medium transition-colors"
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="text-red-500 text-xs mt-1">{promoError}</p>}
                {promoSuccess && <p className="text-green-500 text-xs mt-1">15% Valentine's discount applied!</p>}
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-gray-100 dark:border-zinc-800 p-5 space-y-3">
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              {valentineDiscount && (
                <div className="flex justify-between text-sm text-green-500">
                  <span>Valentine's Discount (15%)</span>
                  <span>-{formatPrice(Math.round(subtotal * 0.15))}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-bold text-gray-900 dark:text-white pt-2 border-t border-gray-100 dark:border-zinc-800">
                <span>Total</span>
                <span className="text-orange-500">{formatPrice(totalPrice)}</span>
              </div>
            </div>

            <button
              onClick={handleWhatsAppCheckout}
              className="w-full py-3.5 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold flex items-center justify-center gap-2 shadow-lg shadow-green-600/25 hover:shadow-green-600/40 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              Checkout via WhatsApp
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={clearCart}
              className="w-full py-2.5 rounded-xl border border-gray-200 dark:border-zinc-700 text-gray-500 dark:text-gray-400 text-sm hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors"
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;
