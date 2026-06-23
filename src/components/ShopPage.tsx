/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ChevronDown, Check, ArrowUpDown, Filter, Sparkles, Heart, HelpCircle, Eye, ShoppingCart } from 'lucide-react';
import { Product } from '../types';
import { productsData } from '../data';

interface ShopPageProps {
  onViewProduct: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onToggleWishlist: (product: Product) => void;
  wishlist: string[];
}

export function ShopPage({
  onViewProduct,
  onAddToCart,
  onToggleWishlist,
  wishlist
}: ShopPageProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const categories = [
    { key: 'all', label: 'All Ecosystem Solutions' },
    { key: 'digesters', label: 'Smart Digesters' },
    { key: 'compost', label: 'Compost Aeration' },
    { key: 'bins', label: 'Collection Systems' },
    { key: 'consulting', label: 'Liaison & Consulting' },
  ];

  // Filtering + Sorting memo
  const filteredProducts = useMemo(() => {
    let result = [...productsData];

    // Filter by keyword criteria
    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.tagline.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term)
      );
    }

    // Filter by category criteria
    if (selectedCategory !== 'all') {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Sorting algorithm
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'impact') {
      result.sort((a, b) => b.carbonOffsetLbs - a.carbonOffsetLbs);
    }

    return result;
  }, [searchTerm, selectedCategory, sortBy]);

  // Page split math
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const handleCategorySelect = (categoryKey: string) => {
    setSelectedCategory(categoryKey);
    setCurrentPage(1);
  };

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans">
      
      {/* Upper header section */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-600 dark:text-emerald-400">
          The EarthLoop Warehouse
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white mt-2">
          Industrial Grade Recycling Hardware & Support
        </h1>
        <p className="text-slate-500 dark:text-zinc-400 mt-4 leading-relaxed">
          Premium engineered tools allowing homes, cafes, and hotels to process organic waste efficiently on premises. All products qualify for verified carbon credits calculations.
        </p>
      </div>

      {/* Search and Filters Hub */}
      <div className="bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-900 rounded-3xl p-6 shadow-sm shadow-slate-100/60 dark:shadow-none mb-8 transition-colors duration-300">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          
          {/* Keyword search input */}
          <div className="relative w-full lg:max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-4 top-4" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search digesters, carbon inoculants..."
              className="w-full text-xs bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-white rounded-full pl-11 pr-5 py-3.5 focus:outline-none focus:ring-1 focus:ring-emerald-500 transition-all placeholder:text-slate-400"
            />
          </div>

          {/* Sorter Selector & Quick Action info */}
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto justify-end">
            <div className="flex items-center gap-2 border border-slate-200 dark:border-zinc-800 rounded-full px-4 py-2.5 bg-slate-50 dark:bg-zinc-900">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs font-bold text-slate-700 dark:text-zinc-300 focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured Systems</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Popularity (Rating)</option>
                <option value="impact">Carbon Offset Potential</option>
              </select>
            </div>
            
            <div className="text-xs text-slate-500 flex items-center justify-center bg-slate-100 dark:bg-zinc-900 rounded-full px-4 py-2.5 font-medium">
              <span>Showing <b>{filteredProducts.length}</b> matches</span>
            </div>
          </div>

        </div>

        {/* Tab-like horizontal categories bar */}
        <div className="flex flex-wrap gap-2 mt-6 border-t border-slate-100 dark:border-zinc-900 pt-5">
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => handleCategorySelect(c.key)}
              className={`px-4 py-2 border rounded-full text-xs font-semibold cursor-pointer transition-all ${
                selectedCategory === c.key
                  ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 ring-1 ring-emerald-500'
                  : 'border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 hover:border-slate-300 dark:hover:border-zinc-700 bg-transparent'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid Section */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={selectedCategory + sortBy + searchTerm + currentPage}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {paginatedProducts.length > 0 ? (
            paginatedProducts.map((p) => {
              const isWished = wishlist.includes(p.id);
              return (
                <div
                  key={p.id}
                  className="bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-900 rounded-3xl overflow-hidden shadow-sm shadow-slate-100/60 dark:shadow-none hover:shadow-md transition-shadow duration-300 flex flex-col justify-between group"
                >
                  {/* Card Thumbnail Area with tags */}
                  <div className="relative aspect-video overflow-hidden bg-slate-50">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-101"
                    />
                    
                    {/* Dark overlay with interactive quick explore eyeball */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <button
                        onClick={() => onViewProduct(p)}
                        className="bg-white text-slate-900 px-4 py-2 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-md transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 pointer-events-auto cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        Quick View
                      </button>
                    </div>
 
                    {/* Stock Badges overlay */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      <span className={`px-2.5 py-1 text-[9px] uppercase font-bold text-white rounded-full tracking-wider shadow-sm ${
                        p.status === 'In Stock'
                          ? 'bg-emerald-600/90'
                          : p.status === 'Low Stock'
                          ? 'bg-amber-600/95'
                          : 'bg-indigo-650/95'
                      }`}>
                        {p.status}
                      </span>
                    </div>
 
                    {/* Heart wishlist toggle overlay */}
                    <button
                      onClick={() => onToggleWishlist(p)}
                      className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/95 dark:bg-zinc-905/95 hover:bg-slate-50 dark:hover:bg-zinc-800 hover:scale-105 shadow-sm flex items-center justify-center transition-all cursor-pointer"
                    >
                      <Heart className={`w-3.5 h-3.5 ${isWished ? 'fill-rose-500 text-rose-500' : 'text-slate-400 hover:text-rose-500'}`} />
                    </button>
                  </div>
 
                  {/* Product Specification content */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-600 dark:text-emerald-400">
                          {p.category}
                        </span>
                        
                        {/* Rating row */}
                        <div className="flex items-center gap-1 text-xs">
                          <span className="text-amber-500 font-bold font-sans">★</span>
                          <span className="text-slate-700 dark:text-zinc-300 font-bold">{p.rating}</span>
                          <span className="text-slate-400 text-[10px]">({p.reviewCount})</span>
                        </div>
                      </div>
 
                      <h4 
                        onClick={() => onViewProduct(p)}
                        className="text-md font-bold text-slate-900 dark:text-white mt-1 hover:text-emerald-600 cursor-pointer line-clamp-1 font-sans"
                      >
                        {p.name}
                      </h4>
                      
                      <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                        {p.tagline}
                      </p>
                    </div>
 
                    {/* Key features of product listed nicely */}
                    <ul className="text-[11px] text-slate-500 dark:text-zinc-400 space-y-1">
                      {p.features.slice(0, 2).map((feat, idx) => (
                        <li key={idx} className="flex items-center gap-1 truncate text-left">
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold font-mono">✓</span>
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
 
                    {/* Bottom action rows (price & Add-to-cartcta) */}
                    <div className="border-t border-slate-100 dark:border-zinc-900 pt-3 mt-2 flex items-center justify-between">
                      <div>
                        <span className="text-[9px] uppercase text-slate-400 block font-semibold leading-none tracking-wider">
                          Net Offset Potential
                        </span>
                        <span className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400">
                          -{p.carbonOffsetLbs} kg CO₂ / yr
                        </span>
                      </div>
 
                      <div className="text-right">
                        <span className="text-lg font-bold text-slate-900 dark:text-white block font-sans">
                          R{p.price.toLocaleString()}
                        </span>
                      </div>
                    </div>
 
                    <div className="grid grid-cols-5 gap-2 pt-1">
                      <button
                        onClick={() => onViewProduct(p)}
                        className="col-span-2 text-xs border border-slate-200 hover:border-slate-350 dark:border-zinc-800 dark:hover:border-zinc-700 text-slate-600 dark:text-zinc-300 py-2.5 rounded-full transition-colors cursor-pointer text-center font-bold"
                      >
                        Specs
                      </button>
                      <button
                        onClick={() => onAddToCart(p, 1)}
                        className="col-span-3 text-xs bg-slate-900 hover:bg-slate-800 dark:bg-zinc-100 dark:hover:bg-amber-50 dark:text-slate-900 text-white rounded-full flex items-center justify-center gap-1.5 cursor-pointer font-bold whitespace-nowrap transition-transform active:scale-95 duration-100"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        Add
                      </button>
                    </div>
 
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full py-16 text-center">
              <span className="text-3xl">🧩</span>
              <h5 className="font-bold text-zinc-805 mt-2 dark:text-white">No items found</h5>
              <p className="text-xs text-zinc-400 mt-1 max-w-sm mx-auto">
                No EcoLoop apparatus matches your active filtering criteria. Clear search or try resetting category filters.
              </p>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
                className="mt-4 bg-zinc-900 text-white px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer"
              >
                Reset Catalog Filters
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Pagination control card footers */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center space-x-2 mt-12 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200/50 dark:border-zinc-800 px-4 py-3 rounded-2xl w-fit mx-auto">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-3.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50 transition-colors cursor-pointer"
          >
            Prev
          </button>
          
          {Array.from({ length: totalPages }).map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentPage(idx + 1)}
              className={`w-8 h-8 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                currentPage === idx + 1
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white dark:bg-zinc-850 hover:bg-zinc-100 text-zinc-700 dark:text-zinc-300'
              }`}
            >
              {idx + 1}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-3.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 disabled:opacity-50 transition-colors cursor-pointer"
          >
            Next
          </button>
        </div>
      )}

    </div>
  );
}
