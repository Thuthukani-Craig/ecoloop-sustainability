/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { ShoppingBag, Trash2, Tag, Truck, ShieldCheck, ArrowRight, ArrowLeft } from 'lucide-react';
import { CartItem } from '../types';

interface CartPageProps {
  cart: CartItem[];
  onUpdateQty: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onCheckout: (promoDiscount: number, shippingCost: number, promoCodeUsed: string) => void;
  onContinueShopping: () => void;
}

export function CartPage({
  cart,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  onContinueShopping
}: CartPageProps) {
  const [promoCode, setPromoCode] = useState('');
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  const [activeDiscount, setActiveDiscount] = useState<number>(0); // fraction (e.g. 0.20 for 20%)
  const [appliedPromoName, setAppliedPromoName] = useState<string>('');

  // Shipping cost options
  const [shippingMethod, setShippingMethod] = useState<'ground' | 'electric-express'>('ground');

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }, [cart]);

  const discountAmount = useMemo(() => {
    return subtotal * activeDiscount;
  }, [subtotal, activeDiscount]);

  const shippingCost = useMemo(() => {
    if (shippingMethod === 'ground') return 0; // free standard delivery
    return 250; // Electric Priority Van express shipping fee
  }, [shippingMethod]);

  const estateTax = useMemo(() => {
    return (subtotal - discountAmount) * 0.15; // 15% VAT
  }, [subtotal, discountAmount]);

  const grandTotal = useMemo(() => {
    return subtotal - discountAmount + shippingCost + estateTax;
  }, [subtotal, discountAmount, shippingCost, estateTax]);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    setPromoError('');
    setPromoSuccess('');

    const formattedCode = promoCode.trim().toUpperCase();

    if (formattedCode === 'ORGANIC20') {
      setActiveDiscount(0.20);
      setAppliedPromoName('ORGANIC20');
      setPromoSuccess('Promo Code Applied: 20% discount applied to your order.');
    } else if (formattedCode === 'ZEROWASTE') {
      setActiveDiscount(0.15);
      setAppliedPromoName('ZEROWASTE');
      setPromoSuccess('Promo Code Applied: 15% discount applied to your order.');
    } else if (formattedCode === '') {
      setPromoError('Please type a valid coupon.');
    } else {
      setPromoError('Invalid coupon voucher. Try "ORGANIC20" or "ZEROWASTE".');
    }
  };

  const currentImpactOffsetTotal = useMemo(() => {
    return cart.reduce((total, item) => total + item.product.carbonOffsetLbs * item.quantity, 0);
  }, [cart]);

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans">
      
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center">
          <ShoppingBag className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
        </div>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white">Active EcoLoop Cart</h1>
          <p className="text-zinc-400 text-xs mt-0.5">Prepare final metrics auditing before checkout clearance.</p>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 rounded-3xl p-12 text-center shadow-sm">
          <span className="text-4xl text-zinc-300 block mb-3">🛒</span>
          <h3 className="font-extrabold text-lg text-zinc-800 dark:text-zinc-200">Your shopping cart is clean</h3>
          <p className="text-zinc-400 text-xs mt-1 max-w-sm mx-auto">
            You have no waste equipment queued for shipping metrics calculations. Begin adding recycling products!
          </p>
          <button
            onClick={onContinueShopping}
            className="mt-6 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-6 py-3 rounded-xl text-xs flex items-center gap-2 mx-auto cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Explore Equipment Catalog
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left list table */}
          <div className="lg:col-span-8 bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-6">
            <h3 className="text-sm uppercase tracking-wider text-zinc-400 font-extrabold pb-3 border-b border-zinc-100 dark:border-zinc-800">
              Selected Hardware ({cart.length} unique systems)
            </h3>

            {cart.map((item) => (
              <div
                key={item.product.id}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-zinc-100 last:border-b-0 last:pb-0 dark:border-zinc-850"
              >
                <div className="flex items-center gap-4 w-full sm:w-auto">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-18 h-18 rounded-xl object-cover bg-zinc-100 flex-shrink-0"
                  />
                  <div>
                    <h4 className="font-bold text-sm text-zinc-950 dark:text-white">{item.product.name}</h4>
                    <span className="text-[10px] text-zinc-400 uppercase font-bold">{item.product.category}</span>
                    <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold block mt-0.5">
                      ★ {item.product.rating} • Potential carbon diversion: -{item.product.carbonOffsetLbs} kg/yr
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto">
                  
                  {/* Quantity adjustments */}
                  <div className="flex items-center border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 rounded-xl p-0.5">
                    <button
                      onClick={() => onUpdateQty(item.product.id, item.quantity - 1)}
                      className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-emerald-500 font-bold font-mono cursor-pointer"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-xs font-bold text-zinc-800 dark:text-white">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQty(item.product.id, item.quantity + 1)}
                      className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-emerald-500 font-bold font-mono cursor-pointer"
                    >
                      +
                    </button>
                  </div>

                  <div className="text-right">
                    <span className="text-xs text-zinc-400 block">R{item.product.price.toLocaleString()} each</span>
                    <span className="text-sm font-extrabold text-zinc-950 dark:text-white">
                      R{(item.product.price * item.quantity).toLocaleString()}
                    </span>
                  </div>

                  <button
                    onClick={() => onRemoveItem(item.product.id)}
                    className="p-2 text-zinc-400 hover:text-red-500 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                </div>
              </div>
            ))}

            <div className="pt-4 flex flex-col sm:flex-row justify-between items-center gap-4 border-t border-zinc-100 dark:border-zinc-800">
              <button
                onClick={onContinueShopping}
                className="text-xs text-emerald-600 dark:text-emerald-400 font-bold hover:underline cursor-pointer"
              >
                ← Back to catalog to add accessories
              </button>
              
              <div className="text-right">
                <span className="text-[10px] text-zinc-400 uppercase font-bold block">Consolidated Annual Offset Potential</span>
                <span className="text-sm font-mono font-extrabold text-emerald-600">-{currentImpactOffsetTotal} kg CO₂ / yr</span>
              </div>
            </div>

          </div>

          {/* Right Summary sidebar column */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Promo Code section */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-3xl p-6 shadow-sm">
              <h4 className="text-xs uppercase font-extrabold tracking-wider text-zinc-400 mb-3 flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-emerald-500" />
                Promo Code Voucher
              </h4>
              <p className="text-[11px] text-zinc-400 mb-3">Apply voucher to claim extra discounts (e.g. <b>ORGANIC20</b> or <b>ZEROWASTE</b>).</p>

              {promoSuccess && (
                <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-[11px] p-2.5 rounded-lg mb-3">
                  {promoSuccess}
                </div>
              )}
              {promoError && (
                <div className="bg-red-50 dark:bg-red-950/20 border border-red-500/20 text-red-600 dark:text-red-400 text-[11px] p-2.5 rounded-lg mb-3">
                  {promoError}
                </div>
              )}

              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <input
                  type="text"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="e.g. ORGANIC20"
                  className="flex-1 text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white rounded-lg px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 uppercase font-mono"
                />
                <button
                  type="submit"
                  className="bg-zinc-900 hover:bg-zinc-800 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-white rounded-lg px-4 text-xs font-semibold cursor-pointer transition-colors"
                >
                  Apply
                </button>
              </form>
            </div>

            {/* Shipping Logistics select */}
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-3xl p-6 shadow-sm">
              <h4 className="text-xs uppercase font-extrabold tracking-wider text-zinc-400 mb-3 flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-emerald-500" />
                Shipping Logistical Choice
              </h4>

              <div className="space-y-2">
                <label className={`block border rounded-xl p-3 cursor-pointer text-left transition-all ${
                  shippingMethod === 'ground' ? 'border-emerald-500 bg-emerald-50/20' : 'border-zinc-100 dark:border-zinc-850 hover:border-zinc-200'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="ship"
                        checked={shippingMethod === 'ground'}
                        onChange={() => setShippingMethod('ground')}
                        className="accent-emerald-500"
                      />
                      <span className="text-xs font-bold text-zinc-900 dark:text-white">Ground Carbon Neutral</span>
                    </div>
                    <span className="text-xs font-extrabold text-emerald-600">Free</span>
                  </div>
                  <p className="text-[10px] text-zinc-400 mt-1 pl-5">Shipped in reusable organic crates with offset certification credits.</p>
                </label>

                <label className={`block border rounded-xl p-3 cursor-pointer text-left transition-all ${
                  shippingMethod === 'electric-express' ? 'border-emerald-500 bg-emerald-50/20' : 'border-zinc-100 dark:border-zinc-850 hover:border-zinc-200'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="ship"
                        checked={shippingMethod === 'electric-express'}
                        onChange={() => setShippingMethod('electric-express')}
                        className="accent-emerald-500"
                      />
                      <span className="text-xs font-bold text-zinc-900 dark:text-white">Priority Electric Van</span>
                    </div>
                    <span className="text-xs font-extrabold text-zinc-950 dark:text-white">R250.00</span>
                  </div>
                  <p className="text-[10px] text-zinc-400 mt-1 pl-5">Same day fulfillment. Zero emission electric courier straight to your door.</p>
                </label>
              </div>
            </div>

            {/* Calculations and Order summary card box */}
            <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-850 rounded-3xl p-6 shadow-sm space-y-4">
              <h4 className="text-xs uppercase font-extrabold tracking-wider text-zinc-400 pb-2 border-b border-zinc-200/50 dark:border-zinc-800">
                Order Metrics Audit
              </h4>

              <div className="space-y-2 text-xs text-zinc-600 dark:text-zinc-300">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono text-zinc-900 dark:text-white font-bold">R{subtotal.toLocaleString()}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span className="flex items-center gap-1">Voucher ({appliedPromoName})</span>
                    <span>-R{discountAmount.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Delivery Logistics</span>
                  <span className="font-mono text-zinc-900 dark:text-white font-bold">{shippingCost === 0 ? 'Free' : `R${shippingCost.toLocaleString()}`}</span>
                </div>

                <div className="flex justify-between">
                  <span>Estimated Local VAT (15%)</span>
                  <span className="font-mono text-zinc-900 dark:text-white font-bold">R{estateTax.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </div>

              {/* Grand total border line */}
              <div className="border-t border-zinc-200 dark:border-zinc-800 pt-3 flex justify-between items-center text-zinc-900 dark:text-white">
                <span className="text-xs font-bold uppercase">Estimated Gross Cost</span>
                <span className="text-2xl font-extrabold font-mono">R{grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>

              {/* Checkout actions */}
              <button
                onClick={() => onCheckout(discountAmount, shippingCost, appliedPromoName)}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 hover:shadow-lg transition-all cursor-pointer mt-2"
              >
                Clear Metrics to Checkout Securely
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-zinc-400 pt-1">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>SSL Encrypted Green Clearance Guarantee</span>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
