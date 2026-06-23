/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Library, Settings, Compass, HelpCircle, Heart, MapPin, ClipboardList, Trash2, Check, RefreshCw, ShoppingCart } from 'lucide-react';
import { Order, Product } from '../types';
import { productsData } from '../data';

interface DashboardPageProps {
  orders: Order[];
  wishlist: string[];
  onRemoveWishlistItem: (productId: string) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  currentUser: { email: string; name: string } | null;
  onViewProduct: (product: Product) => void;
}

export function DashboardPage({
  orders,
  wishlist,
  onRemoveWishlistItem,
  onAddToCart,
  currentUser,
  onViewProduct
}: DashboardPageProps) {
  const [activeTab, setActiveTab] = useState<'tracker' | 'orders' | 'wishlist' | 'addresses' | 'settings'>('tracker');

  // Interactive profile state
  const [profileName, setProfileName] = useState(currentUser?.name || 'Alex Rivera');
  const [profileEmail, setProfileEmail] = useState(currentUser?.email || 'alex.rivera@sustainability.org');
  const [annualGoalLbs, setAnnualGoalLbs] = useState<number>(3000);
  const [isSavedNotify, setIsSavedNotify] = useState(false);

  // Addresses list in memory
  const [addresses, setAddresses] = useState([
    { id: 'addr-1', name: 'Primary HQ Office', street: '1428 Solar Meadows Blvd', city: 'Palo Alto', state: 'CA', zip: '94301' },
    { id: 'addr-2', name: 'Home Residence', street: '89 Sherwood Crest Ave', city: 'Palo Alto', state: 'CA', zip: '94305' }
  ]);
  const [newStreet, setNewStreet] = useState('');
  const [newName, setNewName] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newState, setNewState] = useState('');
  const [newZip, setNewZip] = useState('');
  const [showAddressForm, setShowAddressForm] = useState(false);

  // Computed total Carbon offset saved from orders
  const cumulativeCarbonSaved = useMemo(() => {
    return orders.reduce((sum, ord) => sum + ord.carbonSaved, 0) + 450; // Add 450 initial credits to populate nicely
  }, [orders]);

  const progressPercentage = useMemo(() => {
    return Math.min(100, Math.round((cumulativeCarbonSaved / annualGoalLbs) * 100));
  }, [cumulativeCarbonSaved, annualGoalLbs]);

  const wishlistProducts = useMemo(() => {
    return productsData.filter(p => wishlist.includes(p.id));
  }, [wishlist]);

  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavedNotify(true);
    setTimeout(() => setIsSavedNotify(false), 3000);
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStreet.trim() || !newCity.trim()) return;

    setAddresses([
      ...addresses,
      {
        id: `addr-${Date.now()}`,
        name: newName || 'Unnamed Address',
        street: newStreet,
        city: newCity,
        state: newState || 'CA',
        zip: newZip || '94000'
      }
    ]);
    setShowAddressForm(false);
    setNewName('');
    setNewStreet('');
    setNewCity('');
    setNewState('');
    setNewZip('');
  };

  const handleRemoveAddress = (id: string) => {
    setAddresses(addresses.filter(a => a.id !== id));
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans">
      
      {/* Upper Brand Welcome bar */}
      <div className="bg-zinc-900 border border-zinc-800 text-white rounded-3xl p-6 md:p-8 shadow-xl relative overflow-hidden mb-8 transition-colors duration-300">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center text-zinc-900 font-extrabold text-2xl shadow-lg shadow-emerald-500/20">
              {profileName.charAt(0)}
            </div>
            <div>
              <span className="text-xs uppercase font-extrabold text-emerald-400 tracking-widest font-mono">Verified EcoLoop Member</span>
              <h2 className="text-3xl font-extrabold tracking-tight mt-1">{profileName}</h2>
              <p className="text-zinc-400 text-xs mt-0.5">{profileEmail} • Registered member since June 2026</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-center">
              <span className="text-[10px] text-zinc-400 uppercase font-sans tracking-wide block">Carbon Shield Badge</span>
              <span className="text-xl font-extrabold text-emerald-400 font-mono">Level 3 Active</span>
            </div>
            <div className="bg-zinc-800 border border-zinc-700 rounded-xl px-4 py-3 text-center">
              <span className="text-[10px] text-zinc-400 uppercase font-sans tracking-wide block">Landfill Diversion Rank</span>
              <span className="text-xl font-extrabold text-white font-mono">Top 4%</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side Tab Drawer selector */}
        <div className="lg:col-span-3 flex flex-col space-y-2 bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-2xl p-4 shadow-sm">
          {[
            { id: 'tracker', label: 'Sustainability Registry', icon: Compass },
            { id: 'orders', label: 'Orders & Receipts logs', icon: ClipboardList },
            { id: 'wishlist', label: `Saved Wishlist (${wishlist.length})`, icon: Heart },
            { id: 'addresses', label: 'Delivery Destinations', icon: MapPin },
            { id: 'settings', label: 'Ecosystem Preferences', icon: Settings }
          ].map((tab) => {
            const IconComp = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all flex items-center gap-3 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-emerald-600 text-white'
                    : 'text-zinc-650 hover:bg-zinc-50 dark:text-zinc-300 dark:hover:bg-zinc-800'
                }`}
              >
                <IconComp className="w-4 h-4 flex-shrink-0" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Side dynamically drawn cards */}
        <div className="lg:col-span-9 bg-white dark:bg-zinc-900 border border-zinc-200/85 dark:border-zinc-800 rounded-3xl p-6 md:p-8 shadow-sm">
          <AnimatePresence mode="wait">
            
            {/* Tab 1: Tracker */}
            {activeTab === 'tracker' && (
              <motion.div
                key="track-pane"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-lg font-bold text-zinc-950 dark:text-white">Active Biomass Preservation Tracker</h3>
                  <p className="text-zinc-400 text-xs mt-0.5">Understand your chemical impact offsets instantly.</p>
                </div>

                {/* Progress bar and score calculations */}
                <div className="bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200/50 dark:border-zinc-800 rounded-2xl p-6">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">Accumulated Carbon Diverted</span>
                      <div className="text-3xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono mt-1">
                        {cumulativeCarbonSaved.toLocaleString()} kg
                      </div>
                    </div>

                    <div className="text-right sm:text-right">
                      <span className="text-[10px] text-zinc-400 uppercase font-bold tracking-wider">Annual Carbon Target goal</span>
                      <div className="text-lg font-bold text-zinc-800 dark:text-zinc-200 mt-1">
                        {annualGoalLbs.toLocaleString()} kg
                      </div>
                    </div>
                  </div>

                  {/* Horizontal progress bar */}
                  <div className="w-full bg-zinc-200 dark:bg-zinc-700 h-3 rounded-full overflow-hidden relative">
                    <div
                      className="bg-emerald-500 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>

                  <div className="flex justify-between items-center text-[11px] text-zinc-400 mt-2">
                    <span>{progressPercentage}% of annual target secured</span>
                    <span>{annualGoalLbs - cumulativeCarbonSaved > 0 ? `${(annualGoalLbs - cumulativeCarbonSaved).toLocaleString()} kg remaining` : 'Target Exceeded! ⭐'}</span>
                  </div>
                </div>

                {/* Graphic layout of impact cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  
                  <div className="border border-zinc-200 dark:border-zinc-800 p-5 rounded-2xl bg-white dark:bg-zinc-900/60 shadow-sm space-y-2">
                    <span className="text-[9px] uppercase font-bold text-emerald-600 tracking-wide font-mono">Tree Absorption Equity</span>
                    <h5 className="font-bold text-zinc-900 dark:text-white text-md">Equivalent Pine Saplings</h5>
                    <div className="text-3xl font-extrabold text-zinc-950 dark:text-white font-mono">
                      {Math.round(cumulativeCarbonSaved / 22)} Pine trees
                    </div>
                    <p className="text-[10px] text-zinc-400 leading-snug">Average absorption over a full decade mature development cycle.</p>
                  </div>

                  <div className="border border-zinc-200 dark:border-zinc-800 p-5 rounded-2xl bg-white dark:bg-zinc-900/60 shadow-sm space-y-2">
                    <span className="text-[9px] uppercase font-bold text-emerald-600 tracking-wide font-mono">Landfill Sump Avoided</span>
                    <h5 className="font-bold text-zinc-900 dark:text-white text-md">Wet Scrap Mass Diverted</h5>
                    <div className="text-3xl font-extrabold text-zinc-950 dark:text-white font-mono">
                      {Math.round(cumulativeCarbonSaved / 1.4).toLocaleString()} kg
                    </div>
                    <p className="text-[10px] text-zinc-400 leading-snug">Estimated gross kitchen waste weight kept out of airtight anaerobic cavities.</p>
                  </div>

                  <div className="border border-zinc-200 dark:border-zinc-800 p-5 rounded-2xl bg-white dark:bg-zinc-900/60 shadow-sm space-y-2">
                    <span className="text-[9px] uppercase font-bold text-emerald-600 tracking-wide font-mono">Global Methane Blocked</span>
                    <h5 className="font-bold text-zinc-900 dark:text-white text-md">Greenhouse Coefficient</h5>
                    <div className="text-3xl font-extrabold text-zinc-950 dark:text-white font-mono">
                      -{Math.round(cumulativeCarbonSaved * 2.8).toLocaleString()} pts
                    </div>
                    <p className="text-[10px] text-zinc-400 leading-snug">Multiplier score detailing standard atmospheric preservation factor.</p>
                  </div>

                </div>

              </motion.div>
            )}

            {/* Tab 2: Orders */}
            {activeTab === 'orders' && (
              <motion.div
                key="orders-pane"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-lg font-bold text-zinc-955 dark:text-white">Customer Orders Terminal</h3>
                  <p className="text-zinc-400 text-xs mt-0.5">Review transit trackers, digital receipts, and carbon scores.</p>
                </div>

                {orders.length === 0 ? (
                  <div className="border-2 border-dashed border-zinc-150 py-12 rounded-2xl text-center">
                    <span className="text-3xl">🗂️</span>
                    <h5 className="font-bold text-zinc-700 dark:text-zinc-300 mt-2">No orders recorded</h5>
                    <p className="text-xs text-zinc-400 mt-1 max-w-xs mx-auto">Authorize checkout on your active cart to register transactions on this dashboard panel.</p>
                  </div>
                ) : (
                  <div className="space-y-5">
                    {orders.map((ord) => (
                      <div
                        key={ord.id}
                        className="border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 bg-white dark:bg-zinc-900/60 hover:shadow-md transition-all space-y-4"
                      >
                        {/* Order Header info */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-zinc-100 dark:border-zinc-800 pb-3 gap-2 text-xs">
                          <div>
                            <span className="font-semibold text-zinc-400">Order ID: </span>
                            <span className="font-mono font-bold text-zinc-900 dark:text-white bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded">{ord.id}</span>
                            <span className="text-zinc-300 mx-2">•</span>
                            <span className="text-zinc-500 dark:text-zinc-400">{ord.date}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            <span className="px-2.5 py-0.5 bg-emerald-100 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 rounded-full font-bold text-[10px]">
                              ● {ord.status}
                            </span>
                          </div>
                        </div>

                        {/* Order Items */}
                        <div className="space-y-3">
                          {ord.items.map((it, idx) => (
                            <div key={idx} className="flex items-center gap-3 text-xs justify-between">
                              <div className="flex items-center gap-2">
                                <img src={it.image} alt={it.productName} className="w-8 h-8 rounded-lg object-cover bg-zinc-100" />
                                <span className="font-bold text-zinc-805 dark:text-white">{it.productName}</span>
                                <span className="text-zinc-400">x{it.quantity}</span>
                              </div>
                              <span className="font-mono font-semibold text-zinc-600 dark:text-zinc-400">R{(it.price * it.quantity).toLocaleString()}</span>
                            </div>
                          ))}
                        </div>

                        {/* Order foot calculations */}
                        <div className="border-t border-zinc-100 dark:border-zinc-800 pt-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                          <div className="text-[10px] text-zinc-400 leading-snug">
                            <span className="block"><b>Delivery to:</b> {ord.shippingAddress}</span>
                            <span className="block"><b>Payment Authorised via:</b> {ord.paymentMethod}</span>
                          </div>

                          <div className="text-right flex flex-col sm:items-end w-full sm:w-auto">
                            <div className="text-xs">
                              <span className="text-zinc-400 font-semibold uppercase text-[10px]">Tax clearance total: </span>
                              <span className="font-extrabold text-zinc-950 dark:text-white text-md font-sans">R{ord.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                            </div>
                            <span className="text-[10px] text-emerald-600 font-mono font-bold mt-1 tracking-wide block">
                              -{ord.carbonSaved} kg Carbon Credited
                            </span>
                          </div>
                        </div>

                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* Tab 3: Wishlist */}
            {activeTab === 'wishlist' && (
              <motion.div
                key="wishlist-pane"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-lg font-bold text-zinc-955 or dark:text-white">Saved Sustainability Wishlist</h3>
                  <p className="text-zinc-400 text-xs mt-0.5">Quick purchase panels for systems you monitored previously.</p>
                </div>

                {wishlistProducts.length === 0 ? (
                  <div className="border-4 border-dashed border-zinc-150 py-12 rounded-2xl text-center">
                    <span className="text-3xl">❤️</span>
                    <h5 className="font-bold text-zinc-700 dark:text-zinc-300 mt-2">No items bookmarked</h5>
                    <p className="text-xs text-zinc-400 mt-1 max-w-sm mx-auto">Toggle the heart badge overlays inside our catalog collections screen to construct bookmarks list here.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {wishlistProducts.map((p) => (
                      <div
                        key={p.id}
                        className="bg-white dark:bg-zinc-850 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 flex gap-4 items-center justify-between shadow-sm hover:shadow"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <img src={p.images[0]} alt={p.name} className="w-14 h-14 rounded-lg object-cover bg-zinc-150 flex-shrink-0" />
                          <div className="min-w-0">
                            <h5 
                              onClick={() => onViewProduct(p)}
                              className="font-bold text-xs text-zinc-900 dark:text-white truncate cursor-pointer hover:text-emerald-500"
                            >
                              {p.name}
                            </h5>
                            <span className="text-[10px] text-zinc-400 uppercase font-mono block">R{p.price.toLocaleString()}</span>
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <button
                            onClick={() => onAddToCart(p, 1)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white p-2.5 rounded-lg text-xs cursor-pointer flex items-center justify-center"
                            title="Add 1 item instantly to order"
                          >
                            <ShoppingCart className="w-4 h-4" />
                          </button>
                          
                          <button
                            onClick={() => onRemoveWishlistItem(p.id)}
                            className="p-2.5 border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-lg text-zinc-400 hover:text-red-500 cursor-pointer"
                            title="Discard bookmark"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {/* Tab 4: Addresses */}
            {activeTab === 'addresses' && (
              <motion.div
                key="address-pane"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-zinc-950 dark:text-white">Cargo Delivery Locations</h3>
                    <p className="text-zinc-400 text-xs mt-0.5">Manage default destination routes for logistics clearance.</p>
                  </div>

                  <button
                    onClick={() => setShowAddressForm(!showAddressForm)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3 py-2 rounded-xl transition-colors cursor-pointer"
                  >
                    {showAddressForm ? 'Close panel' : 'New Address'}
                  </button>
                </div>

                <AnimatePresence>
                  {showAddressForm && (
                    <motion.form
                      onSubmit={handleAddAddress}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-zinc-50 dark:bg-zinc-800/40 p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4 shadow-inner"
                    >
                      <h5 className="text-xs font-extrabold uppercase text-zinc-500 dark:text-zinc-400 pb-2 border-b border-zinc-200/50">Register New Cargo Destination</h5>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div>
                          <label className="block text-[10px] text-zinc-400 font-bold uppercase mb-1">Target Description Label</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g. Backyard Barn"
                            value={newName}
                            onChange={(e) => setNewName(e.target.value)}
                            className="w-full text-xs bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 text-zinc-950 dark:text-white"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] text-zinc-400 font-bold uppercase mb-1">Street Address</label>
                          <input
                            type="text"
                            required
                            placeholder="Street name and plot num"
                            value={newStreet}
                            onChange={(e) => setNewStreet(e.target.value)}
                            className="w-full text-xs bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 text-zinc-950 dark:text-white"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] text-zinc-400 font-bold uppercase mb-1">City</label>
                          <input
                            type="text"
                            required
                            placeholder="City name"
                            value={newCity}
                            onChange={(e) => setNewCity(e.target.value)}
                            className="w-full text-xs bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 text-zinc-950 dark:text-white"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] text-zinc-400 font-bold uppercase mb-1">Zip Code</label>
                          <input
                            type="text"
                            required
                            placeholder="Zip"
                            value={newZip}
                            onChange={(e) => setNewZip(e.target.value)}
                            className="w-full text-xs bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 text-zinc-950 dark:text-white"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-4 py-2.5 rounded-xl cursor-pointer"
                      >
                        Establish Destination Address
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>

                {/* Addresses grid list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {addresses.map((a) => (
                    <div
                      key={a.id}
                      className="border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 bg-white dark:bg-zinc-900 space-y-2 flex flex-col justify-between"
                    >
                      <div>
                        <span className="px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 rounded text-[9px] uppercase font-bold">
                          {a.name}
                        </span>
                        <p className="text-xs font-bold text-zinc-950 dark:text-white mt-2 mb-1">{a.street}</p>
                        <p className="text-[11px] text-zinc-400 leading-none">{a.city}, {a.state} {a.zip}</p>
                      </div>

                      <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 mt-2 flex justify-between items-center">
                        <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                          ✔ Safe Logistics verified
                        </span>

                        <button
                          onClick={() => handleRemoveAddress(a.id)}
                          className="p-1.5 text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-zinc-800 rounded-lg cursor-pointer"
                          title="Discard Address"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

              </motion.div>
            )}

            {/* Tab 5: Settings */}
            {activeTab === 'settings' && (
              <motion.div
                key="settings-pane"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-lg font-bold text-zinc-955 dark:text-white">Ecosystem Preference settings</h3>
                  <p className="text-zinc-400 text-xs mt-0.5">Toggle goal thresholds, interface metrics, and security keys.</p>
                </div>

                <form onSubmit={handleProfileSave} className="space-y-5">
                  
                  {isSavedNotify && (
                    <div className="bg-emerald-100 dark:bg-emerald-950/20 text-emerald-800 dark:text-emerald-400 text-xs p-3.5 rounded-xl flex items-center gap-2 font-semibold">
                      <Check className="w-4 h-4" />
                      Client metrics updated successfully! Goal ring scores updated dynamically.
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                    <div>
                      <label className="block text-[11px] uppercase font-bold text-zinc-550 dark:text-zinc-400 mb-1">Full Member Name</label>
                      <input
                        type="text"
                        required
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        className="w-full text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3.5 py-3 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 font-semibold"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] uppercase font-bold text-zinc-550 dark:text-zinc-400 mb-1">Primary Email Contact</label>
                      <input
                        type="email"
                        required
                        value={profileEmail}
                        onChange={(e) => setProfileEmail(e.target.value)}
                        className="w-full text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl px-3.5 py-3 text-zinc-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 font-semibold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase font-bold text-zinc-550 dark:text-zinc-400 mb-1">
                      Annual Carbon Target Goal: <b>{annualGoalLbs.toLocaleString()} kg</b>
                    </label>
                    <input
                      type="range"
                      min="500"
                      max="10000"
                      step="100"
                      value={annualGoalLbs}
                      onChange={(e) => setAnnualGoalLbs(parseInt(e.target.value))}
                      className="w-full h-2 bg-zinc-200 dark:bg-zinc-700 rounded-lg cursor-pointer accent-emerald-500"
                    />
                    <div className="flex justify-between text-[11px] text-zinc-400 mt-1">
                      <span>Low offset target (500 kg)</span>
                      <span>SME/Industrial target (10,000 kg)</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800 max-w-sm">
                    <button
                      type="submit"
                      className="bg-zinc-950 hover:bg-zinc-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white font-semibold py-3 px-5 rounded-xl text-xs cursor-pointer transition-colors"
                    >
                      Save Settings Clearance
                    </button>
                  </div>

                </form>

              </motion.div>
            )}

          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
