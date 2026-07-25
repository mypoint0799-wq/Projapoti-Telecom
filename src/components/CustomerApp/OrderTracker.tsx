import React, { useState } from 'react';
import { Order, OrderStatusType } from '../../types';
import { 
  PackageCheck, 
  Search, 
  CheckCircle2, 
  Clock, 
  Truck, 
  MapPin, 
  PhoneCall, 
  MessageSquare,
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

interface OrderTrackerProps {
  orders: Order[];
  onContactSupport: () => void;
}

export const OrderTracker: React.FC<OrderTrackerProps> = ({ orders, onContactSupport }) => {
  const [selectedOrderId, setSelectedOrderId] = useState<string>(orders.length > 0 ? orders[0].id : '');
  const [searchQuery, setSearchQuery] = useState('');

  const activeOrder = orders.find(o => o.id === selectedOrderId || o.orderNumber.toLowerCase() === searchQuery.toLowerCase()) || orders[0];

  const steps: { status: OrderStatusType; label: string; desc: string }[] = [
    { status: 'Pending', label: 'Order Received', desc: 'Received & waiting verification' },
    { status: 'Processing', label: 'Verified & Packed', desc: 'IMEI logged & warranty card sealed' },
    { status: 'Shipped', label: 'Dispatched to Courier', desc: 'Express rider on route' },
    { status: 'Delivered', label: 'Delivered', desc: 'Received & inspected by customer' },
  ];

  const getStepStatus = (stepStatus: OrderStatusType, currentStatus: OrderStatusType) => {
    const orderIndex = steps.findIndex(s => s.status === currentStatus);
    const stepIndex = steps.findIndex(s => s.status === stepStatus);

    if (stepIndex < orderIndex) return 'completed';
    if (stepIndex === orderIndex) return 'current';
    return 'upcoming';
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 my-6">
      
      {/* Search Header */}
      <div className="bg-[#121218] p-6 rounded-3xl border border-white/10 shadow-xs space-y-4 text-slate-100">
        <div className="flex items-center space-x-2">
          <PackageCheck className="w-6 h-6 text-indigo-400" />
          <div>
            <h2 className="text-lg font-black text-slate-100">Live Order Tracker</h2>
            <p className="text-xs text-slate-400">
              Track real-time delivery status for PROJAPOTI TELECOM orders
            </p>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Enter Order ID (e.g. PT-2026-8812 or 017xxxxxxxx)"
            className="w-full pl-10 pr-24 py-3 rounded-2xl bg-[#181822] border border-white/10 text-xs font-bold text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
          />
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-3.5" />
          <button
            onClick={() => {}}
            className="absolute right-2 top-2 bg-indigo-600 text-white text-xs font-bold px-4 py-1.5 rounded-xl hover:bg-indigo-500 transition-all"
          >
            Track
          </button>
        </div>

        {/* Order Selector Chips */}
        {orders.length > 0 && (
          <div className="flex items-center space-x-2 overflow-x-auto pb-1">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Your Orders:</span>
            {orders.map((ord) => (
              <button
                key={ord.id}
                onClick={() => setSelectedOrderId(ord.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition-all ${
                  activeOrder?.id === ord.id
                    ? 'bg-indigo-600 text-white border-indigo-500 shadow-xs'
                    : 'bg-[#181822] border-white/10 text-slate-300 hover:bg-[#20202E]'
                }`}
              >
                {ord.orderNumber} ({ord.status})
              </button>
            ))}
          </div>
        )}
      </div>

      {activeOrder ? (
        <div className="space-y-6">
          
          {/* Main Status Timeline Card */}
          <div className="bg-[#121218] p-6 sm:p-8 rounded-3xl border border-white/10 shadow-md space-y-8 text-slate-100">
            
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <span className="text-xs font-bold text-indigo-300 bg-indigo-950/80 border border-indigo-500/30 px-2.5 py-1 rounded-full">
                  Order ID: {activeOrder.orderNumber}
                </span>
                <h3 className="text-xl font-black text-slate-100 mt-1">
                  Estimated Arrival: <span className="text-emerald-400">{activeOrder.estimatedDeliveryDate}</span>
                </h3>
              </div>

              <div className="text-right">
                <span className={`text-xs font-extrabold px-3 py-1 rounded-full border uppercase tracking-wider ${
                  activeOrder.status === 'Delivered' 
                    ? 'bg-emerald-950/80 text-emerald-300 border-emerald-500/30' 
                    : activeOrder.status === 'Shipped' 
                    ? 'bg-indigo-950/80 text-indigo-300 border-indigo-500/30' 
                    : 'bg-amber-950/80 text-amber-300 border-amber-500/30'
                }`}>
                  Current Status: {activeOrder.status}
                </span>
                <p className="text-[11px] text-slate-400 mt-1">Placed on {new Date(activeOrder.createdAt).toLocaleDateString()}</p>
              </div>
            </div>

            {/* 4-Step Animated Progress Bar */}
            <div className="relative py-4">
              <div className="hidden sm:block absolute top-1/2 left-0 right-0 h-1 bg-white/10 -translate-y-1/2 z-0"></div>

              <div className="grid grid-cols-1 sm:grid-cols-4 gap-6 relative z-10">
                {steps.map((stepItem, idx) => {
                  const state = getStepStatus(stepItem.status, activeOrder.status);

                  return (
                    <div key={idx} className="flex sm:flex-col items-center sm:text-center space-x-3 sm:space-x-0 space-y-0 sm:space-y-2">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shadow-md transition-all ${
                        state === 'completed'
                          ? 'bg-emerald-600 text-white'
                          : state === 'current'
                          ? 'bg-indigo-600 text-white ring-4 ring-indigo-500/30 animate-pulse'
                          : 'bg-[#181822] text-slate-500 border border-white/10'
                      }`}>
                        {state === 'completed' ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : (
                          <span>{idx + 1}</span>
                        )}
                      </div>

                      <div>
                        <div className={`text-xs font-extrabold ${state === 'current' ? 'text-indigo-400' : 'text-slate-100'}`}>
                          {stepItem.label}
                        </div>
                        <div className="text-[10px] text-slate-400 leading-tight mt-0.5">
                          {stepItem.desc}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Detailed Items & Delivery Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10 text-xs">
              
              {/* Ordered Phone / Gadgets */}
              <div className="space-y-3">
                <h4 className="font-extrabold text-slate-100 uppercase tracking-wider">
                  Ordered Products
                </h4>
                <div className="space-y-2">
                  {activeOrder.items.map((item, i) => (
                    <div key={i} className="flex items-center space-x-3 bg-[#181822] p-2.5 rounded-2xl border border-white/10">
                      <img src={item.product.image} alt="" className="w-10 h-10 object-contain rounded-lg bg-[#0A0A0C] p-1" />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-slate-100 truncate">{item.product.title}</p>
                        <p className="text-[10px] text-slate-400">Qty: {item.quantity} | BDT ৳{item.unitPrice.toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Delivery Details */}
              <div className="space-y-3 bg-[#161622] p-4 rounded-2xl border border-indigo-500/20">
                <h4 className="font-extrabold text-indigo-300 uppercase tracking-wider flex items-center space-x-1">
                  <MapPin className="w-4 h-4 text-indigo-400" />
                  <span>Delivery Destination</span>
                </h4>
                <div className="space-y-1 text-slate-300">
                  <p className="font-extrabold text-slate-100">{activeOrder.customer.fullName}</p>
                  <p>{activeOrder.customer.address}</p>
                  <p className="font-semibold text-indigo-300">Phone: {activeOrder.customer.phone}</p>
                  <p className="text-[10px] text-slate-400 mt-2">
                    Payment Method: <strong className="uppercase text-slate-200">{activeOrder.payment.method}</strong> (Total ৳{activeOrder.totalAmount.toLocaleString()})
                  </p>
                </div>
              </div>

            </div>

            {/* Customer Support Hub */}
            <div className="bg-[#181822] border border-white/10 text-white p-4 rounded-2xl flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-pink-500/20 text-pink-400 flex items-center justify-center border border-pink-500/30">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-xs text-slate-100">Need Order Assistance?</div>
                  <div className="text-[10px] text-slate-400">Call PROJAPOTI Hotline +880 1700-000000 or WhatsApp</div>
                </div>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={onContactSupport}
                  className="bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold px-3 py-2 rounded-xl text-xs flex items-center space-x-1 transition-all"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp Chat</span>
                </button>
              </div>
            </div>

          </div>

        </div>
      ) : null}

    </div>
  );
};
