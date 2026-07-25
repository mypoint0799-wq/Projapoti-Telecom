import React, { useState } from 'react';
import { Order, OrderStatusType } from '../../types';
import { 
  ShoppingBag, 
  Search, 
  CheckCircle2, 
  Clock, 
  Truck, 
  XCircle, 
  MapPin, 
  PhoneCall, 
  Printer, 
  Eye, 
  CreditCard,
  ShieldCheck,
  Check
} from 'lucide-react';

interface OrderManagerProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, newStatus: OrderStatusType) => void;
  onVerifyPayment: (orderId: string) => void;
}

export const OrderManager: React.FC<OrderManagerProps> = ({
  orders,
  onUpdateOrderStatus,
  onVerifyPayment,
}) => {
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter((o) => {
    if (statusFilter !== 'all' && o.status !== statusFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        o.orderNumber.toLowerCase().includes(q) ||
        o.customer.fullName.toLowerCase().includes(q) ||
        o.customer.phone.includes(q) ||
        (o.payment.transactionId && o.payment.transactionId.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="space-y-6 my-6">
      
      {/* Search & Tabs Header */}
      <div className="bg-[#121218] p-4 sm:p-6 rounded-3xl border border-white/10 shadow-xs space-y-4 text-slate-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <ShoppingBag className="w-6 h-6 text-indigo-400" />
            <div>
              <h2 className="text-lg font-black text-slate-100">Order Management</h2>
              <p className="text-xs text-slate-400">Verify bKash/Nagad TrxIDs and update courier status</p>
            </div>
          </div>

          <div className="relative w-full max-w-xs">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ID, phone, TrxID..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-[#181822] border border-white/10 text-xs font-bold text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
            />
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3" />
          </div>
        </div>

        {/* Status Filter Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 text-xs">
          {['all', 'Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-xl font-extrabold whitespace-nowrap transition-all ${
                statusFilter === st
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'bg-[#181822] text-slate-300 hover:bg-[#1A1A24]'
              }`}
            >
              {st === 'all' ? 'All Orders' : st}
            </button>
          ))}
        </div>
      </div>

      {/* Order Table */}
      <div className="bg-[#121218] rounded-3xl border border-white/10 shadow-xs overflow-hidden text-slate-100">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#181822] text-slate-400 font-extrabold uppercase tracking-wider border-b border-white/10">
              <tr>
                <th className="p-4">Order ID & Date</th>
                <th className="p-4">Customer Details</th>
                <th className="p-4">Payment & TrxID</th>
                <th className="p-4">Total Amount</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Update Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filteredOrders.map((ord) => (
                <tr key={ord.id} className="hover:bg-[#1A1A24] transition-colors">
                  <td className="p-4">
                    <div className="font-extrabold text-slate-100">{ord.orderNumber}</div>
                    <div className="text-[10px] text-slate-500">
                      {new Date(ord.createdAt).toLocaleString()}
                    </div>
                  </td>

                  <td className="p-4">
                    <div className="font-bold text-slate-100">{ord.customer.fullName}</div>
                    <div className="text-indigo-400 font-medium">{ord.customer.phone}</div>
                    <div className="text-[10px] text-slate-400 truncate max-w-[160px]">{ord.customer.address}</div>
                  </td>

                  <td className="p-4">
                    <span className="font-extrabold uppercase text-pink-300 bg-pink-950/80 border border-pink-500/30 px-2 py-0.5 rounded-md text-[10px]">
                      {ord.payment.method}
                    </span>
                    {ord.payment.transactionId && (
                      <div className="text-[11px] text-slate-300 font-mono font-bold mt-1">
                        Trx: {ord.payment.transactionId}
                      </div>
                    )}
                    <div className="mt-1">
                      {ord.payment.status === 'verified' ? (
                        <span className="text-[10px] text-emerald-400 font-bold flex items-center space-x-0.5">
                          <Check className="w-3 h-3 text-emerald-400" />
                          <span>Payment Verified</span>
                        </span>
                      ) : (
                        <button
                          onClick={() => onVerifyPayment(ord.id)}
                          className="text-[10px] bg-emerald-600 text-white font-extrabold px-2 py-0.5 rounded-md hover:bg-emerald-500 transition-colors"
                        >
                          Verify TrxID
                        </button>
                      )}
                    </div>
                  </td>

                  <td className="p-4">
                    <div className="font-black text-slate-100">BDT ৳{ord.totalAmount.toLocaleString()}</div>
                    <div className="text-[10px] text-slate-500">{ord.items.length} item(s)</div>
                  </td>

                  <td className="p-4">
                    <span className={`font-extrabold text-[11px] px-2.5 py-1 rounded-full border ${
                      ord.status === 'Delivered' 
                        ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/30' 
                        : ord.status === 'Shipped' 
                        ? 'bg-indigo-950/80 text-indigo-300 border-indigo-500/30' 
                        : ord.status === 'Cancelled'
                        ? 'bg-rose-950/80 text-rose-300 border-rose-500/30'
                        : 'bg-amber-950/80 text-amber-300 border-amber-500/30'
                    }`}>
                      {ord.status}
                    </span>
                  </td>

                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <select
                        value={ord.status}
                        onChange={(e) => onUpdateOrderStatus(ord.id, e.target.value as OrderStatusType)}
                        className="bg-[#181822] border border-white/10 text-slate-100 text-xs font-bold px-2 py-1 rounded-xl focus:outline-none"
                      >
                        <option value="Pending" className="bg-[#121218] text-slate-100">Pending</option>
                        <option value="Processing" className="bg-[#121218] text-slate-100">Processing</option>
                        <option value="Shipped" className="bg-[#121218] text-slate-100">Shipped</option>
                        <option value="Delivered" className="bg-[#121218] text-slate-100">Delivered</option>
                        <option value="Cancelled" className="bg-[#121218] text-slate-100">Cancelled</option>
                      </select>

                      <button
                        onClick={() => setSelectedOrder(ord)}
                        className="p-1.5 text-indigo-300 bg-indigo-950/80 border border-indigo-500/30 hover:bg-indigo-900 rounded-xl"
                        title="View Full Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Inspection Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-[#121218] text-slate-100 w-full max-w-lg rounded-3xl shadow-2xl p-6 border border-white/10 space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-base font-black text-slate-100">
                Order Invoice: {selectedOrder.orderNumber}
              </h3>
              <button onClick={() => setSelectedOrder(null)} className="p-1 hover:bg-white/10 rounded-full text-slate-400 hover:text-white">
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div className="bg-[#181822] p-3 rounded-2xl border border-white/10 space-y-1">
                <p className="font-bold text-slate-100">Customer: {selectedOrder.customer.fullName}</p>
                <p className="text-indigo-400 font-semibold">Phone: {selectedOrder.customer.phone}</p>
                <p className="text-slate-300">Address: {selectedOrder.customer.address}</p>
              </div>

              <div className="space-y-2">
                <p className="font-bold text-slate-300 uppercase">Items Ordered:</p>
                {selectedOrder.items.map((item, i) => (
                  <div key={i} className="flex justify-between border-b border-white/10 pb-1">
                    <span className="text-slate-200">{item.product.title} (x{item.quantity})</span>
                    <span className="font-bold text-slate-100">৳{(item.unitPrice * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2 border-t border-white/10 flex justify-between text-sm font-black text-slate-100">
                <span>Total Payable Amount:</span>
                <span className="text-indigo-400">BDT ৳{selectedOrder.totalAmount.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedOrder(null)}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold rounded-2xl transition-colors"
            >
              Close Invoice
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
