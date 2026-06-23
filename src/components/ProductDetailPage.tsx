/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Star, ShoppingCart, ShieldAlert, BadgeInfo, CheckCircle, Truck, Heart, ArrowRight } from 'lucide-react';
import { Product, Review } from '../types';
import { productsData, reviewsData } from '../data';

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onToggleWishlist: (product: Product) => void;
  wishlist: string[];
  onViewProduct: (product: Product) => void;
}

export function ProductDetailPage({
  product,
  onBack,
  onAddToCart,
  onToggleWishlist,
  wishlist,
  onViewProduct
}: ProductDetailPageProps) {
  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'tech' | 'carbon' | 'reviews'>('tech');

  // Review states managed in localized memory
  const [localReviews, setLocalReviews] = useState<Review[]>(reviewsData[product.id] || [
    {
      id: 'r-sample',
      userName: 'Sustainably Verified Customer',
      rating: 5,
      title: 'Amazing performance, highly suggested',
      comment: 'Very reliable and operates quickly. Clears the organic bin of all kitchen wastes easily.',
      date: 'June 10, 2026',
      verified: true
    }
  ]);

  // Form states
  const [formName, setFormName] = useState('');
  const [formRating, setFormRating] = useState(5);
  const [formTitle, setFormTitle] = useState('');
  const [formComment, setFormComment] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const incrementQty = () => setQuantity(q => q + 1);
  const decrementQty = () => setQuantity(q => Math.max(1, q - 1));

  const isWished = wishlist.includes(product.id);

  // Dynamic products related by category
  const relatedProducts = useMemo(() => {
    return productsData.filter(p => p.id !== product.id && p.category === product.category).slice(0, 3);
  }, [product]);

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formComment.trim()) return;

    const newRev: Review = {
      id: `r-user-${Date.now()}`,
      userName: formName,
      rating: formRating,
      title: formTitle || 'Verified Feedback',
      comment: formComment,
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: '2-digit' }),
      verified: true
    };

    setLocalReviews([newRev, ...localReviews]);
    setReviewSuccess(true);
    setFormName('');
    setFormTitle('');
    setFormComment('');
    setTimeout(() => {
      setReviewSuccess(false);
    }, 4000);
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans">
      
      {/* Return anchor button */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-zinc-500 hover:text-emerald-600 dark:text-zinc-400 dark:hover:text-emerald-400 font-sans text-xs font-semibold mb-8 border border-zinc-200/60 dark:border-zinc-800 rounded-xl px-4 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-900 cursor-pointer w-fit transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Return to Equipment List
      </button>

      {/* Main Grid: Images gallery & Spec summaries */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
        
        {/* Left Column: Image viewer */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-video sm:aspect-square w-full rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 relative shadow-sm">
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            
            {/* Overlay badge metrics */}
            <div className="absolute bottom-4 left-4 bg-zinc-900/90 text-white px-3 py-1.5 rounded-lg text-[10px] font-mono tracking-wider flex items-center gap-1.5 backdrop-blur-sm">
              <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>Net Carbon Slashed: -{product.carbonOffsetLbs} kg/yr</span>
            </div>
          </div>

          {/* Miniature index thumbnail switches */}
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 bg-zinc-100 dark:bg-zinc-900 cursor-pointer ${
                    activeImage === img ? 'border-emerald-500 shadow-sm' : 'border-transparent opacity-75'
                  }`}
                >
                  <img src={img} alt="mini specimen" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Checkout choices */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 text-[10px] uppercase tracking-wider font-extrabold rounded-full">
                {product.category}
              </span>
              <span className={`text-[10px] uppercase font-bold tracking-widest px-2 py-1 rounded ${
                product.stock > 5 ? 'text-emerald-600' : 'text-amber-500 animate-pulse'
              }`}>
                {product.status} ({product.stock} left)
              </span>
            </div>

            <h1 className="text-3xl font-extrabold text-zinc-900 dark:text-white tracking-tight mt-3">
              {product.name}
            </h1>
            <p className="text-zinc-500 dark:text-emerald-400/80 font-medium text-sm mt-1">
              {product.tagline}
            </p>

            {/* Rating summary */}
            <div className="flex items-center gap-1.5 mt-3 text-sm">
              <div className="flex text-amber-500 font-bold">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.round(product.rating) ? 'fill-current' : 'opacity-35'}`} />
                ))}
              </div>
              <span className="text-zinc-900 dark:text-white font-bold">{product.rating}</span>
              <span className="text-zinc-400">({localReviews.length} total customer reviews)</span>
            </div>

            <div className="text-3xl font-extrabold text-zinc-950 dark:text-white mt-5 font-sans">
              R{product.price.toLocaleString()}
            </div>

            <p className="text-zinc-600 dark:text-zinc-300 text-sm mt-4 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Interactive features list */}
          <div className="space-y-2 border-t border-b border-zinc-200/50 dark:border-zinc-800 py-4">
            <h5 className="text-xs uppercase font-bold text-zinc-400 tracking-wider">Features included:</h5>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {product.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                  <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Cart Quantity controllers */}
          <div className="flex flex-col sm:flex-row gap-4 items-center">
            
            <div className="flex items-center border border-zinc-200 dark:border-zinc-700 rounded-xl bg-zinc-50 dark:bg-zinc-800 p-1 w-full sm:w-auto justify-between sm:justify-start">
              <button
                onClick={decrementQty}
                className="w-10 h-10 flex items-center justify-center text-zinc-500 hover:text-emerald-500 text-lg font-bold cursor-pointer"
              >
                -
              </button>
              <span className="w-12 text-center text-sm font-bold text-zinc-950 dark:text-white">{quantity}</span>
              <button
                onClick={incrementQty}
                className="w-10 h-10 flex items-center justify-center text-zinc-500 hover:text-emerald-500 text-lg font-bold cursor-pointer"
              >
                +
              </button>
            </div>

            <button
              onClick={() => onAddToCart(product, quantity)}
              className="w-full sm:flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg transition-all cursor-pointer font-sans"
            >
              <ShoppingCart className="w-5 h-5" />
              Add Organic System • R{(product.price * quantity).toLocaleString()}
            </button>

            <button
              onClick={() => onToggleWishlist(product)}
              className="p-3.5 border border-zinc-200 dark:border-zinc-800 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-500 dark:text-zinc-400 cursor-pointer hover:scale-105"
            >
              <Heart className={`w-5 h-5 ${isWished ? 'fill-rose-500 text-rose-500' : ''}`} />
            </button>

          </div>

          {/* Delivery & Logistics notes */}
          <div className="flex items-center gap-3 bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/50 dark:border-zinc-800 rounded-xl p-3 text-xs text-zinc-500 dark:text-zinc-400">
            <Truck className="w-5 h-5 text-emerald-500 flex-shrink-0" />
            <p>Carbon-Neutral delivery computed. Dispatched from green storage depot in 24-48 hours.</p>
          </div>

        </div>
      </div>

      {/* Tabs navigation: Detailed Specs vs Carbon Offset vs Reviews */}
      <div className="mb-16">
        <div className="flex border-b border-zinc-200 dark:border-zinc-800">
          {[
            { id: 'tech', label: 'Technical Specifications' },
            { id: 'carbon', label: 'Thermodynamic Bio-Impact' },
            { id: 'reviews', label: `Ecosystem Reviews (${localReviews.length})` }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`py-3.5 px-6 font-sans text-xs font-extrabold uppercase tracking-wider relative cursor-pointer ${
                activeTab === tab.id
                  ? 'text-emerald-600 dark:text-emerald-400 font-bold border-b-2 border-emerald-500'
                  : 'text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab contents */}
        <div className="py-6 min-h-[220px]">
          {activeTab === 'tech' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl">
              {product.specs.map((spec, i) => (
                <div key={i} className="flex justify-between border-b border-zinc-100 dark:border-zinc-850 py-3 text-xs">
                  <span className="font-semibold text-zinc-500 dark:text-zinc-400">{spec.label}</span>
                  <span className="font-bold text-zinc-950 dark:text-white text-right">{spec.value}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'carbon' && (
            <div className="bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/20 dark:border-emerald-500/20 rounded-2xl p-6 md:p-8 max-w-4xl flex flex-col md:flex-row gap-6 items-center">
              <div className="text-center md:text-left space-y-2">
                <span className="text-[10px] uppercase font-bold text-emerald-600 dark:text-emerald-400 tracking-wider">Metric Calculation</span>
                <h4 className="text-xl font-bold text-zinc-900 dark:text-white">Annual Biomass Preservation Impact</h4>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-xl">
                  By routing kitchen organic debris away from standard airtight garbage deposits, you eradicate high-density methane gas output. Methane traps 80x more thermal atmosphere energy than carbon alone. Every pound of organic debris diverted avoids heavy atmospheric weight burdens.
                </p>
                <div className="inline-block bg-white dark:bg-zinc-900 px-4 py-2 border border-zinc-100 dark:border-zinc-800 rounded-xl mt-3 text-xs font-mono font-bold text-zinc-600 dark:text-zinc-300">
                  Carbon equivalence multiplier: <b>~1.4 kg CO₂ offset per kg organic debris</b>
                </div>
              </div>

              <div className="w-full md:w-56 bg-emerald-600 text-white rounded-xl p-5 text-center flex-shrink-0 flex flex-col justify-center">
                <span className="text-xs uppercase font-extrabold tracking-wider opacity-90">Annual Diversion</span>
                <span className="text-4xl font-extrabold mt-1">{product.carbonOffsetLbs} kg</span>
                <span className="text-[10px] mt-2 opacity-80 leading-snug">Carbon offsets credited to your dashboard account immediately upon verification.</span>
              </div>
            </div>
          )}

          {activeTab === 'reviews' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl">
              
              {/* Left review logs list */}
              <div className="lg:col-span-7 space-y-4">
                {localReviews.map((rev) => (
                  <div key={rev.id} className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 p-5 rounded-2xl shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-xs font-bold text-zinc-800 dark:text-zinc-200 block">{rev.userName}</span>
                        <div className="flex text-amber-500 font-bold mt-1 text-xs">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current' : 'opacity-25'}`} />
                          ))}
                        </div>
                      </div>
                      <span className="text-[10px] text-zinc-400">{rev.date}</span>
                    </div>

                    <h5 className="text-xs font-extrabold text-zinc-950 dark:text-white mt-3 truncate">{rev.title}</h5>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">{rev.comment}</p>
                    
                    {rev.verified && (
                      <span className="text-[9px] uppercase font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-400 px-2 py-0.5 rounded mt-3 inline-block">
                        ✔ Verified EcoLoop Buyer
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Right submit review write form */}
              <div className="lg:col-span-5">
                <form onSubmit={handleReviewSubmit} className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-5 rounded-2xl space-y-4">
                  <div className="border-b border-zinc-200/80 dark:border-zinc-800 pb-2">
                    <h5 className="font-bold text-xs uppercase tracking-wider text-zinc-700 dark:text-zinc-350">
                      Submit Customer Verification Review
                    </h5>
                  </div>

                  {reviewSuccess && (
                     <div className="bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 text-xs p-3 rounded-xl font-medium animate-pulse">
                        Your honest feedback is locked into our blockchain-ledger verification tracker!
                     </div>
                  )}

                  <div>
                    <label className="block text-[11px] uppercase font-bold text-zinc-500 dark:text-zinc-400 mb-1">Star Score</label>
                    <div className="flex gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFormRating(star)}
                          className="text-amber-400 transform hover:scale-110 cursor-pointer"
                        >
                          <Star className={`w-6 h-6 ${star <= formRating ? 'fill-current' : 'opacity-30'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <input
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      placeholder="Your Name (e.g., Alex Rivera)"
                      className="w-full text-xs bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <input
                      type="text"
                      value={formTitle}
                      onChange={(e) => setFormTitle(e.target.value)}
                      placeholder="Review Summary (e.g., Highly useful)"
                      className="w-full text-xs bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <textarea
                      required
                      rows={3}
                      value={formComment}
                      onChange={(e) => setFormComment(e.target.value)}
                      placeholder="What was your experience with soil ratios or mechanical odor control?"
                      className="w-full text-xs bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white rounded-xl px-3 py-2.5 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-zinc-905 hover:bg-zinc-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-xl text-xs cursor-pointer transition-colors"
                  >
                    Transmit Review
                  </button>
                </form>
              </div>

            </div>
          )}
        </div>
      </div>

      {/* Related Products carousel section */}
      {relatedProducts.length > 0 && (
        <div className="border-t border-zinc-200/50 dark:border-zinc-800 pt-10">
          <h3 className="text-xl font-bold text-zinc-950 dark:text-white tracking-tight mb-6 flex items-center justify-between">
            <span>Harmonized Equipment Recommendations</span>
            <span className="text-xs text-zinc-400 font-normal">Aligned with standard layout setups</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <div 
                key={p.id}
                onClick={() => { onViewProduct(p); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                className="bg-white dark:bg-zinc-900 border border-zinc-200/40 dark:border-zinc-800/80 rounded-xl p-4 cursor-pointer hover:shadow-lg transition-all group flex items-center gap-4"
              >
                <img
                  src={p.images[0]}
                  alt={p.name}
                  className="w-16 h-16 rounded-xl object-cover bg-zinc-150 flex-shrink-0"
                />
                <div className="text-left">
                  <span className="text-[9px] uppercase font-bold text-emerald-600 tracking-wider font-mono">Recommender match</span>
                  <h5 className="font-bold text-xs text-zinc-900 dark:text-white truncate mt-0.5 group-hover:text-emerald-500">{p.name}</h5>
                  <p className="text-[11px] text-zinc-400 truncate font-medium">R{p.price.toLocaleString()} • -{p.carbonOffsetLbs} kg/yr </p>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-300 group-hover:text-emerald-500 ml-auto flex-shrink-0 transition-transform group-hover:translate-x-1" />
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
