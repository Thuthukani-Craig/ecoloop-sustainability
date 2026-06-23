/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Leaf, ArrowRight, ShieldCheck, Award, Heart, HelpCircle, Star, 
  Sparkles, Check, Send, LogIn, ChevronDown, MessageSquareCode, 
  Activity, Play, CheckCircle2 
} from 'lucide-react';

// Import Types
import { Product, CartItem, Order } from './types';

// Import Mock Data
import { productsData, faqsData, testimonialsData } from './data';

// Import Subcomponents
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ShopPage } from './components/ShopPage';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CartPage } from './components/CartPage';
import { CheckoutPage } from './components/CheckoutPage';
import { DashboardPage } from './components/DashboardPage';
import { AdminDashboard } from './components/AdminDashboard';
import { BlogPage } from './components/BlogPage';
import { AiAuditWidget } from './components/AiAuditWidget';

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1600',
    badge: 'Award-Winning Luxury Hardware',
    title: 'Transform Kitchen Scraps Into Nutrient Soil',
    subtitle: 'Deploy advanced indoor food waste digesters and thermal composters. Fully engineered for maximum efficiency, Cape-Coastal durability, and absolute zero-odor operation.',
    tagline: 'PREMIUM ORGANIC RECYCLING',
    ctaPrimary: 'Explore Active Equipment',
    ctaSecondary: 'Analyze Waste Footprint'
  },
  {
    image: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=1600',
    badge: 'Zero Emission Logistics',
    title: 'Divert Methane. Elevate Your Gardens.',
    subtitle: 'By processing organic material locally, you divert food scraps from toxic landfill sumps, saving substantial carbon emissions and feeding healthy local soils.',
    tagline: '100% REGIONALLY ALIGNED / ZA',
    ctaPrimary: 'Shop Composting Systems',
    ctaSecondary: 'Read Organic Science'
  },
  {
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1600',
    badge: 'Enterprise & SMEs Consultation',
    title: 'Commercial Waste Clearance Standards',
    subtitle: 'Equip your restaurant, school, estate, or workspace with certified B-BBEE organic diversion infrastructures. Book an instant on-site audit with our leading environmental engineers.',
    tagline: 'ESG COMPLIANT STRATEGY',
    ctaPrimary: 'Explore Corporate Solutions',
    ctaSecondary: 'Calculate Instant Savings'
  }
];

export default function App() {
  // Navigation Routing States
  const [currentView, setCurrentView] = useState<string>('home'); // home, shop, detail, cart, checkout, dashboard, admin, blog, auth
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Theme configuration state (dark mode)
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Unified application state (in memory)
  const [products, setProducts] = useState<Product[]>(productsData);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  // Hero Carousel Slide state
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  // Auto-advance loop
  useEffect(() => {
    if (currentView !== 'home') return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [currentView]);
  
  // Active session authentication State
  const [currentUser, setCurrentUser] = useState<{ email: string; name: string; isAdmin: boolean } | null>({
    email: 'alex.rivera@sustainability.org',
    name: 'Alex Rivera',
    isAdmin: true // Default log-in pre-populated for demonstration convenience
  });

  // User auth form states
  const [authMode, setAuthMode] = useState<'signin' | 'signup' | 'forgot'>('signin');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authName, setAuthName] = useState('');
  const [authWarning, setAuthWarning] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  // Checkout intermediate variables
  const [promoDiscount, setPromoDiscount] = useState<number>(0);
  const [shippingCost, setShippingCost] = useState<number>(0);
  const [appliedPromoName, setAppliedPromoName] = useState<string>('');

  // Collapse controllers for FAQ layout
  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(null);

  // Sync dark class list on document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Cart operations
  const handleAddToCart = (product: Product, quantity: number) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });

    // Flash notification inside system and transition safely to Cart index to review pricing
    setCurrentView('cart');
  };

  const handleUpdateCartQty = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  // Wishlist actions
  const handleToggleWishlist = (product: Product) => {
    setWishlist((prev) => {
      if (prev.includes(product.id)) {
        return prev.filter((id) => id !== product.id);
      }
      return [...prev, product.id];
    });
  };

  const handleRemoveWishlistItem = (productId: string) => {
    setWishlist((prev) => prev.filter((id) => id !== productId));
  };

  // Auth logins simulated
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthWarning('');
    setAuthSuccess('');

    if (authMode === 'signin') {
      if (!authEmail.trim()) {
        setAuthWarning('Authenticating email cannot be blank.');
        return;
      }
      setCurrentUser({
        email: authEmail || 'partner@ecoloopsystems.com',
        name: authName || 'Sustainably Logged In Partner',
        isAdmin: authEmail.toLowerCase().includes('admin')
      });
      setAuthSuccess('Sign-In Approved! Synchronizing carbon ledgers...');
      setTimeout(() => {
        setCurrentView('dashboard');
        setAuthSuccess('');
      }, 1500);
    } else if (authMode === 'signup') {
      if (!authName.trim() || !authEmail.trim()) {
        setAuthWarning('Please populate credentials properly.');
        return;
      }
      setCurrentUser({
        email: authEmail,
        name: authName,
        isAdmin: false
      });
      setAuthSuccess('Account Established! Claim your initial biochar voucher.');
      setTimeout(() => {
        setCurrentView('dashboard');
        setAuthSuccess('');
      }, 1500);
    } else {
      // Forgot passcode trigger
      setAuthSuccess('Instruction parameters transmitted successfully to standard coordinates!');
    }
  };

  const handleLogoff = () => {
    setCurrentUser(null);
    setCurrentView('home');
  };

  const handleCheckoutTransit = (discount: number, shipping: number, promo: string) => {
    setPromoDiscount(discount);
    setShippingCost(shipping);
    setAppliedPromoName(promo);
    
    // Guard authentication - force login or use default demo session
    if (!currentUser) {
      setAuthMode('signin');
      setCurrentView('auth');
    } else {
      setCurrentView('checkout');
    }
  };

  const handleFinalOrderClearance = (orderRecord: Order) => {
    setOrders([orderRecord, ...orders]);
    setCart([]); // Clear cart instantly on success
    setCurrentView('dashboard'); // Redirect to log order tracker history panel
  };

  // Admin triggers: additions and deletions
  const handleRegisterProduct = (newProduct: Product) => {
    setProducts([newProduct, ...products]);
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts(products.filter((p) => p.id !== productId));
  };

  const handleUpdateOrderStatus = (orderId: string, status: 'Processing' | 'Shipped' | 'Delivered' | 'In Transit') => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status } : ord))
    );
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] dark:bg-[#09090b] text-slate-800 dark:text-zinc-100 flex flex-col transition-colors duration-350">
      
      {/* Navbar segment */}
      <Navbar
        currentView={currentView}
        setCurrentView={(v) => {
          setCurrentView(v);
          setSelectedProduct(null);
        }}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
        wishlistCount={wishlist.length}
        currentUser={currentUser}
        onLogout={handleLogoff}
      />

      {/* Main Responsive Viewport with fluid alignment */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          
          {/* VIEW: HOME PAGE */}
          {currentView === 'home' && (
            <motion.div
              key="home-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-16 pb-16"
            >
              
              {/* Ultra Commercial Premium Interactive slideshow */}
              <section className="relative w-full h-[620px] md:h-[550px] overflow-hidden border-b border-slate-205 dark:border-zinc-900 bg-zinc-950 flex items-center">
                
                {/* Slides content render */}
                {HERO_SLIDES.map((slide, idx) => (
                  <div
                    key={idx}
                    className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                  >
                    {/* Background Commercial Image */}
                    <img
                      src={slide.image}
                      alt={slide.title}
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover select-none scale-102 transform transition-transform duration-10000 ease-linear"
                    />
                    
                    {/* Dark gradient commercial backdrop mask to guarantee absolute text readability */}
                    <div className="absolute inset-x-0 bottom-0 top-0 bg-gradient-to-t from-zinc-950/90 via-zinc-900/65 to-zinc-950/40 z-10" />
                  </div>
                ))}

                {/* Overlaid Slide details and parameters */}
                <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center text-white space-y-6">
                  
                  {/* Slide-specific elements */}
                  <div className="space-y-4 max-w-4xl mx-auto">
                    
                    {/* Current slide tag badge */}
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-emerald-500/25 border border-emerald-500/35 text-emerald-300 text-[10px] font-extrabold uppercase tracking-widest rounded-full backdrop-blur-md animate-pulse">
                      <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                      {HERO_SLIDES[currentSlide].badge}
                    </div>

                    <span className="text-[10px] sm:text-[11px] block font-mono font-bold tracking-widest text-emerald-400 uppercase">
                      {HERO_SLIDES[currentSlide].tagline}
                    </span>

                    <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight max-w-4xl mx-auto font-sans text-white drop-shadow-sm transition-all duration-500">
                      {HERO_SLIDES[currentSlide].title}
                    </h1>

                    <p className="text-zinc-200 text-xs sm:text-xs max-w-2xl mx-auto leading-relaxed drop-shadow-sm">
                      {HERO_SLIDES[currentSlide].subtitle}
                    </p>
                  </div>

                  {/* Slider action CTAs */}
                  <div className="flex flex-col sm:flex-row justify-center items-center gap-3 pt-3">
                    <button
                      onClick={() => {
                        setCurrentView('shop');
                      }}
                      className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500 text-white font-bold px-8 py-3.5 rounded-full text-xs tracking-wider uppercase transition-all shadow-md hover:scale-102 flex items-center justify-center gap-2 cursor-pointer"
                    >
                      {HERO_SLIDES[currentSlide].ctaPrimary}
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => {
                        if (currentSlide === 0) {
                          const element = document.getElementById('organic-audit-assistant');
                          if (element) {
                            element.scrollIntoView({ behavior: 'smooth' });
                          } else {
                            setCurrentView('shop');
                          }
                        } else if (currentSlide === 1) {
                          setCurrentView('blog');
                        } else {
                          const element = document.getElementById('organic-audit-assistant');
                          if (element) {
                            element.scrollIntoView({ behavior: 'smooth' });
                          } else {
                            setCurrentView('shop');
                          }
                        }
                      }}
                      className="w-full sm:w-auto bg-transparent border border-white/35 hover:bg-white/10 text-white font-bold px-8 py-3.5 rounded-full text-xs tracking-wider uppercase transition-colors text-center inline-block cursor-pointer"
                    >
                      {HERO_SLIDES[currentSlide].ctaSecondary}
                    </button>
                  </div>

                </div>

                {/* Slider Dot Indicators */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-2.5">
                  {HERO_SLIDES.map((_, sIdx) => (
                    <button
                      key={sIdx}
                      onClick={() => setCurrentSlide(sIdx)}
                      className={`h-1.5 rounded-full transition-all duration-300 ${sIdx === currentSlide ? 'w-8 bg-emerald-500' : 'w-2 bg-white/45 hover:bg-white'}`}
                      aria-label={`Go to slide ${sIdx + 1}`}
                    />
                  ))}
                </div>

              </section>

              {/* Multi-badge Trust Indicators */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 p-8 rounded-3xl shadow-sm shadow-slate-100/60 dark:shadow-none">
                  {[
                    { label: 'OMRI Certified', desc: '100% Organic Soil standards', icon: ShieldCheck },
                    { label: 'HEPA Odor Safe', desc: 'Eradicated organic vapor spores', icon: Award },
                    { label: 'EPA Landfill Diverted', desc: 'Offsets credited dynamically', icon: Activity },
                    { label: 'ESG Aligned', desc: 'Official compliance tracking certificates', icon: Sparkles }
                  ].map((badge, idx) => {
                    const BIcon = badge.icon;
                    return (
                      <div key={idx} className="flex items-center gap-3 text-left">
                        <div className="w-10 h-10 bg-emerald-50 dark:bg-emerald-950/40 rounded-full flex items-center justify-center text-emerald-600 flex-shrink-0 border border-emerald-100/60 dark:border-emerald-900/30">
                          <BIcon className="w-5 h-5 text-emerald-600 dark:text-emerald-450" />
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white leading-none">{badge.label}</h4>
                          <span className="text-[10px] text-slate-450 dark:text-zinc-500 mt-1.5 block leading-tight">{badge.desc}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Featured Products Showcases */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-slate-200 dark:border-zinc-900 pb-4">
                  <div>
                    <span className="text-xs uppercase font-extrabold text-emerald-600 tracking-wider">Store highlights</span>
                    <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white mt-1">Ecosystem Hardware Bestsellers</h2>
                  </div>

                  <button
                    onClick={() => setCurrentView('shop')}
                    className="text-xs text-emerald-600 dark:text-emerald-400 font-bold hover:underline flex items-center gap-1.5 cursor-pointer"
                  >
                    View global inventory ({products.length} systems)
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {products.slice(0, 3).map((p) => {
                    return (
                      <div
                        key={p.id}
                        className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm shadow-slate-100/80 dark:shadow-none flex flex-col justify-between group hover:shadow-md transition-shadow"
                      >
                        <img src={p.images[0]} alt={p.name} className="w-full aspect-video object-cover bg-slate-50 transition-transform duration-500 group-hover:scale-101" />
                        
                        <div className="p-6 space-y-3">
                          <div className="flex justify-between items-center text-[10px]">
                            <span className="uppercase font-bold text-emerald-600 tracking-wider">{p.category}</span>
                            <span className="font-bold text-slate-500">★ {p.rating}</span>
                          </div>

                          <h3 className="font-bold text-md text-slate-950 dark:text-white line-clamp-1">{p.name}</h3>
                          <p className="text-xs text-slate-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">{p.tagline}</p>

                          <div className="pt-3 border-t border-slate-100 dark:border-zinc-850 flex items-center justify-between">
                            <span className="font-mono text-emerald-600 dark:text-emerald-400 text-[11px] font-bold">-{p.carbonOffsetLbs} kg CO₂ / yr</span>
                            <span className="font-bold font-sans text-md text-slate-900 dark:text-white">R{p.price.toLocaleString()}</span>
                          </div>

                          <button
                            onClick={() => {
                              setSelectedProduct(p);
                              setCurrentView('detail');
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-zinc-805 dark:hover:bg-zinc-700 text-white font-semibold py-2.5 rounded-full text-xs mt-3 flex items-center justify-center gap-1.5 cursor-pointer transition-transform active:scale-98"
                          >
                            Analyze Specifications
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Dynamic Interactive Wizard (Audit Widget) */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <AiAuditWidget
                  onViewProduct={(prod) => {
                    setSelectedProduct(prod);
                    setCurrentView('detail');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </section>

              {/* Customer Testimonial Panel */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-zinc-900/30 rounded-3xl p-8 md:p-12 border border-slate-200 dark:border-zinc-900 transition-colors duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 space-y-4">
                    <span className="text-xs uppercase font-extrabold text-emerald-600 tracking-wider">Social accreditations</span>
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">What ESG Directors Say</h2>
                    <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
                      Over 12,000 households and some of California's leading organic restaurants route waste through certified EarthLoop systems annually.
                    </p>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {testimonialsData.map((t, idx) => (
                      <div key={idx} className="bg-white dark:bg-zinc-950 border border-slate-200/85 dark:border-zinc-900 p-6 rounded-2xl shadow-sm shadow-slate-100/60 dark:shadow-none flex flex-col justify-between">
                        <p className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed italic">
                          "{t.quote}"
                        </p>

                        <div className="flex items-center gap-3 pt-4 border-t border-slate-100 dark:border-zinc-900 mt-4">
                          <img src={t.avatar} alt={t.author} className="w-9 h-9 rounded-full object-cover bg-slate-50 flex-shrink-0" />
                          <div>
                            <h5 className="font-bold text-xs text-slate-900 dark:text-white">{t.author}</h5>
                            <span className="text-[10px] text-slate-450 dark:text-zinc-500 block">{t.role}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* FAQs Collapsing Drawers */}
              <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                <div className="text-center space-y-2">
                  <span className="text-xs uppercase font-extrabold text-emerald-600">Frequently Asked Inquiries</span>
                  <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white font-sans">Soil physics & Equipment logistics</h2>
                </div>

                <div className="bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-900 rounded-3xl p-8 shadow-sm shadow-slate-100/60 dark:shadow-none divide-y divide-slate-100 dark:divide-zinc-900">
                  {faqsData.map((faq, idx) => {
                    const isOpen = faqOpenIndex === idx;
                    return (
                      <div key={idx} className="py-4.5 first:pt-0 last:pb-0">
                        <button
                          onClick={() => setFaqOpenIndex(isOpen ? null : idx)}
                          className="w-full text-left flex justify-between items-center py-2 cursor-pointer font-semibold text-xs text-slate-800 hover:text-emerald-600 dark:text-zinc-200 dark:hover:text-emerald-400 transition-colors"
                        >
                          <span>{faq.q}</span>
                          <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-180 text-emerald-600' : ''}`} />
                        </button>

                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="overflow-hidden"
                            >
                              <p className="text-xs text-slate-500 dark:text-zinc-400 pt-2 pb-1 leading-relaxed">
                                {faq.a}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </section>

            </motion.div>
          )}

          {/* VIEW: CATALOGUE */}
          {currentView === 'shop' && (
            <motion.div
              key="shop-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ShopPage
                onViewProduct={(product) => {
                  setSelectedProduct(product);
                  setCurrentView('detail');
                }}
                onAddToCart={(product, quantity) => {
                  handleAddToCart(product, quantity);
                }}
                onToggleWishlist={handleToggleWishlist}
                wishlist={wishlist}
              />
            </motion.div>
          )}

          {/* VIEW: SPEC DETAIL */}
          {currentView === 'detail' && selectedProduct && (
            <motion.div
              key="detail-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ProductDetailPage
                product={selectedProduct}
                onBack={() => setCurrentView('shop')}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                wishlist={wishlist}
                onViewProduct={(p) => {
                  setSelectedProduct(p);
                  setCurrentView('detail');
                }}
              />
            </motion.div>
          )}

          {/* VIEW: CART DETAILS */}
          {currentView === 'cart' && (
            <motion.div
              key="cart-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <CartPage
                cart={cart}
                onUpdateQty={handleUpdateCartQty}
                onRemoveItem={handleRemoveCartItem}
                onCheckout={(discount, shipping, promoName) => {
                  handleCheckoutTransit(discount, shipping, promoName);
                }}
                onContinueShopping={() => setCurrentView('shop')}
              />
            </motion.div>
          )}

          {/* VIEW: CHECKOUT SCREEN */}
          {currentView === 'checkout' && (
            <motion.div
              key="checkout-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <CheckoutPage
                cart={cart}
                promoDiscount={promoDiscount}
                shippingCost={shippingCost}
                appliedPromoName={appliedPromoName}
                onOrderComplete={(orderData) => {
                  handleFinalOrderClearance(orderData);
                }}
                onBackToCart={() => setCurrentView('cart')}
              />
            </motion.div>
          )}

          {/* VIEW: BLOG SCIENCE articles list */}
          {currentView === 'blog' && (
            <motion.div
              key="blog-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <BlogPage
                onViewProduct={(p) => {
                  setSelectedProduct(p);
                  setCurrentView('detail');
                }}
              />
            </motion.div>
          )}

          {/* VIEW: USER REGISTRATION / LOGIN FORUM */}
          {currentView === 'auth' && (
            <motion.div
              key="auth-view"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="py-16 px-4 max-w-sm mx-auto font-sans"
            >
              <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-8 shadow-xl space-y-6">
                
                <div className="text-center space-y-1">
                  <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-extrabold mx-auto shadow">
                    <LogIn className="w-5 h-5 text-zinc-50" />
                  </div>
                  
                  <h2 className="text-xl font-bold tracking-tight text-zinc-950 dark:text-white pt-2">
                    {authMode === 'signin' ? 'Ecosystem Login Clearance' : authMode === 'signup' ? 'Claim Carbon Account' : 'Recover Access Codes'}
                  </h2>
                </div>

                {authSuccess && (
                  <div className="bg-emerald-50 border border-emerald-500/20 text-emerald-700 text-xs p-3 rounded-xl font-bold animate-pulse text-center">
                    {authSuccess}
                  </div>
                )}
                {authWarning && (
                  <div className="bg-red-50 border border-red-500/20 text-red-600 text-xs p-3 rounded-xl font-bold animate-pulse text-center">
                    {authWarning}
                  </div>
                )}

                <form onSubmit={handleAuthSubmit} className="space-y-4">
                  {authMode === 'signup' && (
                    <div>
                      <input
                        type="text"
                        required
                        value={authName}
                        onChange={(e) => setAuthName(e.target.value)}
                        placeholder="Coordinator Name"
                        className="w-full text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-white rounded-xl px-3 list-none py-3.5 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                  )}

                  <div>
                    <input
                      type="email"
                      required
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      placeholder="alex.rivera@sustainability.org"
                      className="w-full text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-950 dark:text-white rounded-xl px-3 list-none py-3.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 font-semibold"
                    />
                  </div>

                  {authMode !== 'forgot' && (
                    <div>
                      <input
                        type="password"
                        required
                        value={authPassword}
                        onChange={(e) => setAuthPassword(e.target.value)}
                        placeholder="••••••••••••"
                        className="w-full text-xs bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-zinc-950 dark:text-white rounded-xl px-3 list-none py-3.5 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 rounded-xl text-xs tracking-wider uppercase cursor-pointer"
                  >
                    {authMode === 'signin' ? 'Verify clearance' : authMode === 'signup' ? 'Establish Ledger Account' : 'Transmit access links'}
                  </button>
                </form>

                {/* Footer togglers */}
                <div className="flex justify-between text-[11px] text-zinc-500 pt-3 border-t border-zinc-150 dark:border-zinc-800">
                  {authMode === 'signin' ? (
                    <>
                      <button onClick={() => setAuthMode('signup')} className="hover:text-emerald-500 cursor-pointer">Register Code</button>
                      <button onClick={() => setAuthMode('forgot')} className="hover:text-emerald-500 cursor-pointer">Forgot passphrase?</button>
                    </>
                  ) : authMode === 'signup' ? (
                    <>
                      <button onClick={() => setAuthMode('signin')} className="hover:text-emerald-500 cursor-pointer">I have active clearance</button>
                    </>
                  ) : (
                    <button onClick={() => setAuthMode('signin')} className="hover:text-emerald-500 cursor-pointer">Return of log-in portals</button>
                  )}
                </div>

              </div>
            </motion.div>
          )}

          {/* VIEW: DASHBOARD PORTAL */}
          {currentView === 'dashboard' && (
            <motion.div
              key="dashboard-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <DashboardPage
                orders={orders}
                wishlist={wishlist}
                onRemoveWishlistItem={handleRemoveWishlistItem}
                onAddToCart={handleAddToCart}
                currentUser={currentUser}
                onViewProduct={(p) => {
                  setSelectedProduct(p);
                  setCurrentView('detail');
                }}
              />
            </motion.div>
          )}

          {/* VIEW: ADMINISTRATIVE STATION */}
          {currentView === 'admin' && (
            <motion.div
              key="admin-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AdminDashboard
                orders={orders}
                onUpdateOrderStatus={handleUpdateOrderStatus}
                products={products}
                onAddProduct={handleRegisterProduct}
                onDeleteProduct={handleDeleteProduct}
              />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Structured Footer element */}
      <Footer />

    </div>
  );
}
