import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Adebayo Johnson',
    role: 'Home Chef',
    avatar: 'AJ',
    rating: 5,
    text: "The quality of meat from SIVA is unmatched! The ribeye steak was perfectly marbled and melted in my mouth. My family's new favorite butcher.",
    color: 'from-orange-500 to-amber-500',
  },
  {
    name: 'Chioma Okafor',
    role: 'Restaurant Owner',
    avatar: 'CO',
    rating: 5,
    text: "As a restaurant owner, consistency is everything. SIVA delivers premium quality every single time. Their fish is always fresh and their pork is incredible.",
    color: 'from-rose-500 to-pink-500',
  },
  {
    name: 'Ibrahim Musa',
    role: 'Food Blogger',
    avatar: 'IM',
    rating: 5,
    text: "I've tried every meat delivery service in Lagos. SIVA stands head and shoulders above the rest. The Valentine's box was a game-changer for my dinner party!",
    color: 'from-purple-500 to-indigo-500',
  },
  {
    name: 'Funke Adeyemi',
    role: 'Loyal Customer',
    avatar: 'FA',
    rating: 5,
    text: "The delivery is always on time and the meat is always fresh. I love the cold chain packaging. It's like having a premium butcher shop at your doorstep.",
    color: 'from-emerald-500 to-green-500',
  },
  {
    name: 'Emeka Nwosu',
    role: 'BBQ Enthusiast',
    avatar: 'EN',
    rating: 5,
    text: "The smoked pork ribs are absolutely divine! Fall-off-the-bone tender. SIVA has elevated my weekend BBQ game to a whole new level.",
    color: 'from-blue-500 to-cyan-500',
  },
  {
    name: 'Aisha Bello',
    role: 'Event Planner',
    avatar: 'AB',
    rating: 5,
    text: "I order from SIVA for all my events. The bulk ordering process is seamless and the quality never disappoints. Highly recommended!",
    color: 'from-amber-500 to-yellow-500',
  },
];

const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const visibleCount = typeof window !== 'undefined' && window.innerWidth >= 1024 ? 3 : typeof window !== 'undefined' && window.innerWidth >= 640 ? 2 : 1;

  const next = () => setCurrentIndex(prev => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex(prev => (prev - 1 + testimonials.length) % testimonials.length);

  const getVisibleTestimonials = () => {
    const result = [];
    for (let i = 0; i < Math.min(visibleCount, 3); i++) {
      result.push(testimonials[(currentIndex + i) % testimonials.length]);
    }
    return result;
  };

  return (
    <section className="py-20 sm:py-28 bg-gray-50/50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12">
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 text-sm font-semibold mb-4">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white">
              What Our <span className="bg-gradient-to-r from-amber-700 to-orange-500 bg-clip-text text-transparent">Customers</span> Say
            </h2>
          </div>
          <div className="flex gap-2 mt-4 sm:mt-0">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-xl border border-gray-200 dark:border-zinc-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-orange-50 dark:hover:bg-zinc-800 hover:border-orange-300 dark:hover:border-orange-700 hover:text-orange-500 transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 rounded-xl border border-gray-200 dark:border-zinc-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-orange-50 dark:hover:bg-zinc-800 hover:border-orange-300 dark:hover:border-orange-700 hover:text-orange-500 transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Testimonial Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {getVisibleTestimonials().map((testimonial, i) => (
            <div
              key={`${testimonial.name}-${currentIndex}-${i}`}
              className="group p-6 rounded-2xl bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 hover:border-orange-200 dark:hover:border-orange-900/50 hover:shadow-xl hover:shadow-orange-500/5 transition-all duration-500"
            >
              <Quote className="w-8 h-8 text-orange-200 dark:text-orange-900/50 mb-4" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-orange-400 fill-orange-400" />
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center text-white font-bold text-sm`}>
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm">{testimonial.name}</h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                i === currentIndex ? 'w-8 bg-orange-500' : 'bg-gray-300 dark:bg-zinc-600 hover:bg-orange-300'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
