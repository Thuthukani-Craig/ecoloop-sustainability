/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Truck, CreditCard, Sparkles, AlertCircle, Copy, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutPageProps {
  cart: CartItem[];
  promoDiscount: number;
  shippingCost: number;
  appliedPromoName: string;
  onOrderComplete: (orderData: any) => void;
  onBackToCart: () => void;
}

export function CheckoutPage({
  cart,
  promoDiscount,
  shippingCost,
  appliedPromoName,
  onOrderComplete,
  onBackToCart
}: CheckoutPageProps) {
  // Step manager
  const [step, setStep] = useState<'details' | 'success'>('details');

  // Form states
  const [name, setName] = useState('Alex Rivera');
  const [email, setEmail] = useState('alex.rivera@sustainability.org');
  const [phone, setPhone] = useState('(555) 480-1920');
  const [address, setAddress] = useState('1428 Solar Meadows Blvd');
  const [city, setCity] = useState('Palo Alto');
  const [state, setState] = useState('CA');
  const [zip, setZip] = useState('94301');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'ecopay'>('card');
  const [cardNumber, setCardNumber] = useState('4111 8230 4492 1084');
  const [expiry, setExpiry] = useState('12/28');
  const [cvc, setCvc] = useState('321');
  const [addressSaved, setAddressSaved] = useState(true);

  // Computed prices
  const itemsCostByPrice = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }, [cart]);

  const taxCostByRate = useMemo(() => {
    return (itemsCostByPrice - promoDiscount) * 0.15;
  }, [itemsCostByPrice, promoDiscount]);

  const finalCheckoutGrandTotal = useMemo(() => {
    return itemsCostByPrice - promoDiscount + shippingCost + taxCostByRate;
  }, [itemsCostByPrice, promoDiscount, shippingCost, taxCostByRate]);

  // Handle final checkout confirmation click
  const handleFinalCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('success');
  };

  const genericGeneratedOrderCode = useMemo(() => {
    return `ECL-${Math.floor(100000 + Math.random() * 900000)}`;
  }, []);

  const totalCarbonOffsetLbsEarnedLog = useMemo(() => {
    return cart.reduce((tot, item) => tot + item.product.carbonOffsetLbs * item.quantity, 0);
  }, [cart]);

  const triggerPostDashboardSave = () => {
    // Collect simulated details and report back to main layout to update user lists
    const orderRecord = {
      id: genericGeneratedOrderCode,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: '2-digit' }),
      total: finalCheckoutGrandTotal,
      items: cart.map(item => ({
        productName: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
        image: item.product.images[0]
      })),
      status: 'Processing' as const,
      shippingAddress: `${address}, ${city}, ${state} ${zip}`,
      paymentMethod: paymentMethod === 'card' ? 'Visa *1084' : 'EcoPay Blockchain Ledger Wallet',
      carbonSaved: totalCarbonOffsetLbsEarnedLog
    };

    onOrderComplete(orderRecord);
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans">
      
      <AnimatePresence mode="wait">
        {step === 'details' ? (
          <motion.div
            key="details-form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
          >
            {/* Informative column of forms */}
            <form onSubmit={handleFinalCheckoutSubmit} className="lg:col-span-8 space-y-6">
              
              {/* Back Link */}
              <button
                type="button"
                onClick={onBackToCart}
                className="flex items-center gap-1.5 text-zinc-500 hover:text-emerald-500 text-xs font-semibold cursor-pointer mb-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Amend active cart metrics
              </button>

              {/* Step Title info */}
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-zinc-950 dark:text-white">Secure Green Checkout</h1>
                <p className="text-zinc-400 text-xs mt-0.5">Please confirm localized logistics and payment tokenization below.</p>
              </div>

              {/* Contact Information card */}
              <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-4">
                <h3 className="text-xs uppercase font-extrabold tracking-wider text-zinc-400 pb-2 border-b border-zinc-100 dark:border-zinc-800">
                  Customer Contact Coordinates
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase font-bold text-zinc-500 dark:text-zinc-400 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-7  00 text-zinc-900 dark:text-white rounded-xl px-3.5 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase font-bold text-zinc-500 dark:text-zinc-400 mb-1">E-mail</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white rounded-xl px-3.5 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase font-bold text-zinc-500 dark:text-zinc-400 mb-1">Mobile Contact Phone</label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200/20 dark:border-zinc-700 text-zinc-900 dark:text-white rounded-xl px-3.5 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>
              </div>

              {/* Delivery Destination card */}
              <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-4">
                <h3 className="text-xs uppercase font-extrabold tracking-wider text-zinc-400 pb-2 border-b border-zinc-100 dark:border-zinc-800">
                  Cargo Delivery Destination
                </h3>

                <div>
                  <label className="block text-[11px] uppercase font-bold text-zinc-500 dark:text-zinc-400 mb-1">Street Address</label>
                  <input
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white rounded-xl px-3.5 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div className="col-span-1.5">
                    <label className="block text-[11px] uppercase font-bold text-zinc-500 dark:text-zinc-400 mb-1">City</label>
                    <input
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white rounded-xl px-3.5 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase font-bold text-zinc-500 dark:text-zinc-400 mb-1">State</label>
                    <input
                      type="text"
                      required
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      className="w-full text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white rounded-xl px-3.5 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase font-bold text-zinc-500 dark:text-zinc-400 mb-1">Zip</label>
                    <input
                      type="text"
                      required
                      value={zip}
                      onChange={(e) => setZip(e.target.value)}
                      className="w-full text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white rounded-xl px-3.5 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="save-addr"
                    checked={addressSaved}
                    onChange={(e) => setAddressSaved(e.target.checked)}
                    className="accent-emerald-500 cursor-pointer"
                  />
                  <label htmlFor="save-addr" className="text-zinc-500 text-xs cursor-pointer select-none">
                    Save address to client settings profile
                  </label>
                </div>
              </div>

              {/* Secure Payment details box */}
              <div className="bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-3xl p-6 shadow-sm space-y-4">
                <h3 className="text-xs uppercase font-extrabold tracking-wider text-zinc-400 pb-2 border-b border-zinc-100 dark:border-zinc-800">
                  Direct Payment Authorization
                </h3>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <label className={`border rounded-xl p-3 flex items-center justify-between cursor-pointer transition-all ${
                    paymentMethod === 'card' ? 'border-emerald-500 bg-emerald-50/20' : 'border-zinc-200/50 dark:border-zinc-800'
                  }`}>
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        checked={paymentMethod === 'card'}
                        onChange={() => setPaymentMethod('card')}
                        className="accent-emerald-500"
                      />
                      <span className="text-xs font-bold text-zinc-900 dark:text-white">Credit / Debit Card</span>
                    </div>
                    <CreditCard className="w-4 h-4 text-zinc-400" />
                  </label>

                  <label className={`border rounded-xl p-3 flex items-center justify-between cursor-pointer transition-all ${
                    paymentMethod === 'ecopay' ? 'border-emerald-500 bg-emerald-50/20' : 'border-zinc-200/50 dark:border-zinc-800'
                  }`}>
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        checked={paymentMethod === 'ecopay'}
                        onChange={() => setPaymentMethod('ecopay')}
                        className="accent-emerald-500"
                      />
                      <span className="text-xs font-bold text-zinc-900 dark:text-white">EcoPay Carbon Ledger</span>
                    </div>
                    <span className="text-[10px] font-mono font-bold bg-emerald-500 text-white rounded px-1.5 py-0.5">WEB3</span>
                  </label>
                </div>

                <AnimatePresence mode="wait">
                  {paymentMethod === 'card' ? (
                    <motion.div
                      key="card-pane"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-[11px] uppercase font-bold text-zinc-500 dark:text-zinc-400 mb-1">Standard Card Number</label>
                        <input
                          type="text"
                          required
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="4111 8230 4492 1084"
                          className="w-full text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white rounded-xl px-3.5 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-500 font-mono"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[11px] uppercase font-bold text-zinc-500 dark:text-zinc-400 mb-1">Expiration</label>
                          <input
                            type="text"
                            required
                            value={expiry}
                            onChange={(e) => setExpiry(e.target.value)}
                            placeholder="MM/YY"
                            className="w-full text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white rounded-xl px-3.5 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-500 text-center font-mono"
                          />
                        </div>

                        <div>
                          <label className="block text-[11px] uppercase font-bold text-zinc-500 dark:text-zinc-400 mb-1">CVC ID Code</label>
                          <input
                            type="text"
                            required
                            value={cvc}
                            onChange={(e) => setCvc(e.target.value)}
                            placeholder="3-digit"
                            maxLength={4}
                            className="w-full text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white rounded-xl px-3.5 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-500 text-center font-mono"
                          />
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="blockchain-pane"
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-500/25 p-4 rounded-xl text-xs space-y-2 text-emerald-800 dark:text-emerald-400"
                    >
                      <h5 className="font-bold">EcoPay Web3 Wallet Enabled</h5>
                      <p className="leading-relaxed">
                        Authorize this transaction directly on the EcoLoop Sustainability Network ledger system. By approving, your checkout logs are written with offset points to smart contract ledger <b>0x82...A149</b>.
                      </p>
                      <div className="text-[10px] bg-emerald-500 text-white rounded px-2.5 py-1 inline-block font-mono">
                        Active Balance: 1,240 ECO-CREDITS (R1,240.00 equivalent value)
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Submit gross buy authorization */}
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors hover:shadow-lg"
              >
                <ShieldCheck className="w-5 h-5 animate-pulse" />
                Authorize Secure Organic Clearance • R{finalCheckoutGrandTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </button>

            </form>

            {/* Right Summary sidebar column */}
            <div className="lg:col-span-4 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-850 rounded-3xl p-6 shadow-sm space-y-5">
              <h3 className="text-xs uppercase tracking-wider text-zinc-400 font-extrabold pb-2 border-b border-zinc-200/50 dark:border-zinc-800">
                Audited Checkout Metrics
              </h3>

              <div className="space-y-3">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex items-center gap-3 text-xs">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-10 h-10 rounded-lg object-cover bg-zinc-150 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="font-bold text-zinc-800 dark:text-zinc-200 truncate leading-snug">{item.product.name}</h4>
                      <p className="text-[10px] text-zinc-400">Qty: {item.quantity} • -{item.product.carbonOffsetLbs * item.quantity} kg impact</p>
                    </div>
                    <span className="font-mono text-zinc-850 dark:text-zinc-300 font-bold">R{(item.product.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
              </div>

              {/* Price calculation row */}
              <div className="border-t border-zinc-200 dark:border-zinc-805 pt-4 space-y-2 text-xs text-zinc-550 dark:text-zinc-400">
                <div className="flex justify-between">
                  <span>Subtotal sum</span>
                  <span className="font-mono font-bold text-zinc-800 dark:text-white">R{itemsCostByPrice.toLocaleString()}</span>
                </div>

                {promoDiscount > 0 && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Applied voucher ({appliedPromoName})</span>
                    <span>-R{promoDiscount.toLocaleString()}</span>
                  </div>
                )}

                <div className="flex justify-between">
                  <span>Electric Van Priority Delivery</span>
                  <span className="font-mono font-bold text-zinc-800 dark:text-white">{shippingCost === 0 ? 'Free' : `R${shippingCost.toLocaleString()}`}</span>
                </div>

                <div className="flex justify-between">
                  <span>Estimated Local VAT (15%)</span>
                  <span className="font-mono font-bold text-zinc-800 dark:text-white">R{taxCostByRate.toFixed(2)}</span>
                </div>
              </div>

              {/* Final totals */}
              <div className="border-t border-zinc-200 dark:border-zinc-800 pt-3 flex justify-between items-center text-zinc-900 dark:text-white">
                <span className="text-xs font-bold uppercase">Estimated Gross Cost</span>
                <span className="text-xl font-extrabold font-mono">R{finalCheckoutGrandTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>

              {/* Dynamic carbon saved projections */}
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-2xl text-center space-y-1">
                <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400 block tracking-wider">Gross Impact Ledger</span>
                <span className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 font-mono">-{totalCarbonOffsetLbsEarnedLog.toLocaleString()} kg/yr</span>
                <p className="text-[9px] text-zinc-400">Your ledger account is fully credited with official carbon offsets certificates immediately.</p>
              </div>

            </div>

          </motion.div>
        ) : (
          <motion.div
            key="success-screen"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="max-w-xl mx-auto bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 shadow-xl text-center space-y-6"
          >
            <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/40 rounded-full flex items-center justify-center mx-auto text-emerald-600">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-600">Fulfillment Clearance Standardized</span>
              <h2 className="text-3xl font-extrabold text-zinc-950 dark:text-white tracking-tight mt-1">Cargo Clearance Authorization Approved!</h2>
              <p className="text-xs text-zinc-400 mt-2">
                Order code <span className="font-mono font-bold text-zinc-750 dark:text-zinc-200 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded">{genericGeneratedOrderCode}</span> dispatched to fulfillment centers.
              </p>
            </div>

            {/* Virtual receipt content */}
            <div className="bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl p-5 border border-zinc-200/50 dark:border-zinc-800 space-y-3 text-xs text-zinc-600 dark:text-zinc-300 text-left">
              <div className="flex justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2">
                <span className="font-semibold">Delivery address:</span>
                <span className="font-bold text-right text-zinc-800 dark:text-white">{address}, {city}, {state}</span>
              </div>
              
              <div className="flex justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2">
                <span className="font-semibold">Payment Auth Code:</span>
                <span className="font-mono font-bold text-right text-zinc-800 dark:text-white">
                  {paymentMethod === 'card' ? 'Visa •••• 1084' : 'WEB3 APPROVED 0x82...A149'}
                </span>
              </div>

              <div className="flex justify-between border-b border-zinc-100 dark:border-zinc-800 pb-2">
                <span className="font-semibold">Cargo Transit:</span>
                <span className="text-emerald-600 font-bold">Fulfillment Pre-Check Route</span>
              </div>

              <div className="flex justify-between text-zinc-950 dark:text-white font-extrabold pt-1">
                <span>Account clearance total:</span>
                <span className="font-mono text-lg">R{finalCheckoutGrandTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
              </div>
            </div>

            {/* Eco Impact Certification Section */}
            <div className="bg-emerald-600 text-white rounded-2xl p-5 flex flex-col items-center shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                <Sparkles className="w-16 h-16 text-white" />
              </div>

              <span className="text-[9px] uppercase font-bold tracking-widest text-emerald-100 font-mono">Carbon Shield Certificate Earned</span>
              <span className="text-3xl font-extrabold mt-1">-{totalCarbonOffsetLbsEarnedLog.toLocaleString()} kg/yr</span>
              <p className="text-[11px] text-emerald-100 max-w-sm mt-2 font-medium">
                This transaction has officially mitigated organic landfill metrics equivalent to planting <b>{Math.round(totalCarbonOffsetLbsEarnedLog/22)} evergreen pine trees</b>. Track actual carbon reduction scores at your EcoLoop Customer Dashboard.
              </p>
            </div>

            <button
              onClick={() => {
                triggerPostDashboardSave();
              }}
              className="w-full bg-zinc-900 hover:bg-zinc-800 text-white font-bold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              Access Customer Dashboard
              <ArrowRight className="w-4 h-4" />
            </button>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
