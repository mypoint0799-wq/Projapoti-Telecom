import React, { useState, useEffect } from 'react';
import { BANNERS } from '../../data/mockData';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';

interface BannerSliderProps {
  onShopClick: () => void;
}

export const BannerSlider: React.FC<BannerSliderProps> = ({ onShopClick }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % BANNERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const banner = BANNERS[currentIndex];

  return (
    <div className="relative w-full overflow-hidden rounded-2xl sm:rounded-3xl shadow-lg my-4">
      <div className={`w-full bg-gradient-to-r ${banner.bgGradient} text-white p-6 sm:p-8 md:p-10 transition-all duration-700 ease-in-out`}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          
          {/* Text Content */}
          <div className="space-y-3 z-10">
            <div className="flex items-center space-x-2">
              <span className="bg-pink-500/30 text-pink-200 border border-pink-400/30 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase backdrop-blur-xs flex items-center space-x-1">
                <Sparkles className="w-3 h-3 text-yellow-300" />
                <span>{banner.tag}</span>
              </span>
              <span className="bg-white/10 text-white/90 px-2.5 py-1 rounded-full text-[10px] font-semibold">
                {banner.badge}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight">
              {banner.title}
            </h2>

            <p className="text-xs sm:text-sm text-slate-200 max-w-lg leading-relaxed">
              {banner.subtitle}
            </p>

            <div className="pt-2">
              <button
                onClick={onShopClick}
                className="bg-white text-slate-950 hover:bg-slate-100 font-extrabold px-5 py-2.5 rounded-xl text-xs sm:text-sm shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center space-x-2 group"
              >
                <span>{banner.ctaText}</span>
                <ArrowRight className="w-4 h-4 text-pink-600 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Banner Image Visual */}
          <div className="relative flex justify-center items-center">
            <div className="relative w-full max-w-[280px] h-48 sm:h-56 rounded-2xl overflow-hidden shadow-2xl border border-white/20 transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <img
                src={banner.image}
                alt={banner.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent"></div>
              <div className="absolute bottom-3 left-3 right-3 text-center bg-black/40 backdrop-blur-md border border-white/10 rounded-lg py-1 text-[11px] font-bold text-slate-200 tracking-wide">
                PROJAPOTI TELECOM EXCLUSIVE
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Slide Navigation Arrows */}
      <button
        onClick={() => setCurrentIndex((prev) => (prev - 1 + BANNERS.length) % BANNERS.length)}
        className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/30 hover:bg-black/60 text-white backdrop-blur-xs transition-all"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={() => setCurrentIndex((prev) => (prev + 1) % BANNERS.length)}
        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/30 hover:bg-black/60 text-white backdrop-blur-xs transition-all"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1.5">
        {BANNERS.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentIndex(idx)}
            className={`h-2 rounded-full transition-all ${
              currentIndex === idx ? 'w-6 bg-pink-400' : 'w-2 bg-white/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
