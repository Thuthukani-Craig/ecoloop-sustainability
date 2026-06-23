/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Plus, Trash2, Edit2, Package, Users, Check, AlertTriangle, TrendingUp, Sparkles, RefreshCw } from 'lucide-react';
import { Product, Order } from '../types';
import { productsData } from '../data';

interface AdminDashboardProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: 'Processing' | 'Shipped' | 'Delivered' | 'In Transit') => void;
  products: Product[];
  onAddProduct: (newProd: Product) => void;
  onDeleteProduct: (productId: string) => void;
}

export function AdminDashboard({
  orders,
  onUpdateOrderStatus,
  products,
  onAddProduct,
  onDeleteProduct
}: AdminDashboardProps) {
  const [activeSubTab, setActiveSubTab] = useState<'analytics' | 'products' | 'orders' | 'customers'>('analytics');

  // New product form states
  const [prodName, setProdName] = useState('');
  const [prodPrice, setProdPrice] = useState(120);
  const [prodCategory, setProdCategory] = useState<'compost' | 'bins' | 'digesters' | 'consulting'>('compost');
  const [prodTagline, setProdTagline] = useState('Advanced carbon solution system.');
  const [prodStock, setProdStock] = useState(25);
  const [prodCarbon, setProdCarbon] = useState(180);
  const [prodFeature1, setProdFeature1] = useState('Reinforced high heat insulating chamber');
  const [addSuccess, setAddSuccess] = useState(false);

  // Computed Sales Math
  const totalSimulatedSales = useMemo(() => {
    const ordersSum = orders.reduce((sum, ord) => sum + ord.total, 0);
    return ordersSum + 8420; // High starter sales base for realistic dashboard feel
  }, [orders]);

  const totalWasteRecycledLbs = useMemo(() => {
    return Math.round((totalSimulatedSales * 1.45) * 1.1);
  }, [totalSimulatedSales]);

  const activeAlertsCount = useMemo(() => {
    return products.filter(p => p.stock < 5).length;
  }, [products]);

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName.trim()) return;

    const newSystem: Product = {
      id: `custom-p-${Date.now()}`,
      name: prodName,
      tagline: prodTagline,
      description: 'Handcrafted premium recycling unit added via Admin Command Console. Incorporates advanced biological oxidation mechanics and thick odor absorbent seal gaskets.',
      price: prodPrice,
      rating: 4.8,
      reviewCount: 1,
      category: prodCategory,
      images: [
        'https://images.unsplash.com/photo-1595273670150-db0a3e368167?auto=format&fit=crop&q=80&w=800'
      ],
      specs: [
        { label: 'Origin', value: 'EcoLoop Custom Assembly' },
        { label: 'Air Filtering', value: 'Activated Carbon Matrix' }
      ],
      carbonOffsetLbs: prodCarbon,
      stock: prodStock,
      status: prodStock > 5 ? 'In Stock' : 'Low Stock',
      features: [prodFeature1, 'OMRI Listed Bio Compound substrate']
    };

    onAddProduct(newSystem);
    setAddSuccess(true);
    setProdName('');
    setProdTagline('Advanced carbon solution system.');
    setTimeout(() => setAddSuccess(false), 3000);
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans">
      
      {/* Title block */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-5 mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping"></span>
            <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-600 font-mono">Operations Command</span>
          </div>
          <h1 className="text-3xl font-extrabold text-zinc-950 dark:text-white tracking-tight mt-1">EcoLoop backoffice administrative console</h1>
          <p className="text-zinc-400 text-xs mt-0.5">Control merchandise indices, dispatch cargo deliveries, and monitor circular sales performance indicators.</p>
        </div>

        <div className="flex bg-zinc-100 dark:bg-zinc-800 p-1 rounded-xl border border-zinc-200 dark:border-zinc-700 w-fit">
          {[
            { id: 'analytics', label: 'Dashboard Performance' },
            { id: 'products', label: 'Merchandise Stock Card' },
            { id: 'orders', label: 'Delivery Cargo Dispatches' },
            { id: 'customers', label: 'Verified Partners Registry' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-lg cursor-pointer transition-colors ${
                activeSubTab === tab.id
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        
        {/* subtab 1: analytics */}
        {activeSubTab === 'analytics' && (
          <motion.div
            key="anal-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Analytics cards row */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              
              <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-sm space-y-2 relative overflow-hidden">
                <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wide font-mono block">Gross Revenue Clearing</span>
                <span className="text-3xl font-extrabold text-zinc-950 dark:text-white font-mono block">
                  R{totalSimulatedSales.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
                <span className="text-[10px] text-emerald-600 font-semibold block flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> +18.4% monthly expansion pace
                </span>
              </div>

              <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-sm space-y-2">
                <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wide font-mono block">Gross Preserved Biomass Weight</span>
                <span className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono block">
                  {totalWasteRecycledLbs.toLocaleString()} kg
                </span>
                <span className="text-[10px] text-zinc-400 block">Methane generation equivalent neutralized</span>
              </div>

              <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-sm space-y-2">
                <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wide font-mono block">Low Stock Hardware Warnings</span>
                <span className={`text-3xl font-extrabold block font-mono ${activeAlertsCount > 0 ? 'text-amber-500' : 'text-emerald-600'}`}>
                  {activeAlertsCount} alerts
                </span>
                <span className="text-[10px] text-zinc-400 block">Items under 5 units store reserve</span>
              </div>

              <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-sm space-y-2">
                <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wide font-mono block">Active Partner Logins</span>
                <span className="text-3xl font-extrabold text-zinc-950 dark:text-white font-mono block">
                  {orders.length + 42} members
                </span>
                <span className="text-[10px] text-emerald-600 font-semibold block">98.4% Retention multiplier</span>
              </div>

            </div>

            {/* Simulated graph layout with simple elegant CSS bars */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 shadow-sm">
              <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-6 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-500 animate-pulse" />
                Active Organic Recyclables Diverted (Monthly Trend in kg)
              </h3>

              <div className="h-48 flex items-end justify-between gap-2 border-b border-zinc-150 pl-6 pb-2">
                {[
                  { month: 'Jan', value: '4,100', percent: 35 },
                  { month: 'Feb', value: '5,020', percent: 45 },
                  { month: 'Mar', value: '6,400', percent: 55 },
                  { month: 'Apr', value: '7,800', percent: 68 },
                  { month: 'May', value: '9,120', percent: 80 },
                  { month: 'Jun', value: `${totalWasteRecycledLbs.toLocaleString()}`, percent: 95 }
                ].map((pt, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center group relative cursor-pointer">
                    
                    {/* Tooltip */}
                    <div className="absolute -top-12 bg-zinc-950 text-white rounded-lg px-2.5 py-1 text-[10px] opacity-0 group-hover:opacity-100 transition-opacity font-mono whitespace-nowrap z-30">
                      {pt.value} kg diverted
                    </div>

                    <div 
                      className="w-full bg-emerald-500/80 dark:bg-emerald-500/50 group-hover:bg-emerald-600 rounded-t-lg transition-all duration-700" 
                      style={{ height: `${pt.percent}%` }}
                    />
                    <span className="text-[10px] text-zinc-400 mt-2 font-semibold uppercase">{pt.month}</span>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        )}

        {/* subtab 2: product stock card index management */}
        {activeSubTab === 'products' && (
          <motion.div
            key="prod-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8"
          >
            {/* Create dynamic product block */}
            <form onSubmit={handleCreateProduct} className="lg:col-span-4 bg-zinc-50 dark:bg-zinc-800/40 border border-zinc-200 dark:border-zinc-800 p-5 rounded-2xl space-y-4">
              <h3 className="text-xs uppercase font-extrabold pb-2 border-b border-zinc-200/50 text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-emerald-500" /> Catalog New System Hardware
              </h3>

              {addSuccess && (
                <div className="bg-emerald-100 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 text-[11px] p-2.5 rounded-xl font-bold animate-pulse">
                  System Registered! Catalog indexing updated live.
                </div>
              )}

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-[10px] uppercase text-zinc-400 font-bold mb-1">Equipment Name</label>
                  <input
                    type="text"
                    required
                    value={prodName}
                    onChange={(e) => setProdName(e.target.value)}
                    placeholder="e.g. Bio-Loop Micro"
                    className="w-full text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg px-3 py-2.5 focus:outline-none text-zinc-950 dark:text-white focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-zinc-400 font-bold mb-1">Category Classification</label>
                  <select
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value as any)}
                    className="w-full text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg px-3 py-2.5 focus:outline-none text-zinc-950 dark:text-white focus:ring-1 focus:ring-emerald-500"
                  >
                    <option value="digesters">Smart Digesters</option>
                    <option value="compost">Compost Aeration</option>
                    <option value="bins">Collection Systems</option>
                    <option value="consulting">Liaison & Consulting</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-bold mb-1">Unit Price (R)</label>
                    <input
                      type="number"
                      required
                      value={prodPrice}
                      onChange={(e) => setProdPrice(parseInt(e.target.value))}
                      className="w-full text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg px-3 py-2.5 focus:outline-none text-zinc-950 dark:text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-bold mb-1">Stock Vol</label>
                    <input
                      type="number"
                      required
                      value={prodStock}
                      onChange={(e) => setProdStock(parseInt(e.target.value))}
                      className="w-full text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg px-3 py-2.5 focus:outline-none text-zinc-950 dark:text-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1">
                  <div>
                    <label className="block text-[10px] uppercase text-zinc-400 font-bold mb-1">Carbon Shield Offset (kg)</label>
                    <input
                      type="number"
                      required
                      value={prodCarbon}
                      onChange={(e) => setProdCarbon(parseInt(e.target.value))}
                      className="w-full text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg px-3 py-2.5 focus:outline-none text-zinc-950 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase text-zinc-400 font-bold mb-1">Key Tech Feature Line</label>
                  <input
                    type="text"
                    required
                    value={prodFeature1}
                    onChange={(e) => setProdFeature1(e.target.value)}
                    className="w-full text-xs bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 rounded-lg px-3 py-2.5 focus:outline-none text-zinc-950 dark:text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3 rounded-lg text-xs cursor-pointer transition-colors"
              >
                Assemble and index hardware
              </button>

            </form>

            {/* Registered listed products cards */}
            <div className="lg:col-span-8 bg-white border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-xs uppercase font-extrabold pb-2 border-b border-zinc-200/50 text-zinc-500 dark:text-zinc-400">
                Registered Warehouse Catalog Products ({products.length} systems indexed)
              </h3>

              <div className="space-y-3 overflow-y-auto max-h-[450px] pr-2">
                {products.map((p) => (
                  <div key={p.id} className="flex items-center justify-between gap-4 p-3.5 border border-zinc-100 dark:border-zinc-850 rounded-xl text-xs bg-zinc-50/50 dark:bg-zinc-900 hover:bg-zinc-100/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <img src={p.images[0]} alt={p.name} className="w-10 h-10 rounded-lg object-cover bg-zinc-200" />
                      <div>
                        <h5 className="font-bold text-zinc-900 dark:text-white">{p.name}</h5>
                        <p className="text-[10px] text-zinc-400 uppercase font-mono">{p.category} • -{p.carbonOffsetLbs} kg impact • Stock: <b>{p.stock} units</b></p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="text-right font-mono font-bold text-zinc-950 dark:text-white font-sans text-xs">
                        R{p.price.toLocaleString()}
                      </div>

                      <button
                        onClick={() => onDeleteProduct(p.id)}
                        className="p-2 text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-zinc-800 rounded-lg cursor-pointer transition-colors"
                        title="Remove product"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </motion.div>
        )}

        {/* subtab 3: cargo dispatch delivery orders */}
        {activeSubTab === 'orders' && (
          <motion.div
            key="orders-sub"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-5"
          >
            <div className="bg-white border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-xs uppercase font-extrabold pb-2 border-b border-zinc-200/50 text-zinc-500 dark:text-zinc-400">
                Active Delivery Queue & Logistics Dispatch ({orders.length} orders total)
              </h3>

              {orders.length === 0 ? (
                <div className="py-12 text-center text-zinc-400 text-xs">
                  No orders currenty queued.
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((ord) => (
                    <div key={ord.id} className="border border-zinc-100 dark:border-zinc-800 p-4 rounded-xl bg-zinc-50/50 dark:bg-zinc-900 text-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-zinc-900 dark:text-white uppercase font-mono">{ord.id}</span>
                          <span className="text-zinc-300">•</span>
                          <span className="text-zinc-500">{ord.date}</span>
                          <span className="text-zinc-300">•</span>
                          <span className={`px-2 py-0.5 rounded text-[9px] uppercase font-bold ${
                            ord.status === 'Delivered' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                          }`}>
                            {ord.status}
                          </span>
                        </div>

                        <p className="text-[10px] text-zinc-400 mt-1">Cargo items: {ord.items.map(it => `${it.productName} (x${it.quantity})`).join(', ')}</p>
                        <p className="text-[10px] text-zinc-400">Destination: {ord.shippingAddress}</p>
                      </div>

                      <div className="flex gap-2 items-center">
                        <span className="text-xs text-zinc-400 mr-2">Update status:</span>
                        
                        {['Processing', 'In Transit', 'Delivered'].map((st) => (
                          <button
                            key={st}
                            onClick={() => onUpdateOrderStatus(ord.id, st as any)}
                            className={`px-2.5 py-1 rounded text-[10px] font-bold cursor-pointer border ${
                              ord.status === st
                                ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                                : 'border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* subtab 4: partners array registry */}
        {activeSubTab === 'customers' && (
          <motion.div
            key="cust-sub"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="bg-white border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl shadow-sm space-y-4"
          >
            <h3 className="text-xs uppercase font-extrabold pb-2 border-b border-zinc-100 dark:border-zinc-800 text-zinc-400">
              Verified Partners and High Volume ESG Clients Directory
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { name: 'Alex Rivera', org: 'Stanford Zero Waste Group', contact: 'alex.rivera@sustainability.org', status: 'B2B Client Sponsor' },
                { name: 'Grand Ritz Hotels', org: 'Global Green Hospitality', contact: 'ritz.logistics@grandritz.com', status: 'Enterprise Sponsor' },
                { name: 'Dr. Clara Thorne', org: 'California Soil Science Lab', contact: 'cthorne@ucdavis.edu', status: 'Scientific Advisory board' },
                { name: 'Julian Sterling', org: 'Sterling ESG Consulting', contact: 'jsterling@sterlingesg.consulting', status: 'Licensed Auditor' }
              ].map((partner, index) => (
                <div key={index} className="p-4 border border-zinc-100 dark:border-zinc-800 rounded-xl bg-zinc-50/75 dark:bg-zinc-900 text-xs">
                  <div className="flex items-center justify-between">
                    <h5 className="font-bold text-zinc-900 dark:text-white">{partner.name}</h5>
                    <span className="bg-emerald-100 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 px-2 py-0.5 rounded text-[9px] uppercase tracking-wide font-extrabold">
                      {partner.status}
                    </span>
                  </div>

                  <p className="text-[10px] text-zinc-400 mt-2">Organization Affiliation: <b>{partner.org}</b></p>
                  <p className="text-[10px] text-zinc-400">Fulfillment Mailbox: <b>{partner.contact}</b></p>
                  <div className="pt-2 border-t border-zinc-200/50 dark:border-zinc-800 mt-2 flex justify-between items-center text-[10px] text-emerald-600 font-mono">
                    <span>Account: Verified ✅</span>
                    <span>Score: 1,240 pts</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

      </AnimatePresence>

    </div>
  );
}
