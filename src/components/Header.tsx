import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Smartphone, 
  Sparkles, 
  ShieldCheck, 
  PhoneCall, 
  MapPin, 
  SlidersHorizontal,
  X,
  PackageCheck,
  User,
  LayoutDashboard,
  Database,
  SmartphoneNfc
} from 'lucide-react';
import { ViewMode, Product } from '../types';

interface HeaderProps {
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  isMobileSimulator: boolean;
  setIsMobileSimulator: (val: boolean) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenTracker: () => void;
  onOpenAiAdvisor: () => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  products: Product[];
  onSelectProduct: (p: Product) => void;
}

export const Header: React.FC<HeaderProps> = ({
  viewMode,
  setViewMode,
  isMobileSimulator,
  setIsMobileSimulator,
  cartCount,
  onOpenCart,
  onOpenTracker,
  onOpenAiAdvisor,
  searchTerm,
  setSearchTerm,
  products,
  onSelectProduct,
}) => {
  const [showSearchResults, setShowSearchResults] = useState(false);

  const searchResults = searchTerm.trim() 
    ? products.filter(p => 
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase())
      ).slice(0, 5)
    : [];

  return (
    <header className="sticky top-0 z-40 bg-[#0F0F12]/95 backdrop-blur-md border-b border-white/10 shadow-lg shadow-black/40">
      {/* Top Banner Notice */}
      <div className="bg-gradient-to-r from-violet-950 via-slate-950 to-indigo-950 text-slate-200 text-xs py-1.5 px-4 hidden sm:block border-b border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1 font-medium text-slate-300">
              <ShieldCheck className="w-3.5 h-3.5 text-pink-400" />
              <span>100% Official Warranty Phones & Genuine Accessories</span>
            </span>
            <span className="text-slate-700">|</span>
            <span className="flex items-center space-x-1 text-slate-400">
              <MapPin className="w-3.5 h-3.5 text-amber-400" />
              <span>Shop 402, Multiplan Center, Elephant Road, Dhaka</span>
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1 text-pink-400 font-semibold">
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Hotline: +880 1700-000000</span>
            </span>
            <span className="bg-pink-500/20 text-pink-300 border border-pink-500/30 px-2 py-0.5 rounded-full text-[10px] font-bold">
              bKash / Nagad Accepted
            </span>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          
          {/* Brand Logo & Name */}
          <div className="flex items-center space-x-3 cursor-pointer group" onClick={() => setViewMode('customer')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-pink-600 via-purple-600 to-indigo-600 p-0.5 shadow-md shadow-indigo-500/20 transform group-hover:scale-105 transition-all">
              <div className="w-full h-full bg-[#0A0A0C] rounded-[10px] flex items-center justify-center text-pink-400">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2C10.5 4 8 5.5 5 5c-1 3 0 7 2.5 9C10 16 11 18 12 22c1-4 2-6 4.5-8 2.5-2 3.5-6 2.5-9-3 .5-5.5-1-7-3z" />
                </svg>
              </div>
            </div>

            <div>
              <div className="flex items-center space-x-1.5">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-white font-display">
                  PROJAPOTI
                </span>
                <span className="bg-gradient-to-r from-pink-500 to-indigo-400 bg-clip-text text-transparent font-black text-lg sm:text-xl">
                  TELECOM
                </span>
              </div>
              <p className="text-[10px] text-slate-400 tracking-wider font-medium uppercase -mt-1 hidden xs:block">
                Trust & Quality in Every Device
              </p>
            </div>
          </div>

          {/* Search Bar with Autocomplete */}
          <div className="relative flex-1 max-w-md hidden md:block">
            <div className="relative">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setShowSearchResults(true);
                }}
                onFocus={() => setShowSearchResults(true)}
                placeholder="Search iPhone, Samsung, Xiaomi, Powerbank, Chargers..."
                className="w-full pl-10 pr-9 py-2 rounded-xl bg-[#181820] border border-white/10 text-slate-100 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 transition-all placeholder:text-slate-500"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-3 text-slate-400 hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Autocomplete Dropdown */}
            {showSearchResults && searchResults.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-2 bg-[#121218] rounded-2xl shadow-2xl border border-white/10 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2">
                <div className="p-2 text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 bg-[#181822] border-b border-white/10">
                  Matching Products
                </div>
                <div className="divide-y divide-white/5 max-h-80 overflow-y-auto">
                  {searchResults.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => {
                        onSelectProduct(product);
                        setShowSearchResults(false);
                      }}
                      className="p-3 hover:bg-[#1C1C28] flex items-center space-x-3 cursor-pointer transition-colors"
                    >
                      <img
                        src={product.image}
                        alt={product.title}
                        className="w-10 h-10 object-cover rounded-lg bg-[#181820] border border-white/10"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-slate-100 truncate">
                          {product.title}
                        </p>
                        <p className="text-[11px] text-slate-400 flex items-center space-x-2">
                          <span>{product.brand}</span>
                          <span>•</span>
                          <span className="text-indigo-400 font-medium">BDT ৳{product.price.toLocaleString()}</span>
                        </p>
                      </div>
                      <span className="text-[10px] bg-[#1A1A24] text-slate-300 border border-white/10 px-2 py-0.5 rounded-full font-medium">
                        {product.warranty}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Action Tools & Navigation Roles */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* View Mode Pills */}
            <div className="bg-[#161620] p-1 rounded-xl flex items-center text-xs font-medium border border-white/10">
              <button
                onClick={() => setViewMode('customer')}
                className={`px-2.5 py-1.5 rounded-lg flex items-center space-x-1.5 transition-all ${
                  viewMode === 'customer'
                    ? 'bg-[#222230] text-indigo-300 font-bold shadow-xs border border-white/10'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span className="hidden lg:inline">Customer App</span>
              </button>

              <button
                onClick={() => setViewMode('admin')}
                className={`px-2.5 py-1.5 rounded-lg flex items-center space-x-1.5 transition-all ${
                  viewMode === 'admin'
                    ? 'bg-indigo-600 text-white font-bold shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-pink-400" />
                <span className="hidden lg:inline">Shop Admin</span>
              </button>

              <button
                onClick={() => setViewMode('architecture')}
                className={`px-2.5 py-1.5 rounded-lg flex items-center space-x-1.5 transition-all ${
                  viewMode === 'architecture'
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Database className="w-3.5 h-3.5 text-amber-300" />
                <span className="hidden lg:inline">DB Architecture</span>
              </button>
            </div>

            {/* Device Simulator Toggle */}
            <button
              onClick={() => setIsMobileSimulator(!isMobileSimulator)}
              title={isMobileSimulator ? "Switch to Full Screen View" : "Simulate Mobile Device Frame"}
              className={`p-2 rounded-xl text-xs font-semibold border transition-all flex items-center space-x-1 ${
                isMobileSimulator
                  ? 'bg-pink-950/40 border-pink-500/40 text-pink-300'
                  : 'bg-[#181820] border-white/10 text-slate-300 hover:bg-[#20202C]'
              }`}
            >
              <SmartphoneNfc className="w-4 h-4 text-pink-400" />
              <span className="hidden xl:inline">
                {isMobileSimulator ? "Full View" : "Phone Frame"}
              </span>
            </button>

            {/* AI Advisor Button */}
            <button
              onClick={onOpenAiAdvisor}
              className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 shadow-lg shadow-indigo-500/20 hover:opacity-95 transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-300 animate-pulse" />
              <span className="hidden sm:inline">Ask Projapoti AI</span>
            </button>

            {/* Order Tracking */}
            <button
              onClick={onOpenTracker}
              title="Track Order"
              className="p-2.5 text-slate-300 hover:bg-[#1C1C28] rounded-xl relative transition-colors border border-white/5"
            >
              <PackageCheck className="w-5 h-5 text-indigo-400" />
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="p-2.5 bg-gradient-to-r from-indigo-900 to-purple-900 hover:from-indigo-800 hover:to-purple-800 text-white rounded-xl relative transition-all shadow-md flex items-center space-x-1.5 border border-indigo-500/30"
            >
              <ShoppingBag className="w-4 h-4 text-pink-400" />
              <span className="text-xs font-bold hidden sm:inline">Cart</span>
              {cartCount > 0 && (
                <span className="bg-pink-500 text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-900 animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>

          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="mt-2.5 md:hidden">
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search phone model, brand, accessories..."
              className="w-full pl-9 pr-8 py-2 rounded-xl bg-[#181820] border border-white/10 text-slate-100 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/30 placeholder:text-slate-500"
            />
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-2.5 top-2.5 text-slate-400"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
