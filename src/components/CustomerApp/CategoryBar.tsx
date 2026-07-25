import React from 'react';
import { CATEGORIES, BRANDS } from '../../data/mockData';
import { CategoryType, BrandType } from '../../types';
import { Smartphone, Phone, Headphones, Zap, Watch, Shield, Grid } from 'lucide-react';

interface CategoryBarProps {
  selectedCategory: CategoryType | 'all';
  onSelectCategory: (cat: CategoryType | 'all') => void;
  selectedBrand: BrandType | 'all';
  onSelectBrand: (brand: BrandType | 'all') => void;
}

const ICON_MAP: Record<string, React.ReactNode> = {
  Smartphone: <Smartphone className="w-5 h-5" />,
  Phone: <Phone className="w-5 h-5" />,
  Headphones: <Headphones className="w-5 h-5" />,
  Zap: <Zap className="w-5 h-5" />,
  Watch: <Watch className="w-5 h-5" />,
  Shield: <Shield className="w-5 h-5" />,
};

export const CategoryBar: React.FC<CategoryBarProps> = ({
  selectedCategory,
  onSelectCategory,
  selectedBrand,
  onSelectBrand,
}) => {
  return (
    <div className="space-y-4 my-6">
      
      {/* Category Pills */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-slate-100 tracking-tight flex items-center space-x-1.5">
            <Grid className="w-4 h-4 text-pink-400" />
            <span>Shop Categories</span>
          </h3>
          {selectedCategory !== 'all' && (
            <button
              onClick={() => onSelectCategory('all')}
              className="text-xs font-semibold text-pink-400 hover:underline"
            >
              Reset Category
            </button>
          )}
        </div>

        <div className="flex items-center space-x-3 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => onSelectCategory('all')}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/20 ring-2 ring-indigo-400'
                : 'bg-[#111116] text-slate-300 border border-white/10 hover:bg-[#181822]'
            }`}
          >
            <Grid className="w-4 h-4 text-pink-400" />
            <span>All Items</span>
          </button>

          {CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`flex items-center space-x-2.5 px-4 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/20 ring-2 ring-indigo-400'
                    : 'bg-[#111116] text-slate-300 border border-white/10 hover:border-indigo-500/40 hover:bg-[#181822]'
                }`}
              >
                <span className={isSelected ? 'text-pink-300' : 'text-indigo-400'}>
                  {ICON_MAP[cat.iconName]}
                </span>
                <span>{cat.name}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                  isSelected ? 'bg-indigo-900/80 text-pink-300' : 'bg-[#181822] text-slate-400 border border-white/5'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Brand Horizontal Filter Bar */}
      <div>
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none text-xs">
          <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px] mr-1">
            Brands:
          </span>
          <button
            onClick={() => onSelectBrand('all')}
            className={`px-3 py-1 rounded-full font-bold transition-all ${
              selectedBrand === 'all'
                ? 'bg-pink-600 text-white shadow-xs'
                : 'bg-[#14141C] text-slate-300 border border-white/10 hover:bg-[#1C1C28]'
            }`}
          >
            All Brands
          </button>

          {BRANDS.map((brand) => (
            <button
              key={brand}
              onClick={() => onSelectBrand(brand)}
              className={`px-3 py-1 rounded-full font-semibold whitespace-nowrap transition-all ${
                selectedBrand === brand
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-[#14141C] text-slate-300 border border-white/10 hover:bg-[#1C1C28]'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
};
