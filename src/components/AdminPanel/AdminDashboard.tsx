import React from 'react';
import { Product, Order } from '../../types';
import { 
  DollarSign, 
  ShoppingBag, 
  AlertTriangle, 
  TrendingUp, 
  Plus, 
  Package, 
  Clock, 
  CheckCircle2,
  ArrowUpRight,
  ShieldCheck
} from 'lucide-react';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  onNavigateToTab: (tab: 'inventory' | 'orders') => void;
  onOpenAddProduct: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  orders,
  onNavigateToTab,
  onOpenAddProduct,
}) => {
  const totalRevenue = orders.reduce((sum, o) => sum + (o.status !== 'Cancelled' ? o.totalAmount : 0), 0);
  const pendingOrdersCount = orders.filter((o) => o.status === 'Pending').length;
  const lowStockProducts = products.filter((p) => p.stockCount <= 5);

  return (
    <div className="space-y-6 my-6">
      
      {/* Header Studio Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-purple-950 to-indigo-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="bg-pink-500/30 text-pink-200 border border-pink-400/30 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase">
            SHOP OWNER DASHBOARD
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
            PROJAPOTI TELECOM Studio
          </h2>
          <p className="text-xs text-slate-300 mt-1 max-w-lg">
            Real-time inventory management, stock level alerts, and bKash / Nagad order verification portal.
          </p>
        </div>

        <div className="flex space-x-3">
          <button
            onClick={onOpenAddProduct}
            className="bg-pink-600 hover:bg-pink-700 text-white font-extrabold px-4 py-2.5 rounded-2xl text-xs flex items-center space-x-2 shadow-lg shadow-pink-600/30 transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            <span>Add New Product</span>
          </button>

          <button
            onClick={() => onNavigateToTab('orders')}
            className="bg-white text-slate-900 font-extrabold px-4 py-2.5 rounded-2xl text-xs flex items-center space-x-2 shadow-md hover:bg-slate-100 transition-all"
          >
            <ShoppingBag className="w-4 h-4 text-purple-600" />
            <span>View All Orders</span>
          </button>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Sales */}
        <div className="bg-[#121218] p-5 rounded-3xl border border-white/10 shadow-xs flex items-center justify-between text-slate-100">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Sales Revenue</span>
            <div className="text-2xl font-black text-slate-100 tracking-tight mt-1">
              BDT ৳{totalRevenue.toLocaleString()}
            </div>
            <p className="text-[10px] text-emerald-400 font-bold flex items-center space-x-1 mt-1">
              <TrendingUp className="w-3 h-3" />
              <span>Live Shop Sales</span>
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-emerald-950/80 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>

        {/* Total Orders */}
        <div className="bg-[#121218] p-5 rounded-3xl border border-white/10 shadow-xs flex items-center justify-between text-slate-100">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Orders Received</span>
            <div className="text-2xl font-black text-slate-100 tracking-tight mt-1">
              {orders.length} Orders
            </div>
            <p className="text-[10px] text-indigo-400 font-bold flex items-center space-x-1 mt-1">
              <Clock className="w-3 h-3" />
              <span>{pendingOrdersCount} Pending Verification</span>
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-indigo-950/80 text-indigo-400 border border-indigo-500/30 flex items-center justify-center font-bold">
            <ShoppingBag className="w-6 h-6" />
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="bg-[#121218] p-5 rounded-3xl border border-white/10 shadow-xs flex items-center justify-between text-slate-100">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Low Stock Warning</span>
            <div className="text-2xl font-black text-rose-400 tracking-tight mt-1">
              {lowStockProducts.length} Items
            </div>
            <p className="text-[10px] text-rose-400 font-bold flex items-center space-x-1 mt-1">
              <AlertTriangle className="w-3 h-3" />
              <span>Stock level ≤ 5 units</span>
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-rose-950/80 text-rose-400 border border-rose-500/30 flex items-center justify-center font-bold">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>

        {/* Total Active Inventory */}
        <div className="bg-[#121218] p-5 rounded-3xl border border-white/10 shadow-xs flex items-center justify-between text-slate-100">
          <div>
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Active Inventory</span>
            <div className="text-2xl font-black text-slate-100 tracking-tight mt-1">
              {products.length} Products
            </div>
            <p className="text-[10px] text-indigo-400 font-bold flex items-center space-x-1 mt-1">
              <Package className="w-3 h-3" />
              <span>Smartphones & Gadgets</span>
            </p>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-purple-950/80 text-purple-400 border border-purple-500/30 flex items-center justify-center font-bold">
            <Package className="w-6 h-6" />
          </div>
        </div>

      </div>

      {/* Recent Orders & Low Stock Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Orders Overview */}
        <div className="lg:col-span-2 bg-[#121218] p-6 rounded-3xl border border-white/10 shadow-xs space-y-4 text-slate-100">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-sm font-extrabold text-slate-100 tracking-tight flex items-center space-x-2">
              <ShoppingBag className="w-4 h-4 text-indigo-400" />
              <span>Recent Shop Orders</span>
            </h3>
            <button
              onClick={() => onNavigateToTab('orders')}
              className="text-xs font-bold text-indigo-400 hover:underline flex items-center space-x-1"
            >
              <span>Manage All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-white/10 overflow-x-auto text-xs">
            {orders.slice(0, 5).map((ord) => (
              <div key={ord.id} className="py-3 flex items-center justify-between gap-4">
                <div>
                  <div className="font-extrabold text-slate-100">{ord.orderNumber}</div>
                  <div className="text-slate-400 text-[11px]">{ord.customer.fullName} ({ord.customer.phone})</div>
                </div>

                <div className="text-right">
                  <div className="font-black text-slate-100">BDT ৳{ord.totalAmount.toLocaleString()}</div>
                  <span className="text-[10px] bg-pink-950/80 text-pink-300 border border-pink-500/30 font-extrabold px-2 py-0.5 rounded-full uppercase">
                    {ord.payment.method}
                  </span>
                </div>

                <span className={`text-[11px] font-extrabold px-2.5 py-1 rounded-full border ${
                  ord.status === 'Delivered' 
                    ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/30' 
                    : ord.status === 'Shipped' 
                    ? 'bg-indigo-950/80 text-indigo-300 border-indigo-500/30' 
                    : 'bg-amber-950/80 text-amber-300 border-amber-500/30'
                }`}>
                  {ord.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock Items Panel */}
        <div className="bg-[#121218] p-6 rounded-3xl border border-white/10 shadow-xs space-y-4 text-slate-100">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <h3 className="text-sm font-extrabold text-slate-100 tracking-tight flex items-center space-x-2">
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              <span>Low Stock Alerts</span>
            </h3>
            <button
              onClick={() => onNavigateToTab('inventory')}
              className="text-xs font-bold text-indigo-400 hover:underline"
            >
              Inventory
            </button>
          </div>

          <div className="divide-y divide-white/10 text-xs">
            {lowStockProducts.length === 0 ? (
              <p className="text-slate-500 py-4 text-center">All products are well stocked!</p>
            ) : (
              lowStockProducts.map((p) => (
                <div key={p.id} className="py-2.5 flex items-center justify-between">
                  <div className="flex items-center space-x-2 min-w-0">
                    <img src={p.image} alt="" className="w-8 h-8 object-contain bg-[#0A0A0C] border border-white/10 rounded-lg p-1" />
                    <div className="truncate">
                      <p className="font-bold text-slate-100 truncate">{p.title}</p>
                      <p className="text-[10px] text-slate-400">BDT ৳{p.price.toLocaleString()}</p>
                    </div>
                  </div>

                  <span className="bg-rose-950/80 text-rose-300 border border-rose-500/30 font-black text-[11px] px-2 py-0.5 rounded-full whitespace-nowrap">
                    {p.stockCount} left
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
};
