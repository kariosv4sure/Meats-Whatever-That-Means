import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';

const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    const tooltipTimer = setTimeout(() => setShowTooltip(true), 5000);
    const hideTooltip = setTimeout(() => setShowTooltip(false), 12000);
    return () => {
      clearTimeout(timer);
      clearTimeout(tooltipTimer);
      clearTimeout(hideTooltip);
    };
  }, []);

  const openWhatsApp = () => {
    window.open('https://wa.me/2347050917238?text=Hi! I\'d like to place an order from SIVA PORKS \'n\' MEATS.', '_blank');
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[70] flex items-end gap-3">
      {/* Tooltip */}
      {showTooltip && (
        <div className="relative bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl p-4 max-w-[220px] animate-slide-in-right">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gray-200 dark:bg-zinc-700 flex items-center justify-center text-gray-500 hover:bg-gray-300 transition-colors"
          >
            <X className="w-3 h-3" />
          </button>
          <p className="text-sm text-gray-700 dark:text-gray-300 font-medium">
            Need help? Chat with us on WhatsApp!
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            We reply within minutes
          </p>
        </div>
      )}

      {/* Button */}
      <button
        onClick={openWhatsApp}
        className="w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-2xl shadow-green-500/30 hover:shadow-green-500/50 flex items-center justify-center transition-all duration-300 hover:scale-110 animate-bounce-in-up"
      >
        <MessageCircle className="w-7 h-7" />
      </button>

      {/* Pulse ring */}
      <div className="absolute bottom-0 right-0 w-14 h-14 rounded-full bg-green-500/30 animate-ping pointer-events-none" />

      <style>{`
        @keyframes slide-in-right { from { opacity: 0; transform: translateX(20px); } to { opacity: 1; transform: translateX(0); } }
        @keyframes bounce-in-up { from { opacity: 0; transform: translateY(20px) scale(0.8); } to { opacity: 1; transform: translateY(0) scale(1); } }
        .animate-slide-in-right { animation: slide-in-right 0.4s ease-out; }
        .animate-bounce-in-up { animation: bounce-in-up 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
      `}</style>
    </div>
  );
};

export default FloatingWhatsApp;
