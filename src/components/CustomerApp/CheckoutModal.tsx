import React, { useState } from 'react';
import { CartItem, Coupon, CustomerInfo, PaymentMethodType, Order } from '../../types';
import { 
  X, 
  MapPin, 
  Phone, 
  User, 
  CreditCard, 
  CheckCircle2, 
  Truck, 
  ShieldCheck, 
  QrCode, 
  Copy,
  Printer
} from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  appliedCoupon?: Coupon;
  discountAmount?: number;
  onCompleteOrder: (newOrder: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  appliedCoupon,
  discountAmount = 0,
  onCompleteOrder,
}) => {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [customer, setCustomer] = useState<CustomerInfo>({
    fullName: 'Mohammad Rahim',
    phone: '01711223344',
    email: 'rahim.telecom@gmail.com',
    division: 'Dhaka',
    district: 'Dhaka City',
    address: 'House 14, Road 5, Sector 3, Uttara, Dhaka',
    deliveryZone: 'inside_dhaka',
    orderNotes: 'Call before delivery',
  });

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('bkash');
  const [senderPhone, setSenderPhone] = useState('01711223344');
  const [trxId, setTrxId] = useState('BK9928174X');
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const deliveryFee = customer.deliveryZone === 'inside_dhaka' ? 80 : customer.deliveryZone === 'outside_dhaka' ? 150 : 0;
  const totalAmount = subtotal - discountAmount + deliveryFee;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    const newOrderNumber = `PT-2026-${Math.floor(1000 + Math.random() * 9000)}`;

    const orderObj: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: newOrderNumber,
      createdAt: new Date().toISOString(),
      customer,
      items: cartItems,
      subtotal,
      deliveryFee,
      discount: discountAmount,
      couponCode: appliedCoupon?.code,
      totalAmount,
      payment: {
        method: paymentMethod,
        senderPhone: paymentMethod !== 'cod' ? senderPhone : undefined,
        transactionId: paymentMethod !== 'cod' ? trxId : undefined,
        status: paymentMethod === 'cod' ? 'unverified' : 'pending',
      },
      status: 'Pending',
      trackingTimeline: [
        {
          status: 'Pending',
          label: 'Order Placed',
          description: `Order received at Projapoti Telecom (${paymentMethod.toUpperCase()})`,
          timestamp: new Date().toLocaleString(),
          isCompleted: true,
          isCurrent: true,
        },
        {
          status: 'Processing',
          label: 'Payment & Address Verified',
          description: 'Shop admin team will review order IMEI & invoice details',
          isCompleted: false,
          isCurrent: false,
        },
        {
          status: 'Shipped',
          label: 'Dispatched to Courier',
          description: 'Handed to courier express rider',
          isCompleted: false,
          isCurrent: false,
        },
        {
          status: 'Delivered',
          label: 'Delivered to Customer',
          description: 'Safe arrival with official warranty receipt',
          isCompleted: false,
          isCurrent: false,
        },
      ],
      estimatedDeliveryDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    };

    setCreatedOrder(orderObj);
    onCompleteOrder(orderObj);
    setStep('success');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in">
      <div className="bg-[#121218] text-slate-100 w-full max-w-2xl rounded-3xl shadow-2xl border border-white/10 overflow-hidden my-auto animate-in zoom-in-95 duration-200">
        
        {step === 'form' ? (
          <div>
            {/* Header */}
            <div className="p-4 sm:p-6 bg-gradient-to-r from-indigo-950 via-purple-950 to-slate-900 text-white flex justify-between items-center border-b border-white/10">
              <div>
                <span className="bg-pink-500/20 text-pink-300 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border border-pink-500/30">
                  PROJAPOTI TELECOM CHECKOUT
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold tracking-tight mt-1 text-slate-100">
                  Complete Your Order
                </h3>
              </div>
              <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded-full text-slate-300 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handlePlaceOrder} className="p-4 sm:p-6 space-y-6 max-h-[80vh] overflow-y-auto">
              
              {/* Delivery Info */}
              <div className="space-y-3">
                <h4 className="text-xs font-extrabold text-slate-100 uppercase tracking-wider flex items-center space-x-1.5 border-b border-white/10 pb-2">
                  <MapPin className="w-4 h-4 text-indigo-400" />
                  <span>1. Delivery Address (Bangladesh)</span>
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={customer.fullName}
                      onChange={(e) => setCustomer({ ...customer, fullName: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-[#181822] border border-white/10 text-slate-100 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-300 mb-1">Phone Number (11 Digits) *</label>
                    <input
                      type="tel"
                      required
                      value={customer.phone}
                      onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
                      placeholder="017xxxxxxxx"
                      className="w-full px-3 py-2 rounded-xl bg-[#181822] border border-white/10 text-slate-100 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-300 mb-1">Delivery Location Zone *</label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setCustomer({ ...customer, deliveryZone: 'inside_dhaka' })}
                        className={`p-2.5 rounded-xl border text-center transition-all ${
                          customer.deliveryZone === 'inside_dhaka'
                            ? 'bg-indigo-950/80 border-indigo-500 text-indigo-300 font-bold ring-2 ring-indigo-500/30'
                            : 'bg-[#181822] border-white/10 text-slate-300 hover:bg-[#20202E]'
                        }`}
                      >
                        <div>Inside Dhaka</div>
                        <div className="text-[10px] text-indigo-400 font-black">৳80 Fee</div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCustomer({ ...customer, deliveryZone: 'outside_dhaka' })}
                        className={`p-2.5 rounded-xl border text-center transition-all ${
                          customer.deliveryZone === 'outside_dhaka'
                            ? 'bg-indigo-950/80 border-indigo-500 text-indigo-300 font-bold ring-2 ring-indigo-500/30'
                            : 'bg-[#181822] border-white/10 text-slate-300 hover:bg-[#20202E]'
                        }`}
                      >
                        <div>Outside Dhaka</div>
                        <div className="text-[10px] text-indigo-400 font-black">৳150 Fee</div>
                      </button>

                      <button
                        type="button"
                        onClick={() => setCustomer({ ...customer, deliveryZone: 'store_pickup' })}
                        className={`p-2.5 rounded-xl border text-center transition-all ${
                          customer.deliveryZone === 'store_pickup'
                            ? 'bg-indigo-950/80 border-indigo-500 text-indigo-300 font-bold ring-2 ring-indigo-500/30'
                            : 'bg-[#181822] border-white/10 text-slate-300 hover:bg-[#20202E]'
                        }`}
                      >
                        <div>Store Pickup</div>
                        <div className="text-[10px] text-emerald-400 font-black">FREE</div>
                      </button>
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold text-slate-300 mb-1">Full Delivery Address *</label>
                    <input
                      type="text"
                      required
                      value={customer.address}
                      onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
                      placeholder="House/Road no, Area, Landmark"
                      className="w-full px-3 py-2 rounded-xl bg-[#181822] border border-white/10 text-slate-100 font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-500/30"
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method Selection */}
              <div className="space-y-3">
                <h4 className="text-xs font-extrabold text-slate-100 uppercase tracking-wider flex items-center space-x-1.5 border-b border-white/10 pb-2">
                  <CreditCard className="w-4 h-4 text-pink-400" />
                  <span>2. Select Payment Method</span>
                </h4>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                  
                  {/* bKash */}
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bkash')}
                    className={`p-3 rounded-2xl border flex flex-col items-center space-y-1 transition-all ${
                      paymentMethod === 'bkash'
                        ? 'bg-pink-950/80 border-pink-500 text-pink-300 font-extrabold ring-2 ring-pink-500/30'
                        : 'bg-[#181822] border-white/10 text-slate-300 hover:bg-[#20202E]'
                    }`}
                  >
                    <span className="bg-pink-600 text-white px-2 py-0.5 rounded-md text-[10px] font-black">
                      bKash
                    </span>
                    <span>Mobile Banking</span>
                  </button>

                  {/* Nagad */}
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('nagad')}
                    className={`p-3 rounded-2xl border flex flex-col items-center space-y-1 transition-all ${
                      paymentMethod === 'nagad'
                        ? 'bg-amber-950/80 border-amber-500 text-amber-300 font-extrabold ring-2 ring-amber-500/30'
                        : 'bg-[#181822] border-white/10 text-slate-300 hover:bg-[#20202E]'
                    }`}
                  >
                    <span className="bg-orange-600 text-white px-2 py-0.5 rounded-md text-[10px] font-black">
                      Nagad
                    </span>
                    <span>Mobile Banking</span>
                  </button>

                  {/* Cash on Delivery */}
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cod')}
                    className={`p-3 rounded-2xl border flex flex-col items-center space-y-1 transition-all ${
                      paymentMethod === 'cod'
                        ? 'bg-indigo-950/80 border-indigo-500 text-indigo-300 font-extrabold ring-2 ring-indigo-500/30'
                        : 'bg-[#181822] border-white/10 text-slate-300 hover:bg-[#20202E]'
                    }`}
                  >
                    <span className="bg-indigo-600 text-white px-2 py-0.5 rounded-md text-[10px] font-black">
                      COD
                    </span>
                    <span>Cash on Delivery</span>
                  </button>

                  {/* Card / Rocket */}
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-2xl border flex flex-col items-center space-y-1 transition-all ${
                      paymentMethod === 'card'
                        ? 'bg-purple-950/80 border-purple-500 text-purple-300 font-extrabold ring-2 ring-purple-500/30'
                        : 'bg-[#181822] border-white/10 text-slate-300 hover:bg-[#20202E]'
                    }`}
                  >
                    <span className="bg-purple-600 text-white px-2 py-0.5 rounded-md text-[10px] font-black">
                      Card / EMI
                    </span>
                    <span>Debit & Credit</span>
                  </button>

                </div>

                {/* Mobile Banking Input Helper */}
                {paymentMethod !== 'cod' && (
                  <div className="bg-[#1B1220] p-3.5 rounded-2xl border border-pink-500/30 space-y-2 text-xs">
                    <p className="font-bold text-pink-300 flex items-center space-x-1">
                      <QrCode className="w-4 h-4 text-pink-400" />
                      <span>Send Money to Projapoti Merchant: <strong className="text-slate-100">01700-000000</strong></span>
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      <div>
                        <label className="block text-[10px] font-bold text-slate-300">Your {paymentMethod.toUpperCase()} Account No *</label>
                        <input
                          type="text"
                          required
                          value={senderPhone}
                          onChange={(e) => setSenderPhone(e.target.value)}
                          placeholder="017xxxxxxxx"
                          className="w-full px-2.5 py-1.5 rounded-xl bg-[#181822] border border-pink-500/40 text-slate-100 font-bold"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-300">Transaction ID (TrxID) *</label>
                        <input
                          type="text"
                          required
                          value={trxId}
                          onChange={(e) => setTrxId(e.target.value)}
                          placeholder="e.g. BK882194X"
                          className="w-full px-2.5 py-1.5 rounded-xl bg-[#181822] border border-pink-500/40 text-slate-100 font-bold uppercase"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Order Final Summary Box */}
              <div className="bg-[#161622] border border-white/10 text-white p-4 rounded-2xl space-y-2 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>Cart Items ({cartItems.length}):</span>
                  <span>BDT ৳{subtotal.toLocaleString()}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-pink-400 font-bold">
                    <span>Coupon Discount:</span>
                    <span>- ৳{discountAmount.toLocaleString()}</span>
                  </div>
                )}
                <div className="flex justify-between text-slate-300">
                  <span>Delivery Fee:</span>
                  <span>BDT ৳{deliveryFee.toLocaleString()}</span>
                </div>
                <div className="pt-2 border-t border-white/10 flex justify-between items-baseline text-sm font-black text-white">
                  <span>Grand Total:</span>
                  <span className="text-lg text-pink-400">BDT ৳{totalAmount.toLocaleString()}</span>
                </div>
              </div>

              {/* Confirm Submit */}
              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-pink-600 via-purple-600 to-indigo-600 hover:opacity-95 text-white font-extrabold text-sm shadow-xl shadow-indigo-500/20 transition-all hover:scale-[1.01]"
              >
                Confirm Order (BDT ৳{totalAmount.toLocaleString()})
              </button>

            </form>
          </div>
        ) : (
          /* Receipt Screen */
          <div className="p-6 sm:p-8 space-y-6 text-center animate-in zoom-in-95">
            <div className="w-16 h-16 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-1">
              <span className="bg-emerald-950/80 text-emerald-300 border border-emerald-500/30 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                ORDER SUCCESSFULLY PLACED
              </span>
              <h3 className="text-2xl font-black text-slate-100">
                Thank You, {createdOrder?.customer.fullName}!
              </h3>
              <p className="text-xs text-slate-400">
                Order ID: <strong className="text-indigo-400 font-extrabold">{createdOrder?.orderNumber}</strong>
              </p>
            </div>

            {/* Receipt Summary Card */}
            <div className="bg-[#181822] p-4 rounded-2xl border border-white/10 text-left text-xs space-y-2">
              <div className="flex justify-between font-bold border-b border-white/10 pb-2">
                <span>Payment Method:</span>
                <span className="uppercase text-indigo-400">{createdOrder?.payment.method}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Delivery Address:</span>
                <span className="font-semibold text-slate-200">{createdOrder?.customer.address}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Phone:</span>
                <span className="font-semibold text-slate-200">{createdOrder?.customer.phone}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Estimated Delivery:</span>
                <span className="font-bold text-emerald-400">{createdOrder?.estimatedDeliveryDate}</span>
              </div>
              <div className="pt-2 border-t border-white/10 flex justify-between font-black text-sm text-slate-100">
                <span>Total Paid/Payable:</span>
                <span className="text-indigo-300">BDT ৳{createdOrder?.totalAmount.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex space-x-3 pt-2">
              <button
                onClick={() => window.print()}
                className="flex-1 py-3 rounded-2xl border border-white/10 text-slate-300 font-bold text-xs flex items-center justify-center space-x-1.5 hover:bg-[#181822]"
              >
                <Printer className="w-4 h-4" />
                <span>Print Invoice</span>
              </button>

              <button
                onClick={onClose}
                className="flex-1 py-3 rounded-2xl bg-indigo-600 text-white font-extrabold text-xs shadow-md hover:bg-indigo-500"
              >
                Track Order Live
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
