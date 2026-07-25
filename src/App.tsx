import React, { useState } from 'react';
import { Product, Order, CartItem, FilterState, ViewMode, OrderStatusType, Coupon, ProductVariant } from './types';
import { INITIAL_PRODUCTS, INITIAL_ORDERS } from './data/mockData';
import { Header } from './components/Header';
import { MobileFrame } from './components/MobileFrame';
import { BannerSlider } from './components/CustomerApp/BannerSlider';
import { CategoryBar } from './components/CustomerApp/CategoryBar';
import { ProductCatalog } from './components/CustomerApp/ProductCatalog';
import { ProductDetailModal } from './components/CustomerApp/ProductDetailModal';
import { CartDrawer } from './components/CustomerApp/CartDrawer';
import { CheckoutModal } from './components/CustomerApp/CheckoutModal';
import { OrderTracker } from './components/CustomerApp/OrderTracker';
import { AiAdvisorModal } from './components/CustomerApp/AiAdvisorModal';
import { AdminDashboard } from './components/AdminPanel/AdminDashboard';
import { InventoryManager } from './components/AdminPanel/InventoryManager';
import { OrderManager } from './components/AdminPanel/OrderManager';
import { SchemaInspector } from './components/SchemaInspector';
import { 
  Sparkles, 
  ShieldCheck, 
  PhoneCall, 
  MapPin, 
  Package, 
  ShoppingBag, 
  LayoutDashboard, 
  Database,
  Smartphone,
  CheckCircle2,
  X
} from 'lucide-react';

export default function App() {
  // Navigation & Frame
  const [viewMode, setViewMode] = useState<ViewMode>('customer');
  const [adminSubTab, setAdminSubTab] = useState<'dashboard' | 'inventory' | 'orders'>('dashboard');
  const [isMobileSimulator, setIsMobileSimulator] = useState<boolean>(false);

  // Data State
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  // Filter State
  const [filterState, setFilterState] = useState<FilterState>({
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

  // Modal Controls
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isOrderTrackerOpen, setIsOrderTrackerOpen] = useState<boolean>(false);
  const [isAiAdvisorOpen, setIsAiAdvisorOpen] = useState<boolean>(false);
  const [isAddProductModalOpen, setIsAddProductModalOpen] = useState<boolean>(false);

  // Applied Coupon State
  const [checkoutCoupon, setCheckoutCoupon] = useState<Coupon | undefined>(undefined);
  const [checkoutDiscount, setCheckoutDiscount] = useState<number>(0);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Cart Operations
  const handleAddToCart = (product: Product, selectedVariant?: ProductVariant, event?: React.MouseEvent) => {
    if (event) event.stopPropagation();

    const color = selectedVariant?.colorName || (product.variants && product.variants.length > 0 ? product.variants[0].colorName : undefined);
    const storage = selectedVariant?.storage || product.specs?.storage;
    const unitPrice = product.price + (selectedVariant?.priceOffset || 0);

    const existingIndex = cartItems.findIndex(
      (item) => item.product.id === product.id && item.selectedColor === color
    );

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      setCartItems(updated);
    } else {
      const newItem: CartItem = {
        id: `ci-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
        product,
        selectedVariantId: selectedVariant?.id,
        selectedColor: color,
        selectedStorage: storage,
        unitPrice,
        quantity: 1,
      };
      setCartItems([...cartItems, newItem]);
    }

    showToast(`Added "${product.title}" to cart!`);
  };

  const handleBuyNow = (product: Product, selectedVariant?: ProductVariant, event?: React.MouseEvent) => {
    if (event) event.stopPropagation();
    handleAddToCart(product, selectedVariant);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleUpdateCartQty = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      setCartItems(cartItems.filter((i) => i.id !== cartItemId));
    } else {
      setCartItems(
        cartItems.map((i) => (i.id === cartItemId ? { ...i, quantity: newQty } : i))
      );
    }
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCartItems(cartItems.filter((i) => i.id !== cartItemId));
  };

  const handleProceedToCheckout = (appliedCoupon?: Coupon, discountAmount: number = 0) => {
    setCheckoutCoupon(appliedCoupon);
    setCheckoutDiscount(discountAmount);
    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleCompleteOrder = (newOrder: Order) => {
    setOrders([newOrder, ...orders]);
    setCartItems([]);
    showToast(`Order ${newOrder.orderNumber} placed successfully!`);
  };

  // Inventory Operations (Shop Owner)
  const handleAddProduct = (newProduct: Product) => {
    setProducts([newProduct, ...products]);
    showToast(`Added product "${newProduct.title}" to store inventory!`);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    setProducts(products.map((p) => (p.id === updatedProduct.id ? updatedProduct : p)));
    showToast(`Updated product "${updatedProduct.title}"`);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(products.filter((p) => p.id !== productId));
    showToast('Product removed from inventory');
  };

  // Order Management (Shop Owner)
  const handleUpdateOrderStatus = (orderId: string, newStatus: OrderStatusType) => {
    setOrders(
      orders.map((o) => {
        if (o.id === orderId) {
          const updatedTimeline = o.trackingTimeline.map((step) => {
            if (step.status === newStatus) {
              return { ...step, isCompleted: true, isCurrent: true, timestamp: new Date().toLocaleString() };
            }
            return step;
          });
          return { ...o, status: newStatus, trackingTimeline: updatedTimeline };
        }
        return o;
      })
    );
    showToast(`Order status updated to ${newStatus}`);
  };

  const handleVerifyPayment = (orderId: string) => {
    setOrders(
      orders.map((o) => (o.id === orderId ? { ...o, payment: { ...o.payment, status: 'verified' } } : o))
    );
    showToast('Payment TrxID verified successfully!');
  };

  return (
    <div className="min-h-screen bg-[#0A0A0C] font-sans text-slate-100 selection:bg-pink-600 selection:text-white">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#181824] text-slate-100 px-4 py-3 rounded-2xl shadow-2xl border border-indigo-500/40 flex items-center space-x-2 animate-in slide-in-from-bottom-5">
          <CheckCircle2 className="w-5 h-5 text-indigo-400" />
          <span className="text-xs font-bold">{toastMessage}</span>
        </div>
      )}

      {/* Main Glassmorphic Header */}
      <Header
        viewMode={viewMode}
        setViewMode={setViewMode}
        isMobileSimulator={isMobileSimulator}
        setIsMobileSimulator={setIsMobileSimulator}
        cartCount={cartItems.reduce((acc, i) => acc + i.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenTracker={() => setIsOrderTrackerOpen(true)}
        onOpenAiAdvisor={() => setIsAiAdvisorOpen(true)}
        searchTerm={filterState.search}
        setSearchTerm={(s) => setFilterState((prev) => ({ ...prev, search: s }))}
        products={products}
        onSelectProduct={setSelectedProduct}
      />

      {/* Mobile Frame Simulator Wrapper */}
      <MobileFrame isSimulatorActive={isMobileSimulator}>
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-4">
          
          {/* Customer App Mode */}
          {viewMode === 'customer' && (
            <div>
              {/* Order Tracking Banner View */}
              {isOrderTrackerOpen ? (
                <div>
                  <button
                    onClick={() => setIsOrderTrackerOpen(false)}
                    className="mb-4 text-xs font-bold text-indigo-300 bg-[#161622] hover:bg-[#1E1E2C] border border-white/10 px-3 py-1.5 rounded-xl transition-all"
                  >
                    ← Back to Phone Store
                  </button>
                  <OrderTracker
                    orders={orders}
                    onContactSupport={() => setIsAiAdvisorOpen(true)}
                  />
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Hero Promotional Banner */}
                  <BannerSlider onShopClick={() => {
                    const el = document.getElementById('catalog-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }} />

                  {/* Categories & Brand Bar */}
                  <CategoryBar
                    selectedCategory={filterState.category}
                    onSelectCategory={(cat) => setFilterState((prev) => ({ ...prev, category: cat }))}
                    selectedBrand={filterState.brand}
                    onSelectBrand={(brand) => setFilterState((prev) => ({ ...prev, brand }))}
                  />

                  {/* AI Mobile Recommendation Banner Widget */}
                  <div className="bg-gradient-to-r from-violet-950 via-indigo-950 to-slate-950 text-white p-4 sm:p-5 rounded-2xl border border-indigo-500/30 shadow-lg flex items-center justify-between gap-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-xl bg-pink-500/20 flex items-center justify-center text-yellow-300 font-bold border border-pink-400/30">
                        <Sparkles className="w-5 h-5 animate-pulse" />
                      </div>
                      <div>
                        <h4 className="text-xs sm:text-sm font-extrabold text-slate-100">Need Help Choosing a Smartphone?</h4>
                        <p className="text-[11px] text-slate-400">
                          Ask Projapoti AI to find the best camera, gaming phone, or charger for your budget!
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => setIsAiAdvisorOpen(true)}
                      className="bg-gradient-to-r from-pink-600 to-indigo-600 hover:from-pink-500 hover:to-indigo-500 text-white px-3.5 py-2 rounded-xl text-xs font-black shadow-md hover:scale-105 transition-all whitespace-nowrap"
                    >
                      Ask AI Advisor
                    </button>
                  </div>

                  {/* Main Product Catalog Section */}
                  <div id="catalog-section">
                    <ProductCatalog
                      products={products}
                      onSelectProduct={setSelectedProduct}
                      onAddToCart={handleAddToCart}
                      onBuyNow={handleBuyNow}
                      filterState={filterState}
                      setFilterState={setFilterState}
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Shop Owner Admin Mode */}
          {viewMode === 'admin' && (
            <div className="space-y-6">
              {/* Admin Navigation Pills */}
              <div className="bg-[#121218] p-2 rounded-2xl border border-white/10 shadow-xs flex items-center space-x-2 text-xs font-bold">
                <button
                  onClick={() => setAdminSubTab('dashboard')}
                  className={`flex-1 py-2 rounded-xl text-center transition-all ${
                    adminSubTab === 'dashboard' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-400 hover:bg-[#181822]'
                  }`}
                >
                  Executive Dashboard
                </button>
                <button
                  onClick={() => setAdminSubTab('inventory')}
                  className={`flex-1 py-2 rounded-xl text-center transition-all ${
                    adminSubTab === 'inventory' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-400 hover:bg-[#181822]'
                  }`}
                >
                  Inventory & Stock Manager
                </button>
                <button
                  onClick={() => setAdminSubTab('orders')}
                  className={`flex-1 py-2 rounded-xl text-center transition-all ${
                    adminSubTab === 'orders' ? 'bg-indigo-600 text-white shadow-xs' : 'text-slate-400 hover:bg-[#181822]'
                  }`}
                >
                  Order Management ({orders.filter(o => o.status === 'Pending').length} Pending)
                </button>
              </div>

              {adminSubTab === 'dashboard' && (
                <AdminDashboard
                  products={products}
                  orders={orders}
                  onNavigateToTab={setAdminSubTab}
                  onOpenAddProduct={() => setIsAddProductModalOpen(true)}
                />
              )}

              {adminSubTab === 'inventory' && (
                <InventoryManager
                  products={products}
                  onAddProduct={handleAddProduct}
                  onUpdateProduct={handleUpdateProduct}
                  onDeleteProduct={handleDeleteProduct}
                  isAddModalOpen={isAddProductModalOpen}
                  setIsAddModalOpen={setIsAddProductModalOpen}
                />
              )}

              {adminSubTab === 'orders' && (
                <OrderManager
                  orders={orders}
                  onUpdateOrderStatus={handleUpdateOrderStatus}
                  onVerifyPayment={handleVerifyPayment}
                />
              )}
            </div>
          )}

          {/* Architecture & DB Schema Mode */}
          {viewMode === 'architecture' && <SchemaInspector />}

        </div>
      </MobileFrame>

      {/* Footer */}
      <footer className="bg-[#0F0F12] text-slate-400 py-8 px-4 border-t border-white/10 text-xs mt-12">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-white font-black text-sm">
              <span className="text-pink-500">PROJAPOTI</span>
              <span>TELECOM</span>
            </div>
            <p className="text-[11px] text-slate-400">
              © 2026 PROJAPOTI TELECOM • Multiplan Center, Elephant Road, Dhaka, Bangladesh. All rights reserved.
            </p>
          </div>

          <div className="flex space-x-4 text-[11px] text-slate-400">
            <span className="hover:text-white cursor-pointer">Official IMEI Guarantee</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">bKash & Nagad Verified</span>
            <span>•</span>
            <span className="hover:text-white cursor-pointer">Hotline: +880 1700-000000</span>
          </div>
        </div>
      </footer>

      {/* Modals & Slide-overs */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
        />
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        appliedCoupon={checkoutCoupon}
        discountAmount={checkoutDiscount}
        onCompleteOrder={handleCompleteOrder}
      />

      <AiAdvisorModal
        isOpen={isAiAdvisorOpen}
        onClose={() => setIsAiAdvisorOpen(false)}
        products={products}
        onSelectProduct={(p) => {
          setSelectedProduct(p);
          setIsAiAdvisorOpen(false);
        }}
      />

    </div>
  );
}
