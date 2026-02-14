import React from 'react';
import { ArrowRight } from 'lucide-react';

const categoryCards = [
  {
    title: 'Premium Beef',
    subtitle: 'Aged & Marbled',
    count: '4 Products',
    image: 'https://d64gsuwffb70l.cloudfront.net/69907af4ef39b8d9c55295ed_1771076563522_0639ae3b.png',
    gradient: 'from-amber-900/80 to-orange-900/80',
  },
  {
    title: 'Fresh Pork',
    subtitle: 'Farm Raised',
    count: '4 Products',
    image: 'https://d64gsuwffb70l.cloudfront.net/69907af4ef39b8d9c55295ed_1771076613453_f8e95660.png',
    gradient: 'from-rose-900/80 to-amber-900/80',
  },
  {
    title: 'Wild Fish',
    subtitle: 'Ocean Fresh',
    count: '4 Products',
    image: 'https://d64gsuwffb70l.cloudfront.net/69907af4ef39b8d9c55295ed_1771076576949_09d73a59.jpg',
    gradient: 'from-blue-900/80 to-cyan-900/80',
  },
  {
    title: 'Poultry',
    subtitle: 'Free Range',
    count: '4 Products',
    image: 'https://d64gsuwffb70l.cloudfront.net/69907af4ef39b8d9c55295ed_1771076637580_46b72009.png',
    gradient: 'from-emerald-900/80 to-green-900/80',
  },
];

const CategoriesShowcase: React.FC = () => {
  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 sm:py-28 bg-white dark:bg-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-sm font-semibold mb-4">
            Shop by Category
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white">
            Explore Our <span className="bg-gradient-to-r from-amber-700 to-orange-500 bg-clip-text text-transparent">Collection</span>
          </h2>
        </div>

        {/* Category Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {categoryCards.map((cat, i) => (
            <button
              key={i}
              onClick={scrollToProducts}
              className="group relative h-72 sm:h-80 rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Image */}
              <img
                src={cat.image}
                alt={cat.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-t ${cat.gradient} transition-opacity duration-500`} />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-500" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <span className="text-white/60 text-sm font-medium mb-1">{cat.subtitle}</span>
                <h3 className="text-2xl font-black text-white mb-1">{cat.title}</h3>
                <p className="text-white/50 text-sm mb-4">{cat.count}</p>
                <div className="flex items-center gap-2 text-orange-300 font-semibold text-sm group-hover:text-orange-200 transition-colors">
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>

              {/* Hover border */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-orange-400/30 transition-colors duration-500" />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesShowcase;
