import React, { useState } from 'react';
import { X, Heart, Sparkles } from 'lucide-react';

const PromoBar: React.FC = () => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative bg-gradient-to-r from-rose-600 via-rose-500 to-orange-500 text-white py-2.5 px-4 text-center z-[65] overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.05) 10px, rgba(255,255,255,0.05) 20px)',
        }} />
      </div>

      <div className="relative flex items-center justify-center gap-2 text-sm font-medium">
        <Heart className="w-4 h-4 fill-current animate-pulse hidden sm:block" />
        <span className="hidden sm:inline">Valentine's Day Sale</span>
        <Sparkles className="w-3.5 h-3.5 hidden sm:block" />
        <span className="font-bold">15% OFF</span> everything — Use code{' '}
        <span className="font-mono font-bold bg-white/20 px-2 py-0.5 rounded">VALENTINE15</span>
        <Heart className="w-4 h-4 fill-current animate-pulse hidden sm:block" />
      </div>

      <button
        onClick={() => setVisible(false)}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-white/20 transition-colors"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export default PromoBar;
