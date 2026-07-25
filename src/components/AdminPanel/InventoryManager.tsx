import React, { useState } from 'react';
import { Product, CategoryType, BrandType, WarrantyType } from '../../types';
import { 
  Package, 
  Search, 
  Plus, 
  Edit, 
  Trash2, 
  X, 
  ShieldCheck, 
  Zap, 
  Check, 
  Image as ImageIcon,
  DollarSign
} from 'lucide-react';

interface InventoryManagerProps {
  products: Product[];
  onAddProduct: (newProduct: Product) => void;
  onUpdateProduct: (updatedProduct: Product) => void;
  onDeleteProduct: (productId: string) => void;
  isAddModalOpen: boolean;
  setIsAddModalOpen: (val: boolean) => void;
}

export const InventoryManager: React.FC<InventoryManagerProps> = ({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  isAddModalOpen,
  setIsAddModalOpen,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [formData, setFormData] = useState<Partial<Product>>({
    title: '',
    category: 'smartphones',
    brand: 'Xiaomi',
    price: 25000,
    originalPrice: 28000,
    warranty: 'Official 1 Year Warranty',
    stockCount: 10,
    description: '',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',
    specs: {
      ram: '8GB',
      storage: '256GB',
      battery: '5000 mAh',
      processor: 'Snapdragon 7 Gen 3',
      camera: '50MP OIS',
      display: '6.67" AMOLED 120Hz',
    },
  });

  const filteredProducts = products.filter(
    (p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOpenEdit = (p: Product) => {
    setEditingProduct(p);
    setFormData(p);
    setIsAddModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingProduct) {
      const updated: Product = {
        ...editingProduct,
        ...formData,
        price: Number(formData.price),
        stockCount: Number(formData.stockCount),
      } as Product;
      onUpdateProduct(updated);
    } else {
      const created: Product = {
        id: `prod-${Date.now()}`,
        title: formData.title || 'New Smartphone',
        category: (formData.category as CategoryType) || 'smartphones',
        brand: (formData.brand as BrandType) || 'Xiaomi',
        price: Number(formData.price) || 20000,
        originalPrice: Number(formData.originalPrice) || 22000,
        discountPercent: 10,
        isFeatured: true,
        rating: 4.8,
        reviewCount: 1,
        image: formData.image || 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',
        images: [formData.image || 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80'],
        warranty: (formData.warranty as WarrantyType) || 'Official 1 Year Warranty',
        stockCount: Number(formData.stockCount) || 10,
        description: formData.description || 'Genuine smartphone with official warranty from PROJAPOTI TELECOM.',
        specs: formData.specs || { ram: '8GB', storage: '256GB', battery: '5000 mAh' },
        variants: [
          { id: `v-${Date.now()}-1`, colorName: 'Black', colorHex: '#000000', storage: formData.specs?.storage || '256GB', stock: 5 },
          { id: `v-${Date.now()}-2`, colorName: 'Blue', colorHex: '#1e3a8a', storage: formData.specs?.storage || '256GB', stock: 5 },
        ],
        createdAt: new Date().toISOString().split('T')[0],
      };
      onAddProduct(created);
    }

    setIsAddModalOpen(false);
    setEditingProduct(null);
  };

  return (
    <div className="space-y-6 my-6">
      
      {/* Search & Actions Header */}
      <div className="bg-[#121218] p-4 sm:p-6 rounded-3xl border border-white/10 shadow-xs flex flex-wrap items-center justify-between gap-4 text-slate-100">
        <div className="flex items-center space-x-3">
          <Package className="w-6 h-6 text-indigo-400" />
          <div>
            <h2 className="text-lg font-black text-slate-100">Inventory Management</h2>
            <p className="text-xs text-slate-400">Manage smartphones, chargers, earbuds & stock levels</p>
          </div>
        </div>

        <div className="flex items-center space-x-3 flex-1 max-w-md">
          <div className="relative flex-1">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search product title, brand..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#181822] border border-white/10 text-xs font-bold text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            />
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3" />
          </div>

          <button
            onClick={() => {
              setEditingProduct(null);
              setFormData({
                title: '',
                category: 'smartphones',
                brand: 'Xiaomi',
                price: 25000,
                warranty: 'Official 1 Year Warranty',
                stockCount: 10,
              });
              setIsAddModalOpen(true);
            }}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold px-4 py-2 rounded-xl text-xs flex items-center space-x-1.5 shadow-md transition-all"
          >
            <Plus className="w-4 h-4 text-pink-400" />
            <span>Add Item</span>
          </button>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-[#121218] rounded-3xl border border-white/10 shadow-xs overflow-hidden text-slate-100">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#181822] text-slate-400 font-extrabold uppercase tracking-wider border-b border-white/10">
              <tr>
                <th className="p-4">Product Info</th>
                <th className="p-4">Category / Brand</th>
                <th className="p-4">Price (BDT ৳)</th>
                <th className="p-4">Warranty</th>
                <th className="p-4">Stock Level</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filteredProducts.map((p) => (
                <tr key={p.id} className="hover:bg-[#1A1A24] transition-colors">
                  <td className="p-4">
                    <div className="flex items-center space-x-3">
                      <img src={p.image} alt="" className="w-12 h-12 object-contain bg-[#0A0A0C] border border-white/10 rounded-xl p-1 flex-shrink-0" />
                      <div>
                        <div className="font-extrabold text-slate-100 line-clamp-1">{p.title}</div>
                        <div className="text-[10px] text-slate-500">ID: {p.id}</div>
                      </div>
                    </div>
                  </td>

                  <td className="p-4">
                    <span className="font-bold text-slate-200 uppercase">{p.brand}</span>
                    <div className="text-[10px] text-indigo-400 font-semibold">{p.category}</div>
                  </td>

                  <td className="p-4">
                    <div className="font-black text-slate-100">BDT ৳{p.price.toLocaleString()}</div>
                    {p.originalPrice && <div className="text-[10px] text-slate-500 line-through">৳{p.originalPrice.toLocaleString()}</div>}
                  </td>

                  <td className="p-4">
                    <span className="bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 text-[10px] font-extrabold px-2.5 py-1 rounded-full">
                      {p.warranty}
                    </span>
                  </td>

                  <td className="p-4">
                    <span className={`font-extrabold text-xs px-2.5 py-1 rounded-full border ${
                      p.stockCount > 5 
                        ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/30' 
                        : p.stockCount > 0 
                        ? 'bg-amber-950/80 text-amber-300 border-amber-500/30' 
                        : 'bg-rose-950/80 text-rose-300 border-rose-500/30'
                    }`}>
                      {p.stockCount} units
                    </span>
                  </td>

                  <td className="p-4 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(p)}
                      className="p-2 text-indigo-300 bg-indigo-950/80 border border-indigo-500/30 hover:bg-indigo-900 rounded-xl transition-colors"
                      title="Edit Product"
                    >
                      <Edit className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => onDeleteProduct(p.id)}
                      className="p-2 text-rose-300 bg-rose-950/80 border border-rose-500/30 hover:bg-rose-900 rounded-xl transition-colors"
                      title="Delete Product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in">
          <div className="bg-[#121218] text-slate-100 w-full max-w-2xl rounded-3xl shadow-2xl border border-white/10 overflow-hidden my-auto animate-in zoom-in-95 duration-200">
            
            <div className="p-4 sm:p-6 bg-[#181822] border-b border-white/10 text-white flex justify-between items-center">
              <h3 className="text-base font-black text-slate-100">
                {editingProduct ? 'Edit Product Details' : 'Add New Phone / Accessory'}
              </h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-1 hover:bg-white/10 rounded-full text-slate-300 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="p-4 sm:p-6 space-y-4 max-h-[80vh] overflow-y-auto text-xs">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-300 mb-1">Product Title *</label>
                  <input
                    type="text"
                    required
                    value={formData.title || ''}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Xiaomi Redmi Note 13 Pro 5G"
                    className="w-full px-3 py-2 rounded-xl bg-[#181822] border border-white/10 font-bold text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Brand *</label>
                  <select
                    value={formData.brand || 'Xiaomi'}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-[#181822] border border-white/10 font-bold text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  >
                    {['Apple', 'Samsung', 'Xiaomi', 'Vivo', 'Realme', 'OnePlus', 'Anker', 'Baseus', 'Oraimo', 'Symphony'].map((b) => (
                      <option key={b} value={b} className="bg-[#121218] text-slate-100">{b}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Category *</label>
                  <select
                    value={formData.category || 'smartphones'}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-[#181822] border border-white/10 font-bold text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  >
                    <option value="smartphones" className="bg-[#121218] text-slate-100">Smartphones</option>
                    <option value="feature-phones" className="bg-[#121218] text-slate-100">Feature Phones</option>
                    <option value="audio" className="bg-[#121218] text-slate-100">Audio & Earbuds</option>
                    <option value="chargers" className="bg-[#121218] text-slate-100">Chargers & Cables</option>
                    <option value="smartwatches" className="bg-[#121218] text-slate-100">Smartwatches</option>
                    <option value="accessories" className="bg-[#121218] text-slate-100">Cases & Accessories</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Price BDT (৳) *</label>
                  <input
                    type="number"
                    required
                    value={formData.price || 0}
                    onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-[#181822] border border-white/10 font-bold text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Stock Quantity *</label>
                  <input
                    type="number"
                    required
                    value={formData.stockCount || 0}
                    onChange={(e) => setFormData({ ...formData, stockCount: Number(e.target.value) })}
                    className="w-full px-3 py-2 rounded-xl bg-[#181822] border border-white/10 font-bold text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-300 mb-1">Warranty Type *</label>
                  <input
                    type="text"
                    value={formData.warranty || ''}
                    onChange={(e) => setFormData({ ...formData, warranty: e.target.value as any })}
                    placeholder="e.g. Official 1 Year Warranty"
                    className="w-full px-3 py-2 rounded-xl bg-[#181822] border border-white/10 font-bold text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block font-bold text-slate-300 mb-1">Image URL</label>
                  <input
                    type="text"
                    value={formData.image || ''}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-[#181822] border border-white/10 text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex space-x-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 py-3 rounded-2xl border border-white/10 text-slate-300 font-bold hover:bg-[#181822]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 rounded-2xl bg-indigo-600 text-white font-extrabold shadow-md hover:bg-indigo-500"
                >
                  Save Product
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
