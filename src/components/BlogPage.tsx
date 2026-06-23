/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, BookOpen, Clock, Calendar, Bookmark, ShieldAlert, Sparkles, User, UserCheck } from 'lucide-react';
import { BlogPost, Product } from '../types';
import { blogPostsData, productsData } from '../data';

interface BlogPageProps {
  onViewProduct: (product: Product) => void;
}

export function BlogPage({ onViewProduct }: BlogPageProps) {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const bestsellers = useMemo(() => {
    return productsData.slice(0, 2);
  }, []);

  return (
    <div className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto font-sans">
      
      <AnimatePresence mode="wait">
        {!activePost ? (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-8"
          >
            {/* Header info */}
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs uppercase font-extrabold tracking-widest text-emerald-600 dark:text-emerald-400">
                The Soil Science Logs
              </span>
              <h1 className="text-4xl font-extrabold tracking-tight text-zinc-950 dark:text-white mt-1">
                Ecosystem Research & Biome Reports
              </h1>
              <p className="text-zinc-500 dark:text-zinc-400 text-xs mt-3 leading-relaxed">
                Unlock high organic yields and maximize ESG operations logs with audited advice from our micro-biology advisors and compliance officers.
              </p>
            </div>

            {/* Grid listings of posts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {blogPostsData.map((post) => (
                <div
                  key={post.id}
                  onClick={() => setActivePost(post)}
                  className="bg-white dark:bg-zinc-900 border border-zinc-200/60 dark:border-zinc-800 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div className="relative aspect-video overflow-hidden bg-zinc-100">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    />
                    <span className="absolute top-4 left-4 bg-zinc-90 w-fit text-white px-2.5 py-1 rounded text-[10px] font-mono tracking-wider bg-black/60 backdrop-blur-sm">
                      {post.category}
                    </span>
                  </div>

                  <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 text-[10px] text-zinc-400">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" />
                          {post.date}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {post.readTime}
                        </span>
                      </div>

                      <h3 className="text-lg font-extrabold text-zinc-950 dark:text-white mt-2 group-hover:text-emerald-500 transition-colors leading-snug line-clamp-1">
                        {post.title}
                      </h3>

                      <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 leading-relaxed line-clamp-2">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="border-t border-zinc-100 dark:border-zinc-800 pt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img src={post.author.avatar} alt={post.author.name} className="w-8 h-8 rounded-full object-cover bg-zinc-100" />
                        <div>
                          <span className="text-[10px] font-bold text-zinc-900 dark:text-zinc-200 block">{post.author.name}</span>
                          <span className="text-[9px] text-zinc-400 block leading-none">{post.author.role}</span>
                        </div>
                      </div>

                      <span className="text-emerald-600 dark:text-emerald-400 text-xs font-semibold flex items-center gap-1 group-hover:translate-x-1.5 transition-transform">
                        Read masterclass →
                      </span>
                    </div>

                  </div>
                </div>
              ))}
            </div>

          </motion.div>
        ) : (
          <motion.div
            key="read"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto"
          >
            {/* Left reading post index */}
            <div className="lg:col-span-8 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
              
              <button
                onClick={() => setActivePost(null)}
                className="flex items-center gap-1 text-xs text-zinc-400 hover:text-emerald-600 font-semibold cursor-pointer"
              >
                ← Back to report archives
              </button>

              <div className="flex items-center gap-3 text-[10px] text-zinc-400">
                <span className="bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 px-2.5 py-1 text-[10px] uppercase font-bold rounded-md">
                  {activePost.category}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {activePost.date}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {activePost.readTime}
                </span>
              </div>

              <h1 className="text-3xl font-extrabold text-zinc-950 dark:text-white leading-tight tracking-tight">
                {activePost.title}
              </h1>

              <div className="relative aspect-video rounded-2xl overflow-hidden bg-zinc-100 border border-zinc-200 dark:border-zinc-850">
                <img src={activePost.image} alt={activePost.title} className="w-full h-full object-cover" />
              </div>

              {/* Author bio row */}
              <div className="flex items-center gap-3 bg-zinc-50 dark:bg-zinc-800/40 p-4 rounded-xl border border-zinc-150 dark:border-zinc-800">
                <img src={activePost.author.avatar} alt={activePost.author.name} className="w-12 h-12 rounded-full object-cover bg-zinc-100" />
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-zinc-900 dark:text-white">{activePost.author.name}</span>
                    <span className="text-[10px] bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded font-mono font-bold flex items-center gap-0.5">
                      <UserCheck className="w-3 h-3" /> VERIFIED SCIENTIST
                    </span>
                  </div>
                  <p className="text-[10px] text-zinc-400 mt-0.5 leading-tight">{activePost.author.role} • SME Micro-Biology Council adviser</p>
                </div>
              </div>

              {/* Article text body containing premium HTML layout */}
              <div className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed font-sans space-y-4 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                {activePost.content.split('\n\n').map((para, idx) => {
                  if (para.startsWith('## ')) {
                    return (
                      <h4 key={idx} className="text-lg font-bold text-zinc-950 dark:text-white pt-3 tracking-tight">
                        {para.replace('## ', '')}
                      </h4>
                    );
                  }
                  if (para.startsWith('- ')) {
                    return (
                      <ul key={idx} className="space-y-1.5 list-disc pl-5 text-xs text-zinc-650 dark:text-zinc-300">
                        {para.split('\n').map((li, liIdx) => (
                          <li key={liIdx}>{li.replace('- ', '')}</li>
                        ))}
                      </ul>
                    );
                  }
                  return (
                    <p key={idx} className="leading-relaxed">
                      {para}
                    </p>
                  );
                })}
              </div>

              {/* Tags listed at footer */}
              <div className="flex flex-wrap gap-1.5 pt-6 border-t border-zinc-100 dark:border-zinc-850">
                {activePost.tags.map((tg) => (
                  <span key={tg} className="text-[10px] bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 rounded-md px-2.5 py-1 font-semibold">
                    #{tg}
                  </span>
                ))}
              </div>

            </div>

            {/* Right sidebar promoting products */}
            <div className="lg:col-span-4 space-y-6">
              
              <div className="bg-emerald-600 text-white rounded-3xl p-6 relative overflow-hidden shadow-lg space-y-4">
                <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                  <Sparkles className="w-24 h-24 text-white" />
                </div>

                <span className="text-[10px] uppercase font-bold tracking-widest text-emerald-100 font-mono">Conversion matching</span>
                <h4 className="text-lg font-bold leading-snug">Put scientific organic theory to work today.</h4>
                <p className="text-xs text-emerald-100 leading-relaxed font-medium">
                  Eliminate manual carbon compost ratio estimation. Our smart computer controlled indoor digester runs automated cycles to optimize organic output instantly.
                </p>

                <button
                  onClick={() => onViewProduct(productsData[0])}
                  className="w-full bg-white text-zinc-950 hover:bg-emerald-50 text-xs font-bold py-3 rounded-xl shadow-md transition-all cursor-pointer text-center"
                >
                  Explore Bio-Loop Smart Digester
                </button>
              </div>

              {/* Bestselling items box */}
              <div className="border border-zinc-200 dark:border-zinc-800 rounded-3xl p-5 bg-white dark:bg-zinc-900 space-y-4">
                <h5 className="text-[10px] uppercase font-extrabold tracking-wider text-zinc-450">Bestselling Hardware Systems</h5>
                
                {bestsellers.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => onViewProduct(item)}
                    className="flex items-center gap-3 cursor-pointer group hover:opacity-80 border-b border-zinc-100 last:border-b-0 pb-3"
                  >
                    <img src={item.images[0]} alt={item.name} className="w-12 h-12 rounded-lg object-cover bg-zinc-150" />
                    <div>
                      <h6 className="font-bold text-xs text-zinc-900 dark:text-white line-clamp-1 group-hover:text-emerald-500">{item.name}</h6>
                      <span className="text-[10px] text-zinc-400 font-mono">R{item.price.toLocaleString()} • -{item.carbonOffsetLbs} kg/yr</span>
                    </div>
                  </div>
                ))}
              </div>

            </div>

          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
