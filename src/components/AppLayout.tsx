import React, { useState } from 'react';
import { AuthProvider } from '@/contexts/AuthContext';
import { CartProvider } from '@/contexts/CartContext';
import PromoBar from './PromoBar';
import Header from './Header';
import HeroSection from './HeroSection';
import CategoriesShowcase from './CategoriesShowcase';
import ProductGrid from './ProductGrid';
import ValentineBanner from './ValentineBanner';
import FeaturesSection from './FeaturesSection';
import TestimonialsSection from './TestimonialsSection';
import NewsletterSection from './NewsletterSection';
import Footer from './Footer';
import CartSidebar from './CartSidebar';
import AuthModal from './AuthModal';
import FloatingWhatsApp from './FloatingWhatsApp';

const AppLayout: React.FC = () => {
  const [authOpen, setAuthOpen] = useState(false);

  const handleSearchFocus = () => {
    const el = document.getElementById('products');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => {
        const input = el.querySelector('input[type="text"]') as HTMLInputElement;
        if (input) input.focus();
      }, 800);
    }
  };

  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-white dark:bg-zinc-950 text-gray-900 dark:text-white transition-colors duration-500">
          {/* Promo Bar */}
          <PromoBar />

          {/* Header */}
          <Header onAuthOpen={() => setAuthOpen(true)} onSearchFocus={handleSearchFocus} />

          {/* Main Content */}
          <main>
            <HeroSection />
            <CategoriesShowcase />
            <ProductGrid />
            <ValentineBanner />
            <FeaturesSection />
            <TestimonialsSection />
            <NewsletterSection />
          </main>

          {/* Footer */}
          <Footer />

          {/* Overlays */}
          <CartSidebar />
          <AuthModal isOpen={authOpen} onClose={() => setAuthOpen(false)} />
          <FloatingWhatsApp />
        </div>
      </CartProvider>
    </AuthProvider>
  );
};

export default AppLayout;
