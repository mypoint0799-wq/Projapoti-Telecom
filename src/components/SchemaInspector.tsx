import React, { useState } from 'react';
import { 
  Database, 
  Layers, 
  Code2, 
  Server, 
  Smartphone, 
  ShieldCheck, 
  Copy, 
  Check, 
  ArrowRight, 
  Workflow,
  Cpu
} from 'lucide-react';

export const SchemaInspector: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'sql' | 'firestore' | 'architecture' | 'guide'>('sql');
  const [copiedSection, setCopiedSection] = useState<string | null>(null);

  const handleCopy = (code: string, label: string) => {
    navigator.clipboard.writeText(code);
    setCopiedSection(label);
    setTimeout(() => setCopiedSection(null), 2000);
  };

  const sqlSchemaCode = `
-- =========================================================
-- PROJAPOTI TELECOM - RELATIONAL DATABASE SCHEMA (PostgreSQL)
-- =========================================================

-- 1. USERS & CUSTOMERS
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name VARCHAR(255) NOT NULL,
  phone VARCHAR(20) UNIQUE NOT NULL, -- e.g. '01712345678'
  email VARCHAR(255) UNIQUE,
  role VARCHAR(20) NOT NULL DEFAULT 'customer', -- 'customer' | 'admin' | 'shop_staff'
  division VARCHAR(100),
  district VARCHAR(100),
  address TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. CATEGORIES
CREATE TABLE categories (
  id VARCHAR(50) PRIMARY KEY, -- 'smartphones', 'audio', 'chargers'
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) UNIQUE NOT NULL,
  icon_name VARCHAR(50)
);

-- 3. BRANDS
CREATE TABLE brands (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(100) UNIQUE NOT NULL, -- 'Apple', 'Samsung', 'Xiaomi', 'Vivo'
  logo_url TEXT
);

-- 4. PRODUCTS
CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  category_id VARCHAR(50) REFERENCES categories(id),
  brand_name VARCHAR(100) NOT NULL,
  price NUMERIC(10, 2) NOT NULL, -- in BDT ৳
  original_price NUMERIC(10, 2),
  warranty_type VARCHAR(100) NOT NULL, -- 'Official 1 Year Warranty'
  stock_count INT NOT NULL DEFAULT 0,
  is_featured BOOLEAN DEFAULT FALSE,
  is_flash_sale BOOLEAN DEFAULT FALSE,
  rating NUMERIC(2, 1) DEFAULT 4.8,
  image_url TEXT NOT NULL,
  description TEXT,
  specs_json JSONB NOT NULL, -- { ram: '8GB', storage: '256GB', battery: '5000 mAh' }
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. PRODUCT VARIANTS (COLOR / RAM / ROM)
CREATE TABLE product_variants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  color_name VARCHAR(50) NOT NULL,
  color_hex VARCHAR(10) NOT NULL,
  storage_option VARCHAR(50), -- '128GB', '256GB'
  price_offset NUMERIC(10, 2) DEFAULT 0.00,
  stock INT NOT NULL DEFAULT 0
);

-- 6. ORDERS
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number VARCHAR(50) UNIQUE NOT NULL, -- e.g. 'PT-2026-9812'
  customer_id UUID REFERENCES users(id),
  customer_name VARCHAR(255) NOT NULL,
  customer_phone VARCHAR(20) NOT NULL,
  delivery_address TEXT NOT NULL,
  delivery_zone VARCHAR(50) NOT NULL, -- 'inside_dhaka' | 'outside_dhaka'
  subtotal NUMERIC(10, 2) NOT NULL,
  delivery_fee NUMERIC(10, 2) NOT NULL,
  discount_amount NUMERIC(10, 2) DEFAULT 0.00,
  total_amount NUMERIC(10, 2) NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'Pending', -- 'Pending' | 'Processing' | 'Shipped' | 'Delivered'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. ORDER ITEMS
CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  product_title VARCHAR(255) NOT NULL,
  variant_info VARCHAR(100),
  unit_price NUMERIC(10, 2) NOT NULL,
  quantity INT NOT NULL DEFAULT 1
);

-- 8. PAYMENT TRANSACTIONS (bKash / Nagad / COD)
CREATE TABLE payment_transactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  payment_method VARCHAR(20) NOT NULL, -- 'bkash' | 'nagad' | 'cod' | 'card'
  sender_phone VARCHAR(20),
  transaction_id VARCHAR(100), -- bKash TrxID e.g. 'BK882194X'
  verification_status VARCHAR(20) DEFAULT 'unverified', -- 'unverified' | 'verified'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
  `;

  const firestoreSchemaCode = `
// =========================================================
// PROJAPOTI TELECOM - FIRESTORE DOCUMENT SCHEMA (NoSQL)
// =========================================================

// Collection: 'products'
{
  "doc_id": "prod_101",
  "title": "Xiaomi Redmi Note 13 Pro 5G",
  "category": "smartphones",
  "brand": "Xiaomi",
  "price": 32999,
  "originalPrice": 36999,
  "stockCount": 15,
  "warranty": "Official 1 Year Warranty",
  "image": "https://...",
  "specs": {
    "ram": "8GB",
    "storage": "256GB",
    "battery": "5100 mAh",
    "processor": "Snapdragon 7s Gen 2",
    "camera": "200MP OIS",
    "display": "6.67 inch AMOLED 120Hz"
  },
  "variants": [
    { "id": "v1", "colorName": "Midnight Black", "colorHex": "#0f172a", "stock": 8 },
    { "id": "v2", "colorName": "Ocean Teal", "colorHex": "#0d9488", "stock": 7 }
  ],
  "isFeatured": true,
  "createdAt": "2026-07-24T18:00:00Z"
}

// Collection: 'orders'
{
  "doc_id": "ord_8812",
  "orderNumber": "PT-2026-8812",
  "createdAt": "2026-07-24T18:30:00Z",
  "customer": {
    "fullName": "Rafiqul Islam",
    "phone": "01712345678",
    "deliveryZone": "inside_dhaka",
    "address": "Banani, Dhaka"
  },
  "items": [
    {
      "productId": "prod_101",
      "title": "Xiaomi Redmi Note 13 Pro 5G",
      "unitPrice": 32999,
      "quantity": 1
    }
  ],
  "totalAmount": 33079,
  "payment": {
    "method": "bkash",
    "senderPhone": "01712345678",
    "transactionId": "BK8829104X",
    "status": "verified"
  },
  "status": "Shipped", // 'Pending' | 'Processing' | 'Shipped' | 'Delivered'
  "estimatedDeliveryDate": "2026-07-25"
}
  `;

  return (
    <div className="max-w-5xl mx-auto space-y-6 my-6">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-purple-950 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="bg-amber-400/20 text-amber-300 border border-amber-400/30 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase">
            FULL-STACK SYSTEM ARCHITECTURE
          </span>
          <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-1">
            PROJAPOTI TELECOM Database Schema
          </h2>
          <p className="text-xs text-slate-300 mt-1 max-w-xl">
            Complete database structures, entity relationship definitions, and mobile backend architecture tailored for Flutter / React Native & Node.js.
          </p>
        </div>

        <div className="flex bg-white/10 p-1 rounded-2xl border border-white/10 backdrop-blur-md">
          <button
            onClick={() => setActiveTab('sql')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'sql' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-200 hover:text-white'
            }`}
          >
            PostgreSQL (SQL)
          </button>
          <button
            onClick={() => setActiveTab('firestore')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'firestore' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-200 hover:text-white'
            }`}
          >
            Firestore (NoSQL)
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'architecture' ? 'bg-white text-slate-900 shadow-md' : 'text-slate-200 hover:text-white'
            }`}
          >
            System Diagram
          </button>
        </div>
      </div>

      {/* Main Tab Content */}
      {activeTab === 'sql' && (
        <div className="bg-slate-900 text-slate-100 p-6 rounded-3xl shadow-xl space-y-4 font-mono text-xs border border-slate-800">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2 text-pink-400 font-bold">
              <Database className="w-4 h-4" />
              <span>PostgreSQL DDL Schema (Products, Orders, bKash Trx)</span>
            </div>
            <button
              onClick={() => handleCopy(sqlSchemaCode, 'sql')}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-xl text-[11px] font-sans font-bold flex items-center space-x-1"
            >
              {copiedSection === 'sql' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSection === 'sql' ? 'Copied DDL' : 'Copy SQL Schema'}</span>
            </button>
          </div>

          <pre className="overflow-x-auto p-4 bg-slate-950 rounded-2xl text-slate-300 leading-relaxed max-h-[500px]">
            {sqlSchemaCode.trim()}
          </pre>
        </div>
      )}

      {activeTab === 'firestore' && (
        <div className="bg-slate-900 text-slate-100 p-6 rounded-3xl shadow-xl space-y-4 font-mono text-xs border border-slate-800">
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <div className="flex items-center space-x-2 text-amber-400 font-bold">
              <Code2 className="w-4 h-4" />
              <span>Firebase Firestore Document Schema</span>
            </div>
            <button
              onClick={() => handleCopy(firestoreSchemaCode, 'firestore')}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-xl text-[11px] font-sans font-bold flex items-center space-x-1"
            >
              {copiedSection === 'firestore' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSection === 'firestore' ? 'Copied' : 'Copy JSON'}</span>
            </button>
          </div>

          <pre className="overflow-x-auto p-4 bg-slate-950 rounded-2xl text-amber-200 leading-relaxed max-h-[500px]">
            {firestoreSchemaCode.trim()}
          </pre>
        </div>
      )}

      {activeTab === 'architecture' && (
        <div className="bg-[#121218] p-6 sm:p-8 rounded-3xl border border-white/10 shadow-md space-y-8 text-xs text-slate-100">
          
          <div className="text-center space-y-2 max-w-lg mx-auto">
            <span className="bg-indigo-950/80 text-indigo-300 border border-indigo-500/30 text-[10px] font-extrabold px-3 py-1 rounded-full uppercase">
              PROJAPOTI TELECOM SYSTEM BLUEPRINT
            </span>
            <h3 className="text-xl font-black text-slate-100">
              Mobile App & Backend Architecture Flow
            </h3>
            <p className="text-slate-400">
              High-performance mobile application integration with bKash API & real-time inventory updates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
            
            {/* Step 1: Client App */}
            <div className="bg-[#181822] p-5 rounded-3xl border border-white/10 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold">
                <Smartphone className="w-5 h-5 text-pink-300" />
              </div>
              <h4 className="font-extrabold text-slate-100 text-sm">1. Cross-Platform Mobile App</h4>
              <p className="text-slate-400 leading-relaxed">
                Built with Flutter / React Native. Features smooth catalog browsing, spec filter drawers, bKash / Nagad checkout wizard, and live order tracking.
              </p>
            </div>

            {/* Step 2: Backend API */}
            <div className="bg-[#181822] p-5 rounded-3xl border border-white/10 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-pink-600 text-white flex items-center justify-center font-bold">
                <Server className="w-5 h-5 text-yellow-300" />
              </div>
              <h4 className="font-extrabold text-slate-100 text-sm">2. Express / Node.js Backend API</h4>
              <p className="text-slate-400 leading-relaxed">
                REST / GraphQL endpoints handling product CRUD, bKash payment gateway verification, inventory stock locking, and Gemini AI mobile recommendations.
              </p>
            </div>

            {/* Step 3: Database & Cloud Services */}
            <div className="bg-[#181822] p-5 rounded-3xl border border-white/10 space-y-3">
              <div className="w-10 h-10 rounded-2xl bg-purple-600 text-white flex items-center justify-center font-bold">
                <Database className="w-5 h-5 text-amber-300" />
              </div>
              <h4 className="font-extrabold text-slate-100 text-sm">3. PostgreSQL / Firestore & Services</h4>
              <p className="text-slate-400 leading-relaxed">
                Relational tables for products, variants, orders & IMEI logs. Integrated with Firebase Cloud Messaging (FCM) for order status push notifications.
              </p>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};
