import React from 'react';
import { Product } from '../../types';
import { Star, ShieldCheck, Zap, ShoppingBag, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onBuyNow: (product: Product, e: React.MouseEvent) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectProduct,
  onAddToCart,
  onBuyNow,
}) => {
  return (
    <div 
      onClick={() => onSelectProduct(product)}
      className="group relative bg-[#111116] rounded-2xl border border-white/10 shadow-sm hover:shadow-[0_0_25px_rgba(99,102,241,0.2)] hover:border-indigo-500/50 transition-all duration-300 flex flex-col overflow-hidden cursor-pointer"
    >
      {/* Badges Container */}
      <div className="absolute top-2.5 left-2.5 right-2.5 z-10 flex justify-between items-start pointer-events-none">
        
        {/* Discount / Flash Sale Badge */}
        {product.discountPercent ? (
          <span className="bg-gradient-to-r from-pink-600 to-rose-600 text-white text-[10px] font-extrabold px-2 py-0.5 rounded-full shadow-sm flex items-center space-x-1">
            <Zap className="w-2.5 h-2.5 text-yellow-300 fill-current" />
            <span>SAVE {product.discountPercent}%</span>
          </span>
        ) : (
          <span className="bg-[#0A0A0C]/90 backdrop-blur-xs text-slate-200 border border-white/10 text-[10px] font-bold px-2 py-0.5 rounded-full">
            {product.brand}
          </span>
        )}

        {/* Warranty Tag */}
        <span className="bg-emerald-950/60 text-emerald-300 border border-emerald-500/30 text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center space-x-0.5">
          <ShieldCheck className="w-3 h-3 text-emerald-400" />
          <span className="hidden xs:inline">{product.warranty.includes('Official') ? 'Official' : 'Seller Warranty'}</span>
        </span>
      </div>

      {/* Image Container */}
      <div className="relative w-full h-44 sm:h-48 bg-[#181820]/90 p-4 flex items-center justify-center overflow-hidden border-b border-white/5">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
        />

        {/* Quick View Hover Overlay */}
        <div className="absolute inset-0 bg-[#0A0A0C]/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="bg-[#1C1C28] text-slate-100 border border-white/10 text-xs font-bold px-3 py-1.5 rounded-xl shadow-lg flex items-center space-x-1.5 transform translate-y-2 group-hover:translate-y-0 transition-transform">
            <Eye className="w-3.5 h-3.5 text-indigo-400" />
            <span>View Specifications</span>
          </span>
        </div>
      </div>

      {/* Card Info */}
      <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between space-y-2">
        
        <div>
          {/* Rating & Stock */}
          <div className="flex items-center justify-between text-xs mb-1">
            <div className="flex items-center space-x-1 text-amber-400 font-bold">
              <Star className="w-3.5 h-3.5 fill-current" />
              <span>{product.rating}</span>
              <span className="text-slate-500 font-normal text-[11px]">({product.reviewCount})</span>
            </div>

            <span className={`text-[10px] font-bold ${
              product.stockCount > 5 
                ? 'text-emerald-400' 
                : product.stockCount > 0 
                ? 'text-amber-400' 
                : 'text-rose-400'
            }`}>
              {product.stockCount > 0 ? `In Stock (${product.stockCount})` : 'Out of Stock'}
            </span>
          </div>

          {/* Title */}
          <h4 className="text-xs sm:text-sm font-bold text-slate-100 line-clamp-2 group-hover:text-indigo-300 transition-colors leading-snug">
            {product.title}
          </h4>

          {/* Key Spec Snippet */}
          {product.specs && (product.specs.ram || product.specs.storage || product.specs.battery) && (
            <div className="flex items-center space-x-1.5 text-[11px] text-slate-400 mt-1.5 font-medium">
              {product.specs.ram && <span className="bg-[#181822] text-slate-300 border border-white/5 px-1.5 py-0.5 rounded-md">{product.specs.ram}</span>}
              {product.specs.storage && <span className="bg-[#181822] text-slate-300 border border-white/5 px-1.5 py-0.5 rounded-md">{product.specs.storage}</span>}
              {product.specs.battery && <span className="bg-[#181822] text-slate-300 border border-white/5 px-1.5 py-0.5 rounded-md">{product.specs.battery}</span>}
            </div>
          )}
        </div>

        {/* Price & Action */}
        <div className="pt-2 border-t border-white/5 flex items-end justify-between">
          <div>
            <div className="text-base sm:text-lg font-black text-slate-100 tracking-tight">
              BDT ৳{product.price.toLocaleString()}
            </div>
            {product.originalPrice && (
              <div className="text-xs text-slate-500 line-through font-medium -mt-0.5">
                ৳{product.originalPrice.toLocaleString()}
              </div>
            )}
          </div>

          <div className="flex items-center space-x-1.5">
            <button
              onClick={(e) => onAddToCart(product, e)}
              title="Add to Cart"
              disabled={product.stockCount === 0}
              className="p-2 rounded-xl bg-[#1E1E2C] hover:bg-[#28283C] text-indigo-300 border border-indigo-500/30 disabled:opacity-50 transition-all hover:scale-105 active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
            </button>

            <button
              onClick={(e) => onBuyNow(product, e)}
              disabled={product.stockCount === 0}
              className="px-2.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-extrabold text-xs shadow-xs disabled:opacity-50 transition-all hover:scale-105 active:scale-95"
            >
              Buy
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
