/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sun, Moon, ShoppingCart, User, LayoutDashboard, Shield, Leaf, Menu, X, Heart } from 'lucide-react';
import { Product } from '../types';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  cartCount: number;
  wishlistCount: number;
  currentUser: { email: string; name: string; isAdmin: boolean } | null;
  onLogout: () => void;
}

export function Navbar({
  currentView,
  setCurrentView,
  darkMode,
  setDarkMode,
  cartCount,
  wishlistCount,
  currentUser,
  onLogout
}: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { key: 'home', label: 'Ecosystem' },
    { key: 'shop', label: 'Equipment & Services' },
    { key: 'blog', label: 'Soil Science' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md border-b border-slate-200 dark:border-zinc-900 transition-colors duration-300 shadow-sm shadow-slate-100/50 dark:shadow-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Section */}
          <div 
            onClick={() => { setCurrentView('home'); setIsMobileMenuOpen(false); }}
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-8 h-8 bg-emerald-600 dark:bg-emerald-500 rounded-full flex items-center justify-center text-white font-bold transition-transform group-hover:scale-105">
              <div className="w-3.5 h-3.5 border-2 border-white rounded-xs rotate-45"></div>
            </div>
            <div>
              <span className="font-sans font-bold text-lg tracking-tight text-slate-800 dark:text-white block leading-none">
                EARTHLOOP
              </span>
              <span className="text-[9px] uppercase font-mono tracking-widest text-emerald-600 dark:text-emerald-400 font-extrabold mt-0.5 block leading-none">
                MINIMALISM
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 font-sans font-medium text-sm">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => setCurrentView(item.key)}
                className={`transition-all pb-1 duration-200 pointer-events-auto cursor-pointer ${
                  currentView === item.key
                    ? 'text-emerald-600 dark:text-emerald-400 font-semibold border-b-2 border-emerald-600 dark:border-emerald-400'
                    : 'text-slate-500 dark:text-zinc-400 hover:text-slate-800 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Action Widgets */}
          <div className="hidden md:flex items-center space-x-3">
            
            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 border border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-900 rounded-full text-slate-500 dark:text-zinc-400 transition-colors pointer-events-auto cursor-pointer"
              title="Toggle Contrast"
              id="theme-toggler"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-600" />}
            </button>

            {/* Wishlist Icon link */}
            <button
              onClick={() => setCurrentView('dashboard')}
              className="p-2 border border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-900 rounded-full text-slate-500 dark:text-zinc-400 transition-colors relative cursor-pointer"
            >
              <Heart className="w-4 h-4" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-rose-500 text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Shopping Cart button */}
            <button
              onClick={() => setCurrentView('cart')}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-zinc-50 dark:hover:bg-zinc-200 text-white dark:text-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-full text-xs font-semibold flex items-center gap-2 hover:shadow-md transition-all cursor-pointer relative"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>Cart</span>
              {cartCount > 0 ? (
                <span className="bg-emerald-600 dark:bg-emerald-500 text-white text-[9px] px-1.5 py-0.5 rounded-full font-bold ml-0.5">
                  {cartCount}
                </span>
              ) : (
                <span className="text-slate-400 dark:text-zinc-500 ml-0.5">0</span>
              )}
            </button>

            {/* Admin toggle shortcut, helpful for demonstrating the Admin views */}
            <button
              onClick={() => setCurrentView('admin')}
              className={`px-3.5 py-2 border rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all ${
                currentView === 'admin'
                  ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-650 dark:text-emerald-400'
                  : 'border-slate-200 dark:border-zinc-800 hover:bg-slate-50 dark:hover:bg-zinc-900 text-slate-600 dark:text-zinc-400'
              }`}
              title="Admin Terminal"
            >
              <Shield className="w-3.5 h-3.5" />
              <span>Console</span>
            </button>

            {/* User Session Profile widget */}
            {currentUser ? (
              <div className="flex items-center gap-2 border-l border-slate-200 dark:border-zinc-800 pl-3">
                <button
                  onClick={() => setCurrentView('dashboard')}
                  className="flex items-center gap-1.5 p-1 text-slate-700 dark:text-zinc-300 hover:text-emerald-650 dark:hover:text-emerald-400 cursor-pointer"
                >
                  <User className="w-3.5 h-3.5" />
                  <span className="text-xs font-bold font-sans max-w-[80px] truncate">{currentUser.name}</span>
                </button>
                <button
                  onClick={onLogout}
                  className="text-[10px] text-slate-400 hover:text-red-500 cursor-pointer"
                >
                  Exit
                </button>
              </div>
            ) : (
              <button
                onClick={() => setCurrentView('auth')}
                className="px-3.5 py-2 hover:bg-slate-50 dark:hover:bg-zinc-900 border border-transparent hover:border-slate-200 dark:hover:border-zinc-805 text-xs text-slate-700 dark:text-zinc-300 font-bold rounded-full flex items-center gap-1.5 cursor-pointer"
              >
                <User className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            )}

          </div>

          {/* Quick Mobile Menu Hamburger */}
          <div className="flex items-center space-x-2 md:hidden">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 text-zinc-500 rounded-xl"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-zinc-700" />}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 rounded-xl text-zinc-500 dark:text-zinc-400 cursor-pointer"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Sliding Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-4 pt-2 pb-6 space-y-3 shadow-lg">
          <nav className="flex flex-col space-y-2">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => {
                  setCurrentView(item.key);
                  setIsMobileMenuOpen(false);
                }}
                className={`py-2 text-left font-sans text-sm font-semibold border-b border-zinc-100 dark:border-zinc-900 ${
                  currentView === item.key ? 'text-emerald-600 dark:text-emerald-400' : 'text-zinc-600 dark:text-zinc-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="grid grid-cols-2 gap-2 pt-2">
            <button
              onClick={() => {
                setCurrentView('cart');
                setIsMobileMenuOpen(false);
              }}
              className="px-4 py-2.5 bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900 text-xs font-semibold rounded-xl flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-4 h-4" />
              <span>Cart ({cartCount})</span>
            </button>

            <button
              onClick={() => {
                setCurrentView('admin');
                setIsMobileMenuOpen(false);
              }}
              className="px-4 py-2.5 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 text-zinc-800 dark:text-zinc-200"
            >
              <Shield className="w-4 h-4" />
              <span>Admin Console</span>
            </button>
          </div>

          <div className="pt-2 border-t border-zinc-100 dark:border-zinc-900">
            {currentUser ? (
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-bold text-zinc-800 dark:text-white">{currentUser.name}</p>
                  <p className="text-[10px] text-zinc-400">{currentUser.email}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setCurrentView('dashboard');
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-xs text-emerald-500 font-semibold"
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={() => {
                      onLogout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-xs text-red-500"
                  >
                    Log out
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => {
                  setCurrentView('auth');
                  setIsMobileMenuOpen(false);
                }}
                className="w-full py-2.5 border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-xs text-zinc-800 dark:text-zinc-200 font-bold rounded-xl flex items-center justify-center gap-1.5"
              >
                <User className="w-4 h-4" />
                <span>Sign In or Register</span>
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
