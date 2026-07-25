import React, { useState } from 'react';
import { Product, ProductVariant } from '../../types';
import { 
  X, 
  ShieldCheck, 
  Star, 
  ShoppingBag, 
  Zap, 
  Truck, 
  CheckCircle2, 
  Cpu, 
  HardDrive, 
  Battery, 
  Camera, 
  Smartphone,
  Info
} from 'lucide-react';

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onAddToCart: (product: Product, selectedVariant?: ProductVariant) => void;
  onBuyNow: (product: Product, selectedVariant?: ProductVariant) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onBuyNow,
}) => {
  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | undefined>(
    product.variants && product.variants.length > 0 ? product.variants[0] : undefined
  );

  const finalPrice = product.price + (selectedVariant?.priceOffset || 0);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 animate-in fade-in">
      <div className="bg-[#121218] text-slate-100 w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl overflow-y-auto border border-white/10 flex flex-col animate-in zoom-in-95 duration-200">
        
        {/* Header Bar */}
        <div className="p-4 sm:px-6 border-b border-white/10 flex items-center justify-between sticky top-0 bg-[#0F0F14]/95 backdrop-blur-md z-20">
          <div className="flex items-center space-x-2">
            <span className="bg-indigo-950/80 text-indigo-300 border border-indigo-500/30 font-extrabold text-xs px-2.5 py-1 rounded-full uppercase">
              {product.brand}
            </span>
            <span className="text-slate-600 font-semibold">•</span>
            <span className="text-xs text-slate-400 font-medium">Model Code: {product.id}</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 hover:bg-[#1C1C28] rounded-full text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          
          {/* Left Column: Image Gallery */}
          <div className="space-y-4">
            <div className="w-full h-72 sm:h-80 bg-[#181822] rounded-2xl p-4 flex items-center justify-center border border-white/10 overflow-hidden relative">
              <img
                src={selectedImage}
                alt={product.title}
                className="max-h-full max-w-full object-contain"
              />
              <span className="absolute bottom-3 left-3 bg-[#0A0A0C]/90 text-slate-200 border border-white/10 text-[10px] font-bold px-2.5 py-1 rounded-full backdrop-blur-xs">
                {product.warranty}
              </span>
            </div>

            {/* Thumbnail Row */}
            {product.images && product.images.length > 1 && (
              <div className="flex space-x-2 overflow-x-auto pb-1">
                {product.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`w-16 h-16 rounded-xl border-2 p-1 bg-[#181822] overflow-hidden flex-shrink-0 transition-all ${
                      selectedImage === img ? 'border-indigo-500 ring-2 ring-indigo-500/30' : 'border-white/10'
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-contain" />
                  </button>
                ))}
              </div>
            )}

            {/* Trust Highlights */}
            <div className="bg-[#161620] p-3.5 rounded-2xl border border-white/10 space-y-2 text-xs">
              <div className="flex items-center space-x-2 text-emerald-400 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>100% Original Device with Official IMEI Registration</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-300">
                <Truck className="w-4 h-4 text-indigo-400" />
                <span>Inside Dhaka 24-hr delivery (৳80) | Countrywide Courier (৳150)</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-pink-400" />
                <span>Cash on Delivery or Instant bKash / Nagad verification</span>
              </div>
            </div>
          </div>

          {/* Right Column: Spec Info & Purchase Options */}
          <div className="space-y-5">
            
            <div>
              <h2 className="text-lg sm:text-2xl font-black text-slate-100 leading-snug">
                {product.title}
              </h2>

              <div className="flex items-center space-x-3 mt-2 text-xs">
                <div className="flex items-center space-x-1 text-amber-400 font-bold">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{product.rating}</span>
                  <span className="text-slate-500 font-normal">({product.reviewCount} reviews)</span>
                </div>
                <span className="text-slate-700">|</span>
                <span className={`font-bold ${product.stockCount > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                  {product.stockCount > 0 ? `In Stock (${product.stockCount} left)` : 'Out of Stock'}
                </span>
              </div>
            </div>

            {/* Price Box */}
            <div className="bg-gradient-to-r from-indigo-950/80 to-purple-950/80 p-4 rounded-2xl border border-indigo-500/30 flex items-baseline justify-between">
              <div>
                <div className="text-xs text-indigo-300 font-semibold">Price in Bangladesh (BDT):</div>
                <div className="text-2xl sm:text-3xl font-black text-slate-100 tracking-tight">
                  BDT ৳{finalPrice.toLocaleString()}
                </div>
              </div>
              {product.originalPrice && (
                <div className="text-right">
                  <span className="text-xs text-slate-500 line-through">৳{product.originalPrice.toLocaleString()}</span>
                  <div className="bg-pink-600 text-white font-bold text-[10px] px-2 py-0.5 rounded-full mt-0.5">
                    {product.discountPercent}% OFF
                  </div>
                </div>
              )}
            </div>

            {/* Color & Variant Selection */}
            {product.variants && product.variants.length > 0 && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-200 flex justify-between">
                  <span>Select Color / Variant:</span>
                  <span className="text-indigo-400 font-bold">{selectedVariant?.colorName} {selectedVariant?.storage}</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.variants.map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setSelectedVariant(v)}
                      className={`flex items-center space-x-2 px-3 py-2 rounded-xl text-xs font-bold border transition-all ${
                        selectedVariant?.id === v.id
                          ? 'border-indigo-500 bg-indigo-950/80 text-indigo-200 ring-2 ring-indigo-500/30'
                          : 'border-white/10 bg-[#181822] text-slate-300 hover:bg-[#20202E]'
                      }`}
                    >
                      <span className="w-3.5 h-3.5 rounded-full border border-slate-500" style={{ backgroundColor: v.colorHex }}></span>
                      <span>{v.colorName}</span>
                      {v.storage && <span className="text-[10px] text-slate-400">({v.storage})</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Detailed Specs Grid */}
            <div className="space-y-2">
              <h4 className="text-xs font-extrabold text-slate-200 uppercase tracking-wider flex items-center space-x-1">
                <Info className="w-3.5 h-3.5 text-indigo-400" />
                <span>Technical Specifications</span>
              </h4>

              <div className="bg-[#161622] rounded-2xl p-3 border border-white/10 grid grid-cols-2 gap-2 text-xs">
                {product.specs.ram && (
                  <div className="flex items-center space-x-2">
                    <Cpu className="w-3.5 h-3.5 text-indigo-400" />
                    <div><span className="text-slate-400 text-[10px]">RAM:</span> <strong className="text-slate-200">{product.specs.ram}</strong></div>
                  </div>
                )}
                {product.specs.storage && (
                  <div className="flex items-center space-x-2">
                    <HardDrive className="w-3.5 h-3.5 text-pink-400" />
                    <div><span className="text-slate-400 text-[10px]">Storage:</span> <strong className="text-slate-200">{product.specs.storage}</strong></div>
                  </div>
                )}
                {product.specs.battery && (
                  <div className="flex items-center space-x-2">
                    <Battery className="w-3.5 h-3.5 text-emerald-400" />
                    <div><span className="text-slate-400 text-[10px]">Battery:</span> <strong className="text-slate-200">{product.specs.battery}</strong></div>
                  </div>
                )}
                {product.specs.processor && (
                  <div className="flex items-center space-x-2 col-span-2">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    <div><span className="text-slate-400 text-[10px]">Processor:</span> <strong className="text-slate-200">{product.specs.processor}</strong></div>
                  </div>
                )}
                {product.specs.camera && (
                  <div className="flex items-center space-x-2 col-span-2">
                    <Camera className="w-3.5 h-3.5 text-indigo-400" />
                    <div><span className="text-slate-400 text-[10px]">Camera:</span> <strong className="text-slate-200">{product.specs.camera}</strong></div>
                  </div>
                )}
                {product.specs.display && (
                  <div className="flex items-center space-x-2 col-span-2">
                    <Smartphone className="w-3.5 h-3.5 text-blue-400" />
                    <div><span className="text-slate-400 text-[10px]">Display:</span> <strong className="text-slate-200">{product.specs.display}</strong></div>
                  </div>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-xs text-slate-300 leading-relaxed">
              {product.description}
            </p>

            {/* Bottom Action Bar */}
            <div className="pt-3 border-t border-white/10 flex space-x-3">
              <button
                onClick={() => {
                  onAddToCart(product, selectedVariant);
                  onClose();
                }}
                disabled={product.stockCount === 0}
                className="flex-1 py-3 rounded-2xl bg-[#1E1E2C] hover:bg-[#28283C] text-indigo-300 font-extrabold text-xs flex items-center justify-center space-x-2 border border-indigo-500/30 transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>

              <button
                onClick={() => {
                  onBuyNow(product, selectedVariant);
                  onClose();
                }}
                disabled={product.stockCount === 0}
                className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-black text-xs flex items-center justify-center space-x-2 shadow-lg shadow-indigo-500/20 transition-all"
              >
                <Zap className="w-4 h-4 text-yellow-300" />
                <span>Instant Checkout</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
