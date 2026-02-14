import React, { useState } from 'react';
import { ShoppingCart, Heart, Star, Eye, Plus, Check } from 'lucide-react';
import { Product, formatPrice } from '@/data/products';
import { useCart } from '@/contexts/CartContext';

interface ProductCardProps {
  product: Product;
  index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
  const { addToCart } = useCart();
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAdded, setIsAdded] = useState(false);
  const [showQuickView, setShowQuickView] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const badgeColors: Record<string, string> = {
    'Best Seller': 'bg-orange-500 text-white',
    'Premium': 'bg-amber-900 text-white',
    'Fresh Today': 'bg-green-500 text-white',
    "Chef's Choice": 'bg-purple-600 text-white',
    'Organic': 'bg-emerald-600 text-white',
    'Value Pack': 'bg-blue-600 text-white',
    'Valentine Special': 'bg-rose-500 text-white',
  };

  return (
    <>
      <div
        className="group relative bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-orange-500/10 dark:hover:shadow-orange-500/5 transition-all duration-500 hover:-translate-y-2 border border-gray-100 dark:border-zinc-800 hover:border-orange-200 dark:hover:border-orange-900/50"
        style={{ animationDelay: `${index * 80}ms` }}
      >
        {/* Image Container */}
        <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-zinc-800">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />

          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Badge */}
          {product.badge && (
            <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold ${badgeColors[product.badge] || 'bg-gray-800 text-white'} shadow-lg`}>
              {product.badge}
            </span>
          )}

          {/* Discount */}
          {product.originalPrice && (
            <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-red-500 text-white text-xs font-bold shadow-lg">
              -{Math.round((1 - product.price / product.originalPrice) * 100)}%
            </span>
          )}

          {/* Quick Actions */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0"
            style={{ top: product.originalPrice ? '44px' : '12px' }}
          >
            <button
              onClick={(e) => { e.stopPropagation(); setIsWishlisted(!isWishlisted); }}
              className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-300 hover:scale-110 ${
                isWishlisted
                  ? 'bg-red-500 text-white shadow-lg shadow-red-500/30'
                  : 'bg-white/90 dark:bg-zinc-800/90 text-gray-700 dark:text-gray-300 hover:bg-red-500 hover:text-white'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); setShowQuickView(true); }}
              className="w-9 h-9 rounded-full bg-white/90 dark:bg-zinc-800/90 flex items-center justify-center text-gray-700 dark:text-gray-300 hover:bg-orange-500 hover:text-white backdrop-blur-sm transition-all duration-300 hover:scale-110"
            >
              <Eye className="w-4 h-4" />
            </button>
          </div>

          {/* Add to Cart Button (bottom overlay) */}
          <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
            <button
              onClick={handleAddToCart}
              disabled={isAdded}
              className={`w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
                isAdded
                  ? 'bg-green-500 text-white shadow-lg shadow-green-500/30'
                  : 'bg-gradient-to-r from-amber-700 to-orange-500 hover:from-amber-800 hover:to-orange-600 text-white shadow-lg shadow-orange-500/30'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  Added!
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Add to Cart
                </>
              )}
            </button>
          </div>
        </div>

        {/* Info */}
        <div className="p-4">
          <div className="flex items-center gap-1 mb-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.floor(product.rating)
                    ? 'text-orange-400 fill-orange-400'
                    : 'text-gray-300 dark:text-zinc-600'
                }`}
              />
            ))}
            <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">({product.reviews})</span>
          </div>

          <h3 className="font-bold text-gray-900 dark:text-white text-sm leading-tight group-hover:text-orange-500 dark:group-hover:text-orange-400 transition-colors">
            {product.name}
          </h3>

          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{product.weight}</p>

          <div className="flex items-center gap-2 mt-3">
            <span className="text-lg font-black text-orange-500">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-sm text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>

          {/* Mobile add to cart */}
          <button
            onClick={handleAddToCart}
            disabled={isAdded}
            className={`lg:hidden w-full mt-3 py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all duration-300 ${
              isAdded
                ? 'bg-green-500 text-white'
                : 'bg-gradient-to-r from-amber-700 to-orange-500 text-white'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-4 h-4" />
                Added!
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>

      {/* Quick View Modal */}
      {showQuickView && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" onClick={() => setShowQuickView(false)}>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <div
            className="relative w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl overflow-hidden animate-modal-in"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2">
                <img src={product.image} alt={product.name} className="w-full h-64 md:h-full object-cover" />
              </div>
              <div className="md:w-1/2 p-6">
                {product.badge && (
                  <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${badgeColors[product.badge]} mb-3`}>
                    {product.badge}
                  </span>
                )}
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{product.name}</h3>
                <div className="flex items-center gap-1 mt-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(product.rating) ? 'text-orange-400 fill-orange-400' : 'text-gray-300'}`} />
                  ))}
                  <span className="text-sm text-gray-500 ml-1">{product.rating} ({product.reviews} reviews)</span>
                </div>
                <p className="text-gray-600 dark:text-gray-400 mt-3 text-sm leading-relaxed">{product.description}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Weight: {product.weight}</p>
                <div className="flex items-center gap-3 mt-4">
                  <span className="text-3xl font-black text-orange-500">{formatPrice(product.price)}</span>
                  {product.originalPrice && (
                    <span className="text-lg text-gray-400 line-through">{formatPrice(product.originalPrice)}</span>
                  )}
                </div>
                <button
                  onClick={handleAddToCart}
                  className="w-full mt-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-700 to-orange-500 hover:from-amber-800 hover:to-orange-600 text-white font-bold flex items-center justify-center gap-2 shadow-lg shadow-orange-500/25 transition-all duration-300"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </button>
                <button
                  onClick={() => setShowQuickView(false)}
                  className="w-full mt-2 py-2.5 rounded-xl border border-gray-200 dark:border-zinc-700 text-gray-500 dark:text-gray-400 text-sm hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
          <style>{`
            @keyframes modal-in { from { opacity: 0; transform: scale(0.95) translateY(20px); } to { opacity: 1; transform: scale(1) translateY(0); } }
            .animate-modal-in { animation: modal-in 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
          `}</style>
        </div>
      )}
    </>
  );
};

export default ProductCard;
