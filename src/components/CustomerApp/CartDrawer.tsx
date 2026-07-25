import React, { useState } from 'react';
import { CartItem, Coupon } from '../../types';
import { INITIAL_COUPONS } from '../../data/mockData';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Tag, 
  ArrowRight, 
  ShieldCheck,
  Check
} from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onProceedToCheckout: (appliedCoupon?: Coupon, discountAmount?: number) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | undefined>(undefined);
  const [couponError, setCouponError] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  let discountAmount = 0;
  if (appliedCoupon) {
    if (subtotal >= appliedCoupon.minSpend) {
      if (appliedCoupon.discountType === 'percentage') {
        discountAmount = Math.min(Math.round((subtotal * appliedCoupon.value) / 100), 1000);
      } else {
        discountAmount = appliedCoupon.value;
      }
    }
  }

  const handleApplyCoupon = () => {
    setCouponError('');
    const found = INITIAL_COUPONS.find(c => c.code.toUpperCase() === couponCode.trim().toUpperCase());
    if (!found) {
      setCouponError('Invalid coupon code. Try PROJAPOTI10 or EID2026');
      return;
    }
    if (subtotal < found.minSpend) {
      setCouponError(`Minimum spend of ৳${found.minSpend.toLocaleString()} required for ${found.code}`);
      return;
    }
    setAppliedCoupon(found);
    setCouponError('');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex justify-end animate-in fade-in">
      <div className="w-full max-w-md bg-[#121218] border-l border-white/10 text-slate-100 h-full shadow-2xl p-4 sm:p-6 flex flex-col justify-between animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div>
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-indigo-400" />
              <h3 className="text-base font-extrabold text-slate-100">Your Shopping Cart</h3>
              <span className="bg-pink-950/80 text-pink-300 border border-pink-500/30 text-xs font-bold px-2 py-0.5 rounded-full">
                {cartItems.length} items
              </span>
            </div>
            <button onClick={onClose} className="p-1 hover:bg-[#1C1C28] rounded-lg text-slate-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Item List */}
          {cartItems.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-[#181822] border border-white/10 flex items-center justify-center mx-auto text-indigo-400">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <p className="text-sm font-bold text-slate-100">Your cart is currently empty</p>
              <p className="text-xs text-slate-400">Explore phones & accessories to add items!</p>
            </div>
          ) : (
            <div className="divide-y divide-white/5 max-h-[50vh] overflow-y-auto pr-1 my-4">
              {cartItems.map((item) => (
                <div key={item.id} className="py-3 flex items-center space-x-3">
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="w-14 h-14 object-contain rounded-xl bg-[#181822] border border-white/10 p-1 flex-shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <h5 className="text-xs font-bold text-slate-100 truncate">
                      {item.product.title}
                    </h5>
                    
                    {item.selectedColor && (
                      <span className="text-[10px] text-slate-400 font-medium">
                        Color: {item.selectedColor}
                      </span>
                    )}

                    <div className="text-xs font-black text-indigo-300 mt-0.5">
                      BDT ৳{(item.unitPrice * item.quantity).toLocaleString()}
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center space-x-1.5 bg-[#181822] p-1 rounded-xl border border-white/10">
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                      className="p-1 hover:bg-[#222230] rounded-lg text-slate-300"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-xs font-bold text-slate-100 w-5 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="p-1 hover:bg-[#222230] rounded-lg text-slate-300"
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                  </div>

                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="p-1.5 text-slate-500 hover:text-rose-400 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer & Checkout Action */}
        {cartItems.length > 0 && (
          <div className="border-t border-white/10 pt-4 space-y-4">
            
            {/* Coupon Code Section */}
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <input
                  type="text"
                  placeholder="Enter Coupon (e.g. PROJAPOTI10)"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-xl bg-[#181822] border border-white/10 text-xs font-semibold text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 uppercase"
                />
                <button
                  onClick={handleApplyCoupon}
                  className="px-3 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold hover:bg-indigo-500"
                >
                  Apply
                </button>
              </div>

              {appliedCoupon && (
                <div className="text-[11px] text-emerald-400 font-bold flex items-center space-x-1 pt-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>Coupon "{appliedCoupon.code}" applied! Save ৳{discountAmount.toLocaleString()}</span>
                </div>
              )}

              {couponError && (
                <div className="text-[11px] text-rose-400 font-semibold pt-1">
                  {couponError}
                </div>
              )}
            </div>

            {/* Price Calculations */}
            <div className="bg-[#161622] p-3.5 rounded-2xl border border-white/10 space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Subtotal:</span>
                <span className="font-bold text-slate-100">BDT ৳{subtotal.toLocaleString()}</span>
              </div>

              {discountAmount > 0 && (
                <div className="flex justify-between text-pink-400 font-semibold">
                  <span>Coupon Discount:</span>
                  <span>- ৳{discountAmount.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between text-slate-500 text-[11px]">
                <span>Delivery Fee:</span>
                <span>Calculated at checkout (৳80 - ৳150)</span>
              </div>

              <div className="pt-2 border-t border-white/10 flex justify-between items-baseline text-sm font-extrabold text-slate-100">
                <span>Total Payable:</span>
                <span className="text-base text-indigo-300 font-black">
                  BDT ৳{(subtotal - discountAmount).toLocaleString()}
                </span>
              </div>
            </div>

            {/* Proceed Button */}
            <button
              onClick={() => onProceedToCheckout(appliedCoupon, discountAmount)}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-extrabold text-xs sm:text-sm flex items-center justify-center space-x-2 shadow-lg shadow-indigo-500/20 transition-all hover:scale-[1.01]"
            >
              <span>Proceed to Delivery & Payment</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>
        )}

      </div>
    </div>
  );
};
