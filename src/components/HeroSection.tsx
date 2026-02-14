import React, { useEffect, useState } from 'react';
import { ArrowRight, Play, Star, Truck, Shield, Award } from 'lucide-react';

const HeroSection: React.FC = () => {
  const [loaded, setLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setLoaded(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToValentine = () => {
    document.getElementById('valentine')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Parallax */}
      <div
        className="absolute inset-0 z-0"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      >
        <img
          src="https://d64gsuwffb70l.cloudfront.net/69907af4ef39b8d9c55295ed_1771076450265_a33c850e.png"
          alt="Premium meats"
          className="w-full h-[120%] object-cover"
        />
      </div>

      {/* Cinematic Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30 z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-b from-amber-900/20 to-transparent z-[1]" />

      {/* Animated grain overlay */}
      <div className="absolute inset-0 z-[2] opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")' }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 sm:py-40">
        <div className="max-w-3xl">
          {/* Badge */}
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-500/20 border border-orange-500/30 backdrop-blur-sm mb-6 transition-all duration-1000 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
            <span className="text-orange-300 text-sm font-medium">Valentine's Special — 15% OFF Everything</span>
          </div>

          {/* Heading */}
          <h1
            className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] tracking-tight transition-all duration-1000 delay-200 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <span className="block">Premium</span>
            <span className="block bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 bg-clip-text text-transparent">
              Cuts &amp; Catches
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className={`mt-6 text-lg sm:text-xl text-gray-300 max-w-xl leading-relaxed transition-all duration-1000 delay-400 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            From farm to your table — hand-selected premium beef, pork, fish, and poultry.
            Experience the finest quality meats delivered fresh to your doorstep.
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-wrap gap-4 mt-8 transition-all duration-1000 delay-[600ms] ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <button
              onClick={scrollToProducts}
              className="group flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-700 to-orange-500 hover:from-amber-800 hover:to-orange-600 text-white font-bold text-lg shadow-2xl shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-500 hover:scale-105"
            >
              Shop Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={scrollToValentine}
              className="group flex items-center gap-3 px-8 py-4 rounded-2xl border-2 border-white/20 hover:border-orange-400/50 text-white font-bold text-lg backdrop-blur-sm hover:bg-white/5 transition-all duration-500"
            >
              <Play className="w-5 h-5" />
              Valentine's Deals
            </button>
          </div>

          {/* Stats */}
          <div
            className={`flex flex-wrap gap-8 mt-12 transition-all duration-1000 delay-[800ms] ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {[
              { value: '10K+', label: 'Happy Customers' },
              { value: '500+', label: 'Premium Products' },
              { value: '4.9', label: 'Average Rating', icon: true },
            ].map((stat, i) => (
              <div key={i} className="text-center sm:text-left">
                <div className="flex items-center gap-1">
                  <span className="text-2xl sm:text-3xl font-black text-white">{stat.value}</span>
                  {stat.icon && <Star className="w-5 h-5 text-orange-400 fill-orange-400" />}
                </div>
                <span className="text-sm text-gray-400">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom trust bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10">
        <div className="bg-gradient-to-t from-black/80 to-transparent pt-16 pb-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap justify-center gap-6 sm:gap-12">
              {[
                { icon: Truck, text: 'Free Delivery Over ₦50,000' },
                { icon: Shield, text: '100% Quality Guaranteed' },
                { icon: Award, text: 'NAFDAC Certified' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-white/60">
                  <item.icon className="w-5 h-5 text-orange-400" />
                  <span className="text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 hidden lg:flex flex-col items-center gap-2 animate-bounce">
        <span className="text-white/40 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-1.5">
          <div className="w-1.5 h-3 rounded-full bg-orange-400 animate-scroll-dot" />
        </div>
      </div>

      <style>{`
        @keyframes scroll-dot {
          0%, 100% { transform: translateY(0); opacity: 1; }
          50% { transform: translateY(8px); opacity: 0.3; }
        }
        .animate-scroll-dot { animation: scroll-dot 2s ease-in-out infinite; }
      `}</style>
    </section>
  );
};

export default HeroSection;
