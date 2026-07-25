import React, { useState } from 'react';
import { Product, FilterState, CategoryType, BrandType } from '../../types';
import { ProductCard } from './ProductCard';
import { 
  SlidersHorizontal, 
  X, 
  RotateCcw, 
  Grid, 
  List, 
  Search,
  Filter,
  Check
} from 'lucide-react';

interface ProductCatalogProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, e: React.MouseEvent) => void;
  onBuyNow: (product: Product, e: React.MouseEvent) => void;
  filterState: FilterState;
  setFilterState: React.Dispatch<React.SetStateAction<FilterState>>;
}

export const ProductCatalog: React.FC<ProductCatalogProps> = ({
  products,
  onSelectProduct,
  onAddToCart,
  onBuyNow,
  filterState,
  setFilterState,
}) => {
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);
  const [viewStyle, setViewStyle] = useState<'grid' | 'list'>('grid');

  // Filter application
  const filteredProducts = products.filter((p) => {
    if (filterState.search.trim()) {
      const q = filterState.search.toLowerCase();
      const matches = 
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      if (!matches) return false;
    }

    if (filterState.category !== 'all' && p.category !== filterState.category) {
      return false;
    }

    if (filterState.brand !== 'all' && p.brand !== filterState.brand) {
      return false;
    }

    if (p.price < filterState.priceRange[0] || p.price > filterState.priceRange[1]) {
      return false;
    }

    if (filterState.ram !== 'all') {
      if (!p.specs?.ram || !p.specs.ram.includes(filterState.ram)) return false;
    }

    if (filterState.storage !== 'all') {
      if (!p.specs?.storage || !p.specs.storage.includes(filterState.storage)) return false;
    }

    if (filterState.warranty !== 'all') {
      if (!p.warranty.includes(filterState.warranty)) return false;
    }

    if (filterState.inStockOnly && p.stockCount === 0) {
      return false;
    }

    return true;
  });

  // Sorting
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (filterState.sortBy === 'price-low') return a.price - b.price;
    if (filterState.sortBy === 'price-high') return b.price - a.price;
    if (filterState.sortBy === 'rating') return b.rating - a.rating;
    if (filterState.sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
  });

  const resetFilters = () => {
    setFilterState({
      search: '',
      category: 'all',
      brand: 'all',
      priceRange: [0, 200000],
      ram: 'all',
      storage: 'all',
      warranty: 'all',
      inStockOnly: false,
      sortBy: 'featured',
    });
  };

  return (
    <div className="space-y-6 my-6">
      
      {/* Header Controls Bar */}
      <div className="bg-[#111116] p-4 rounded-2xl border border-white/10 shadow-sm flex flex-wrap items-center justify-between gap-4">
        
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowFilterDrawer(true)}
            className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-xl text-xs font-bold transition-all shadow-sm"
          >
            <SlidersHorizontal className="w-4 h-4 text-pink-300" />
            <span>Filter Products</span>
            {(filterState.brand !== 'all' || filterState.category !== 'all' || filterState.ram !== 'all' || filterState.inStockOnly) && (
              <span className="w-2 h-2 rounded-full bg-pink-400 animate-pulse"></span>
            )}
          </button>

          <span className="text-xs text-slate-400 font-semibold">
            Showing <strong className="text-slate-100 font-extrabold">{sortedProducts.length}</strong> devices
          </span>
        </div>

        {/* Sort & View Options */}
        <div className="flex items-center space-x-3">
          
          <div className="flex items-center space-x-2 text-xs">
            <span className="text-slate-400 font-semibold hidden sm:inline">Sort By:</span>
            <select
              value={filterState.sortBy}
              onChange={(e) => setFilterState((prev) => ({ ...prev, sortBy: e.target.value as any }))}
              className="bg-[#181822] border border-white/10 text-slate-100 text-xs font-bold px-3 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            >
              <option value="featured" className="bg-[#121218]">Featured First</option>
              <option value="price-low" className="bg-[#121218]">Price: Low to High</option>
              <option value="price-high" className="bg-[#121218]">Price: High to Low</option>
              <option value="rating" className="bg-[#121218]">Highest Rated</option>
              <option value="newest" className="bg-[#121218]">Newest Arrivals</option>
            </select>
          </div>

          <div className="bg-[#181822] p-1 rounded-xl flex items-center space-x-1 border border-white/10">
            <button
              onClick={() => setViewStyle('grid')}
              className={`p-1.5 rounded-lg transition-all ${
                viewStyle === 'grid' ? 'bg-[#242436] text-indigo-300 shadow-xs border border-white/10' : 'text-slate-500'
              }`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewStyle('list')}
              className={`p-1.5 rounded-lg transition-all ${
                viewStyle === 'list' ? 'bg-[#242436] text-indigo-300 shadow-xs border border-white/10' : 'text-slate-500'
              }`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>

        </div>

      </div>

      {/* Active Filter Tags Bar */}
      {(filterState.category !== 'all' || filterState.brand !== 'all' || filterState.ram !== 'all' || filterState.inStockOnly || filterState.search) && (
        <div className="flex items-center flex-wrap gap-2 text-xs">
          <span className="text-slate-400 font-semibold text-[11px]">Active Filters:</span>

          {filterState.search && (
            <span className="bg-indigo-950/80 text-indigo-300 border border-indigo-500/30 px-2.5 py-1 rounded-lg font-bold flex items-center space-x-1">
              <span>"{filterState.search}"</span>
              <X className="w-3.5 h-3.5 cursor-pointer text-indigo-400 hover:text-white" onClick={() => setFilterState(p => ({ ...p, search: '' }))} />
            </span>
          )}

          {filterState.category !== 'all' && (
            <span className="bg-pink-950/80 text-pink-300 border border-pink-500/30 px-2.5 py-1 rounded-lg font-bold flex items-center space-x-1">
              <span>Cat: {filterState.category}</span>
              <X className="w-3.5 h-3.5 cursor-pointer text-pink-400 hover:text-white" onClick={() => setFilterState(p => ({ ...p, category: 'all' }))} />
            </span>
          )}

          {filterState.brand !== 'all' && (
            <span className="bg-indigo-950/80 text-indigo-300 border border-indigo-500/30 px-2.5 py-1 rounded-lg font-bold flex items-center space-x-1">
              <span>Brand: {filterState.brand}</span>
              <X className="w-3.5 h-3.5 cursor-pointer text-indigo-400 hover:text-white" onClick={() => setFilterState(p => ({ ...p, brand: 'all' }))} />
            </span>
          )}

          {filterState.ram !== 'all' && (
            <span className="bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 px-2.5 py-1 rounded-lg font-bold flex items-center space-x-1">
              <span>RAM: {filterState.ram}</span>
              <X className="w-3.5 h-3.5 cursor-pointer text-emerald-400 hover:text-white" onClick={() => setFilterState(p => ({ ...p, ram: 'all' }))} />
            </span>
          )}

          {filterState.inStockOnly && (
            <span className="bg-amber-950/80 text-amber-300 border border-amber-500/30 px-2.5 py-1 rounded-lg font-bold flex items-center space-x-1">
              <span>In Stock Only</span>
              <X className="w-3.5 h-3.5 cursor-pointer text-amber-400 hover:text-white" onClick={() => setFilterState(p => ({ ...p, inStockOnly: false }))} />
            </span>
          )}

          <button
            onClick={resetFilters}
            className="text-pink-400 hover:underline font-bold text-xs flex items-center space-x-1 ml-2"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Clear All</span>
          </button>
        </div>
      )}

      {/* Main Grid / List */}
      {sortedProducts.length === 0 ? (
        <div className="bg-[#111116] rounded-3xl border border-white/10 p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-[#181822] text-indigo-400 border border-white/10 flex items-center justify-center mx-auto">
            <Search className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-extrabold text-slate-100">No phones or accessories found</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Try adjusting your search criteria, price range, or category filter.
          </p>
          <button
            onClick={resetFilters}
            className="bg-indigo-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-indigo-500 transition-all shadow-sm"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className={
          viewStyle === 'grid'
            ? 'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4'
            : 'space-y-4'
        }>
          {sortedProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onAddToCart={onAddToCart}
              onBuyNow={onBuyNow}
            />
          ))}
        </div>
      )}

      {/* Slide-over Filter Drawer */}
      {showFilterDrawer && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex justify-end animate-in fade-in">
          <div className="w-full max-w-md bg-[#121218] border-l border-white/10 text-slate-100 h-full shadow-2xl p-6 overflow-y-auto flex flex-col justify-between animate-in slide-in-from-right duration-300">
            
            <div className="space-y-6">
              
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center space-x-2">
                  <Filter className="w-5 h-5 text-indigo-400" />
                  <h3 className="text-base font-extrabold text-slate-100">Filter Products</h3>
                </div>
                <button onClick={() => setShowFilterDrawer(false)} className="p-1 hover:bg-[#1C1C28] rounded-lg text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Price Range Slider */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-200 flex justify-between">
                  <span>Price Range (BDT ৳)</span>
                  <span className="text-indigo-400 font-extrabold">
                    ৳{filterState.priceRange[0].toLocaleString()} - ৳{filterState.priceRange[1].toLocaleString()}
                  </span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="200000"
                  step="5000"
                  value={filterState.priceRange[1]}
                  onChange={(e) => setFilterState((prev) => ({ ...prev, priceRange: [prev.priceRange[0], Number(e.target.value)] }))}
                  className="w-full accent-indigo-500 cursor-pointer"
                />
              </div>

              {/* Brand Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-200">Brand</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setFilterState(p => ({ ...p, brand: 'all' }))}
                    className={`py-1.5 px-3 rounded-xl text-xs font-bold border text-left transition-all ${
                      filterState.brand === 'all' ? 'bg-indigo-600 text-white border-indigo-500' : 'bg-[#181822] border-white/10 text-slate-300 hover:bg-[#20202E]'
                    }`}
                  >
                    All Brands
                  </button>
                  {['Apple', 'Samsung', 'Xiaomi', 'Vivo', 'Realme', 'OnePlus', 'Anker', 'Baseus', 'Oraimo', 'Symphony'].map((b) => (
                    <button
                      key={b}
                      onClick={() => setFilterState(p => ({ ...p, brand: b as BrandType }))}
                      className={`py-1.5 px-3 rounded-xl text-xs font-semibold border text-left transition-all ${
                        filterState.brand === b ? 'bg-indigo-600 text-white border-indigo-500' : 'bg-[#181822] border-white/10 text-slate-300 hover:bg-[#20202E]'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              {/* RAM Filter */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-200">RAM Capacity</label>
                <div className="flex flex-wrap gap-2 text-xs">
                  {['all', '4GB', '8GB', '12GB', '16GB'].map((r) => (
                    <button
                      key={r}
                      onClick={() => setFilterState(p => ({ ...p, ram: r }))}
                      className={`px-3 py-1.5 rounded-xl font-bold border transition-all ${
                        filterState.ram === r ? 'bg-pink-600 text-white border-pink-500' : 'bg-[#181822] border-white/10 text-slate-300 hover:bg-[#20202E]'
                      }`}
                    >
                      {r === 'all' ? 'Any RAM' : r}
                    </button>
                  ))}
                </div>
              </div>

              {/* In Stock Only Toggle */}
              <div className="pt-2 border-t border-white/10 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200">In Stock Devices Only</span>
                <button
                  onClick={() => setFilterState(p => ({ ...p, inStockOnly: !p.inStockOnly }))}
                  className={`w-11 h-6 rounded-full p-1 transition-colors ${
                    filterState.inStockOnly ? 'bg-indigo-600' : 'bg-zinc-700'
                  }`}
                >
                  <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                    filterState.inStockOnly ? 'translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>

            </div>

            {/* Bottom Buttons */}
            <div className="pt-6 border-t border-white/10 flex space-x-3">
              <button
                onClick={resetFilters}
                className="flex-1 py-2.5 rounded-xl border border-white/10 text-slate-300 text-xs font-bold hover:bg-[#181822]"
              >
                Reset
              </button>
              <button
                onClick={() => setShowFilterDrawer(false)}
                className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-extrabold hover:bg-indigo-500 shadow-md"
              >
                Apply Filters
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
