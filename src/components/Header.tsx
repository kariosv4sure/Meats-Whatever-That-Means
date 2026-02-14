import React, { useState, useEffect } from 'react';
import { ShoppingCart, User, Sun, Moon, Menu, X, Search, Heart } from 'lucide-react';
import { useTheme } from '@/components/theme-provider';
import { useCart } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/AuthContext';
import UserProfileDropdown from './UserProfileDropdown';

interface HeaderProps {
  onAuthOpen: () => void;
  onSearchFocus?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onAuthOpen, onSearchFocus }) => {
  const { theme, setTheme } = useTheme();
  const { totalItems, setIsCartOpen } = useCart();
  const { user, loading: authLoading, signOut } = useAuth();

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isDark = theme === 'dark';

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setMobileMenuOpen(false);
    }
  };

  const navLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'Products', id: 'products' },
    { label: 'Valentine\'s', id: 'valentine' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-500 ${
          scrolled
            ? 'bg-white/95 dark:bg-zinc-900/95 backdrop-blur-xl shadow-lg shadow-black/5 dark:shadow-black/20 py-3'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <button onClick={() => scrollToSection('hero')} className="flex items-center gap-2 group">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-amber-700 to-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:shadow-orange-500/40 transition-all duration-300 group-hover:scale-105">
                <span className="text-white font-black text-lg sm:text-xl">S</span>
              </div>
              <div className="hidden sm:block">
                <h1 className={`font-black text-lg tracking-tight leading-none transition-colors duration-300 ${scrolled ? 'text-amber-900 dark:text-orange-400' : 'text-white'}`}>
                  SIVA PORKS
                </h1>
                <p className={`text-xs font-medium tracking-widest transition-colors duration-300 ${scrolled ? 'text-orange-500' : 'text-orange-300'}`}>
                  'n' MEATS
                </p>
              </div>
            </button>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map(link => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 hover:bg-white/10 ${
                    scrolled
                      ? 'text-gray-700 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/20'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Search (desktop) */}
              <button
                onClick={onSearchFocus}
                className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-300 ${
                  scrolled
                    ? 'border-gray-200 dark:border-zinc-700 text-gray-400 hover:border-orange-300 dark:hover:border-orange-600'
                    : 'border-white/20 text-white/60 hover:border-white/40'
                }`}
              >
                <Search className="w-4 h-4" />
                <span className="text-sm">Search...</span>
              </button>

              {/* Theme toggle */}
              <button
                onClick={() => setTheme(isDark ? 'light' : 'dark')}
                className={`p-2.5 rounded-xl transition-all duration-300 hover:scale-110 ${
                  scrolled
                    ? 'text-gray-600 dark:text-gray-300 hover:bg-orange-50 dark:hover:bg-zinc-800'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>

              {/* Wishlist */}
              <button
                className={`hidden sm:flex p-2.5 rounded-xl transition-all duration-300 hover:scale-110 ${
                  scrolled
                    ? 'text-gray-600 dark:text-gray-300 hover:bg-orange-50 dark:hover:bg-zinc-800'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                <Heart className="w-5 h-5" />
              </button>

              {/* Cart */}
              <button
                onClick={() => setIsCartOpen(true)}
                className={`relative p-2.5 rounded-xl transition-all duration-300 hover:scale-110 ${
                  scrolled
                    ? 'text-gray-600 dark:text-gray-300 hover:bg-orange-50 dark:hover:bg-zinc-800'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-orange-500 text-white text-xs font-bold flex items-center justify-center animate-bounce-in">
                    {totalItems}
                  </span>
                )}
              </button>

              {/* Auth: Profile Dropdown or Sign In */}
              {!authLoading && (
                user ? (
                  <UserProfileDropdown scrolled={scrolled} />
                ) : (
                  <button
                    onClick={onAuthOpen}
                    className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-700 to-orange-500 hover:from-amber-800 hover:to-orange-600 text-white text-sm font-semibold shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 transition-all duration-300 hover:scale-105"
                  >
                    <User className="w-4 h-4" />
                    Sign In
                  </button>
                )
              )}

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`lg:hidden p-2.5 rounded-xl transition-all duration-300 ${
                  scrolled
                    ? 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[55] lg:hidden transition-all duration-500 ${
          mobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)} />
        <div
          className={`absolute top-0 right-0 w-72 h-full bg-white dark:bg-zinc-900 shadow-2xl transform transition-transform duration-500 ${
            mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="p-6 pt-20 space-y-2">
            {/* Mobile user info */}
            {user && (
              <div className="mb-4 p-3 rounded-xl bg-gradient-to-br from-amber-800/10 to-orange-500/10 dark:from-amber-800/20 dark:to-orange-500/20 border border-orange-200/50 dark:border-orange-800/30">
                <p className="font-semibold text-sm text-gray-900 dark:text-white truncate">{user.email}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Signed in</p>
              </div>
            )}

            {navLinks.map(link => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="w-full text-left px-4 py-3 rounded-xl text-gray-700 dark:text-gray-300 hover:bg-orange-50 dark:hover:bg-zinc-800 hover:text-orange-500 dark:hover:text-orange-400 font-medium transition-colors"
              >
                {link.label}
              </button>
            ))}
            <hr className="border-gray-100 dark:border-zinc-800 my-4" />
            {user ? (
              <button
                onClick={async () => {
                  await signOut();
                  setMobileMenuOpen(false);
                }}
                className="w-full px-4 py-3 rounded-xl border border-red-200 dark:border-red-800 text-red-500 font-semibold text-center hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
              >
                Sign Out
              </button>
            ) : (
              <button
                onClick={() => { onAuthOpen(); setMobileMenuOpen(false); }}
                className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-amber-700 to-orange-500 text-white font-semibold text-center"
              >
                Sign In
              </button>
            )}

          </div>
        </div>
      </div>

      <style>{`
        @keyframes bounce-in { 0% { transform: scale(0); } 50% { transform: scale(1.3); } 100% { transform: scale(1); } }
        .animate-bounce-in { animation: bounce-in 0.4s cubic-bezier(0.16, 1, 0.3, 1); }
      `}</style>
    </>
  );
};

export default Header;
