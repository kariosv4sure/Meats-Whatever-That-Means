import React, { useState, useEffect } from 'react';
import { Heart, Clock, Gift, ArrowRight, Sparkles, Copy, Check } from 'lucide-react';
import { valentineDeals, formatPrice } from '@/data/products';
import { useCart } from '@/contexts/CartContext';

const ValentineBanner: React.FC = () => {
  const { addToCart } = useCart();
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const valentineEnd = new Date('2026-02-15T00:00:00').getTime();
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const diff = valentineEnd - now;
      if (diff <= 0) {
        clearInterval(timer);
        return;
      }
      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyCode = () => {
    navigator.clipboard.writeText('VALENTINE15');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddDeal = (deal: typeof valentineDeals[0]) => {
    addToCart({
      id: deal.id,
      name: deal.name,
      category: 'beef',
      price: deal.price,
      originalPrice: deal.originalPrice,
      weight: 'Gift Box',
      image: deal.image,
      description: deal.description,
      badge: 'Valentine Special',
      rating: 5.0,
      reviews: 0,
      inStock: true,
    });
  };

  return (
    <section id="valentine" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-rose-950 via-amber-950 to-zinc-950" />
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `radial-gradient(circle at 20% 50%, rgba(244, 63, 94, 0.3) 0%, transparent 50%),
                          radial-gradient(circle at 80% 50%, rgba(249, 115, 22, 0.3) 0%, transparent 50%)`
      }} />

      {/* Floating hearts */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute animate-float-heart"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 4}s`,
            }}
          >
            <Heart className={`w-${3 + Math.floor(Math.random() * 4)} h-${3 + Math.floor(Math.random() * 4)} text-rose-500/10`} />
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-500/20 border border-rose-500/30 mb-6">
            <Heart className="w-4 h-4 text-rose-400 fill-rose-400 animate-pulse" />
            <span className="text-rose-300 text-sm font-semibold">Valentine's Day Special</span>
            <Sparkles className="w-4 h-4 text-rose-400" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white">
            Love is in the <span className="bg-gradient-to-r from-rose-400 to-orange-400 bg-clip-text text-transparent">Meat</span>
          </h2>
          <p className="mt-4 text-rose-200/60 max-w-2xl mx-auto text-lg">
            Celebrate with premium cuts. Use code <span className="font-bold text-rose-300">VALENTINE15</span> for 15% off your entire order.
          </p>
        </div>

        {/* Countdown */}
        <div className="flex justify-center gap-3 sm:gap-4 mb-12">
          {[
            { value: timeLeft.days, label: 'Days' },
            { value: timeLeft.hours, label: 'Hours' },
            { value: timeLeft.minutes, label: 'Mins' },
            { value: timeLeft.seconds, label: 'Secs' },
          ].map((item, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center mb-2">
                <span className="text-2xl sm:text-3xl font-black text-white tabular-nums">
                  {String(item.value).padStart(2, '0')}
                </span>
              </div>
              <span className="text-xs text-rose-300/60 font-medium uppercase tracking-wider">{item.label}</span>
            </div>
          ))}
        </div>

        {/* Promo Code */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 border border-dashed border-rose-500/30 backdrop-blur-sm">
            <Gift className="w-5 h-5 text-rose-400" />
            <span className="text-white font-mono font-bold text-lg tracking-wider">VALENTINE15</span>
            <button
              onClick={handleCopyCode}
              className="p-2 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 transition-colors"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Deal Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {valentineDeals.map((deal, i) => (
            <div
              key={deal.id}
              className="group relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-rose-500/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-rose-500/10"
            >
              <div className="relative h-56 overflow-hidden">
                <img
                  src={deal.image}
                  alt={deal.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-rose-500 text-white text-xs font-bold shadow-lg">
                  Save {formatPrice(deal.originalPrice - deal.price)}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2">{deal.name}</h3>
                <p className="text-rose-200/50 text-sm mb-3">{deal.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {deal.items.map((item, j) => (
                    <span key={j} className="px-2.5 py-1 rounded-lg bg-white/5 text-rose-200/70 text-xs font-medium">
                      {item}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-black text-rose-400">{formatPrice(deal.price)}</span>
                    <span className="text-sm text-rose-300/40 line-through ml-2">{formatPrice(deal.originalPrice)}</span>
                  </div>
                  <button
                    onClick={() => handleAddDeal(deal)}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-orange-500 hover:from-rose-700 hover:to-orange-600 text-white font-semibold text-sm shadow-lg shadow-rose-500/25 hover:shadow-rose-500/40 transition-all duration-300 hover:scale-105"
                  >
                    Add to Cart
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes float-heart {
          0%, 100% { transform: translateY(0) rotate(0deg); opacity: 0.3; }
          25% { transform: translateY(-20px) rotate(5deg); opacity: 0.6; }
          50% { transform: translateY(-10px) rotate(-5deg); opacity: 0.3; }
          75% { transform: translateY(-25px) rotate(3deg); opacity: 0.5; }
        }
        .animate-float-heart { animation: float-heart 6s ease-in-out infinite; }
      `}</style>
    </section>
  );
};

export default ValentineBanner;
