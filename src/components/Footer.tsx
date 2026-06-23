/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Leaf, Mail, Check, ShieldCheck, HelpCircle, FileSpreadsheet, Send } from 'lucide-react';

export function Footer() {
  const [emailInput, setEmailInput] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) return;
    setIsSubscribed(true);
    setEmailInput('');
  };

  return (
    <footer className="bg-white dark:bg-zinc-950 border-t border-slate-200 dark:border-zinc-900 text-slate-500 dark:text-zinc-400 font-sans mt-auto transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        
        {/* Main Grid Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-slate-200 dark:border-zinc-900">
          
          {/* Logo Brand Statement Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-slate-900 dark:text-white">
              <div className="w-8 h-8 bg-emerald-600 dark:bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
                <div className="w-3.5 h-3.5 border-2 border-white rounded-xs rotate-45"></div>
              </div>
              <span className="font-bold text-md tracking-tight text-slate-800 dark:text-white">EARTHLOOP</span>
            </div>
            
            <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed max-w-sm">
              We design and manufacture premium equipment designed to recycle dining room and kitchen scraps into vital topsoils and fertilizers, protecting local environments from municipal landfill toxic gas emissions.
            </p>

            {/* Certifications Row */}
            <div className="flex flex-wrap gap-2 pt-2">
              <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 px-2.5 py-1 rounded-full text-[10px] text-slate-600 dark:text-zinc-300 font-mono font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>100% OMRI Organic</span>
              </div>
              <div className="flex items-center gap-1.5 bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 px-2.5 py-1 rounded-full text-[10px] text-slate-600 dark:text-zinc-300 font-mono font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>HEPA Odor Rated</span>
              </div>
            </div>
          </div>

          {/* Links Column */}
          <div className="md:col-span-3 grid grid-cols-2 gap-4">
            <div>
              <h5 className="text-xs uppercase font-bold tracking-wider text-slate-900 dark:text-zinc-300 mb-4">
                Ecosystem
              </h5>
              <ul className="space-y-2 text-xs">
                <li><a href="#organic-audit-assistant" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors">Waste Impact Audit</a></li>
                <li><span className="cursor-not-allowed opacity-50">Local Garbage Drops</span></li>
                <li><span className="cursor-not-allowed opacity-50">Logistics Portal</span></li>
                <li><span className="cursor-not-allowed opacity-50">B2B Carbon Registry</span></li>
              </ul>
            </div>

            <div>
              <h5 className="text-xs uppercase font-bold tracking-wider text-slate-900 dark:text-zinc-300 mb-4">
                Support
              </h5>
              <ul className="space-y-2 text-xs">
                <li><span className="cursor-not-allowed opacity-50">Help Desk</span></li>
                <li><span className="cursor-not-allowed opacity-50">Warranty Claim</span></li>
                <li><span className="cursor-not-allowed opacity-50">API Webhooks</span></li>
                <li><span className="cursor-not-allowed opacity-50">Shipping Policies</span></li>
              </ul>
            </div>
          </div>

          {/* Newsletter Box Column */}
          <div className="md:col-span-4 space-y-4">
            <h5 className="text-xs uppercase font-bold tracking-wider text-slate-900 dark:text-zinc-300">
              Join EarthLoop Circles
            </h5>
            <p className="text-xs text-slate-500 dark:text-zinc-400 leading-relaxed">
              Receive advanced microbiological compost reports, product availability alerts, and 20% off your initial accessory checkout order.
            </p>

            {isSubscribed ? (
              <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-500/20 rounded-2xl p-4 flex gap-3 text-emerald-800 dark:text-emerald-450 animate-fadeIn">
                <Check className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <div>
                  <h6 className="text-xs font-bold text-slate-900 dark:text-white">Subscription Active!</h6>
                  <p className="text-[10px] text-emerald-700 dark:text-emerald-400 mt-1">
                    Check your inbox for code <span className="font-mono font-bold text-emerald-800 bg-emerald-100 dark:text-white dark:bg-emerald-900/40 px-1 py-0.5 rounded">ECOCIRCLES</span> (20% off accessories).
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex gap-2">
                <div className="relative flex-1">
                  <Mail className="w-4 h-4 text-slate-450 absolute left-3 top-3.5" />
                  <input
                    type="email"
                    required
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Enter email address"
                    className="w-full text-xs bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-white rounded-full pl-9 pr-4 py-3 focus:outline-none focus:ring-1 focus:ring-emerald-500 placeholder-slate-400"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 rounded-full flex items-center justify-center transition-colors font-semibold text-xs cursor-pointer shadow-sm active:scale-95 duration-150"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Footer Bottom copyright and developer export options */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-[11px] text-slate-400 dark:text-zinc-550 font-medium">
          <p>© 2026 EarthLoop Systems, Inc. All rights reserved.</p>
          <div className="flex items-center space-x-4 mt-4 sm:mt-0 font-mono text-[10px]">
            <span>APPLET ID: c8c929b4-b40d-434d-af68-75743d511a07</span>
            <span className="text-slate-200 dark:text-zinc-800">|</span>
            <span>VITE & TAILWIND 4</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
