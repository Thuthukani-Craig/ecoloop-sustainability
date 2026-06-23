/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Trash2, Home, Check, Send, MessageCircle, X, HelpCircle, User, Bot, RefreshCw } from 'lucide-react';
import { Product } from '../types';
import { productsData } from '../data';

interface AiAuditWidgetProps {
  onViewProduct: (product: Product) => void;
}

export function AiAuditWidget({ onViewProduct }: AiAuditWidgetProps) {
  // Audit Assistant State
  const [wasteLbs, setWasteLbs] = useState<number>(15);
  const [household, setHousehold] = useState<'apartment' | 'suburban' | 'commercial'>('suburban');
  const [wasteType, setWasteType] = useState<string>('mixed');
  const [isCalculating, setIsCalculating] = useState<boolean>(false);
  const [auditResult, setAuditResult] = useState<{
    recommendedProduct: Product;
    yearlyOffsetLbs: number;
    financialSavings: number;
    organicRank: string;
    description: string;
  } | null>(null);

  // Live Chat Widget State
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<{ id: string; sender: 'user' | 'ai'; text: string; date: string }[]>([
    {
      id: 'm1',
      sender: 'ai',
      text: "Hello! I'm EcoLoop's Assistant. I can help resolve composting odors, soil balance questions, or help select the ideal service. Ask me anything!",
      date: '22:51'
    }
  ]);
  const [inputText, setInputText] = useState<string>('');
  const [isAiTyping, setIsAiTyping] = useState<boolean>(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatMessages, isAiTyping]);

  const handleAuditCalculate = () => {
    setIsCalculating(true);
    setTimeout(() => {
      // Direct logical calculation matching best product
      let match: Product = productsData[0]; // Bio-loop raw default

      if (household === 'apartment') {
        if (wasteLbs < 10) {
          // Bins or small digester
          match = productsData.find(p => p.id === 'eco-digester-001') || productsData[0];
        } else {
          match = productsData.find(p => p.id === 'eco-digester-001') || productsData[0];
        }
      } else if (household === 'suburban') {
        if (wasteLbs > 20) {
          match = productsData.find(p => p.id === 'aero-bin-002') || productsData[1];
        } else {
          match = productsData.find(p => p.id === 'eco-digester-001') || productsData[0];
        }
      } else if (household === 'commercial') {
        match = productsData.find(p => p.id === 'consulting-006') || productsData[5];
      }

      // Proximity factors
      const calculatedOffset = Math.round(wasteLbs * 20.8 * (household === 'commercial' ? 1.5 : 1.1));
      const calculatedSavings = Math.round(wasteLbs * 82 * 12);
      
      let badge = 'Sustainably Neutral';
      let desc = '';
      if (wasteLbs > 35) {
        badge = 'Eco-Warrior Candidate';
        desc = `Your household produces substantial food waste. We strongly advise a high-capacity hot composter or custom commercial audit to divert massive landfill methane.`;
      } else if (wasteLbs > 12) {
        badge = 'Efficient Environmentalist';
        desc = `Excellent profile for high-speed indoor digestion. Bio-Loop will speed integration and eliminate daily kitchen bin hassles.`;
      } else {
        badge = 'Slight Footprint Contributor';
        desc = `Small, convenient waste volume. Our odor-lock bins or compact digester would be a comfortable fit for your lifestyle.`;
      }

      setAuditResult({
        recommendedProduct: match,
        yearlyOffsetLbs: calculatedOffset,
        financialSavings: calculatedSavings,
        organicRank: badge,
        description: desc,
      });
      setIsCalculating(false);
    }, 1200);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg = inputText;
    const newMsg = {
      id: `m-${Date.now()}`,
      sender: 'user' as const,
      text: userMsg,
      date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, newMsg]);
    setInputText('');
    setIsAiTyping(true);

    // Simulated AI response based on local search
    setTimeout(() => {
      let aiResponseText = "That's a great question. For specific soil formulas, we recommend a 30:1 Carbon (Browns) to Nitrogen (Greens) ratio. Would you like to read our comprehensive masterclass article?";
      
      const lowerMatch = userMsg.toLowerCase();
      if (lowerMatch.includes('smell') || lowerMatch.includes('odor') || lowerMatch.includes('stink')) {
        aiResponseText = "Compost odors usually mean there is too much nitrogen (wet food scraps). Just mix in carbon-rich 'Browns' like dry leaves, shredded cardboard, or run a fast dry cycle on the Bio-Loop Smart Digester to balance it.";
      } else if (lowerMatch.includes('capacity') || lowerMatch.includes('size') || lowerMatch.includes('which one')) {
        aiResponseText = "For apartments or standard custom countertops, the Bio-Loop Pro is unmatched. For suburban gardens with grass clipping integration, our Terra-Aero Hot Composter dual-chamber barrel is ideal.";
      } else if (lowerMatch.includes('price') || lowerMatch.includes('cost') || lowerMatch.includes('cheap')) {
        aiResponseText = "Our accessory entries start at R499 (Myco-Boost Inoculant) and R1,350 (Odor-Lock Bins). Our premier electronic zero-waste kitchen incinerators cost R8,999, and are eligible for flexible financing at checkout.";
      } else if (lowerMatch.includes('hello') || lowerMatch.includes('hi') || lowerMatch.includes('hey')) {
        aiResponseText = "Hello! I am ready to resolve any questions. Ask me about our smart digesters, curbside pick-up accessories, or soil physics!";
      }

      setChatMessages(prev => [
        ...prev,
        {
          id: `m-ai-${Date.now()}`,
          sender: 'ai',
          text: aiResponseText,
          date: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      setIsAiTyping(false);
    }, 1500);
  };

  return (
    <>
      {/* 1. Eco-Waste Audit Tool (To be highlighted on Home / Product pages) */}
      <div id="organic-audit-assistant" className="bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-900 rounded-3xl p-6 md:p-8 shadow-sm shadow-slate-100/60 dark:shadow-none relative overflow-hidden transition-colors duration-300">
        <div className="absolute top-0 right-0 p-8 opacity-[0.03] pointer-events-none">
          <Sparkles className="w-32 h-32 text-emerald-600" />
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <span className="px-3 py-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-750 dark:text-emerald-400 text-xs font-bold uppercase tracking-widest rounded-full border border-emerald-100/40 dark:border-emerald-900/30">
              Intelligence System
            </span>
            <h3 className="text-2xl font-bold font-sans text-slate-900 dark:text-white mt-3">
              Eco-Waste Impact Audit Assistant
            </h3>
            <p className="text-xs text-slate-500 dark:text-zinc-400 mt-1">
              Input your household parameters to generate personalized sustainability systems in seconds.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Controls Form */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <label className="block text-xs font-extrabold tracking-wider uppercase text-slate-500 dark:text-zinc-400 mb-2 flex justify-between">
                <span>Weekly Food Waste Estimate</span>
                <span className="text-emerald-700 dark:text-emerald-450 font-bold">{wasteLbs} kg</span>
              </label>
              <input
                type="range"
                min="2"
                max="100"
                value={wasteLbs}
                onChange={(e) => setWasteLbs(parseInt(e.target.value))}
                className="w-full accent-emerald-600 h-1.5 bg-slate-100 dark:bg-zinc-800 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1.5 font-medium">
                <span>Single household (2 kg)</span>
                <span>Family / SME (100 kg)</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold tracking-wider uppercase text-slate-500 dark:text-zinc-400 mb-2">
                Residential Layout Type
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { key: 'apartment', label: 'Apartment', desc: 'No backyard' },
                  { key: 'suburban', label: 'Suburban', desc: 'Acre yard' },
                  { key: 'commercial', label: 'SME Venue', desc: 'Commercial' },
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setHousehold(item.key as any)}
                    className={`p-3 text-left border rounded-xl transition-all cursor-pointer ${
                      household === item.key
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-850 dark:text-emerald-400 ring-1 ring-emerald-500'
                        : 'border-slate-200 dark:border-zinc-800 text-slate-500 hover:border-slate-350 dark:hover:border-zinc-700 bg-transparent'
                    }`}
                  >
                    <div className="font-bold text-xs text-slate-800 dark:text-white">{item.label}</div>
                    <div className="text-[9px] text-slate-400 mt-0.5">{item.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold tracking-wider uppercase text-slate-500 dark:text-zinc-400 mb-2">
                Primary Scrap Categories
              </label>
              <select
                value={wasteType}
                onChange={(e) => setWasteType(e.target.value)}
                className="w-full text-xs bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-full px-4 py-3 text-slate-800 dark:text-zinc-200 focus:outline-none focus:ring-1 focus:ring-emerald-500 cursor-pointer font-medium"
              >
                <option value="mixed">Mixed Organic Scraps (Standard kitchen)</option>
                <option value="veg">Raw Vegetables, Coffee Grounds & Fruits</option>
                <option value="meat">Meat, Cheese, Poultry & Soft Bones</option>
                <option value="garden">Garden Grass & Outdoor Yard Clippings</option>
              </select>
            </div>

            <button
              onClick={handleAuditCalculate}
              disabled={isCalculating}
              className="w-full bg-slate-900 hover:bg-slate-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-900 text-white font-bold py-3.5 px-6 rounded-full flex items-center justify-center gap-2 cursor-pointer transition-all shadow-sm active:scale-98"
            >
              {isCalculating ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white dark:text-zinc-900" />
                  <span className="text-xs uppercase tracking-wider">Analyzing waste kinetics...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span className="text-xs uppercase tracking-wider">Evaluate Match & Metric Impact</span>
                </>
              )}
            </button>
          </div>

          {/* Results Output Screen */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-slate-50 dark:bg-zinc-900/30 border border-slate-200/60 dark:border-zinc-900 rounded-3xl p-6 min-h-[350px]">
            <AnimatePresence mode="wait">
              {isCalculating ? (
                <motion.div
                  key="calculating"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center h-full space-y-4 py-12"
                >
                  <div className="relative">
                    <div className="w-14 h-14 border-4 border-emerald-100 dark:border-emerald-950 border-t-emerald-600 dark:border-t-emerald-400 rounded-full animate-spin"></div>
                    <Bot className="w-5 h-5 text-emerald-600 absolute top-4.5 left-4.5 animate-pulse" />
                  </div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-white animate-pulse font-sans">
                    Computing Carbon Decay Coefficient
                  </h4>
                  <p className="text-[11px] text-slate-400 dark:text-zinc-500 text-center max-w-xs leading-relaxed">
                    Synthesizing thermal composting pathways and evaluating hardware ratios for {household} spaces.
                  </p>
                </motion.div>
              ) : auditResult ? (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 h-full flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-100 dark:border-emerald-905 text-emerald-700 dark:text-emerald-400 text-[9px] uppercase tracking-widest font-extrabold rounded-full">
                        {auditResult.organicRank}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono font-medium">Match Accuracy: 98.7%</span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-zinc-300 mt-4 leading-relaxed font-sans">
                      {auditResult.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="bg-white dark:bg-zinc-950 p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-sm shadow-slate-100/40">
                        <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider font-sans">
                          Net Yearly Carbon Slashed
                        </div>
                        <div className="text-xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">
                          {auditResult.yearlyOffsetLbs.toLocaleString()} kg
                        </div>
                        <p className="text-[9px] text-slate-400 mt-1.5 leading-snug">Equivalent to planting {Math.round(auditResult.yearlyOffsetLbs/22)} local South African pine trees.</p>
                      </div>

                      <div className="bg-white dark:bg-zinc-950 p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 shadow-sm shadow-slate-100/40">
                        <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider font-sans">
                          Estimated Garbage Savings
                        </div>
                        <div className="text-xl font-bold text-slate-950 dark:text-white mt-1">
                          R{auditResult.financialSavings.toLocaleString()} / yr
                        </div>
                        <p className="text-[9px] text-slate-400 mt-1.5 leading-snug">Based on local municipality trash savings.</p>
                      </div>
                    </div>
                  </div>

                  {/* Recommendation Card */}
                  <div className="bg-white dark:bg-zinc-950 border border-slate-105 dark:border-zinc-900 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 mt-4 shadow-sm">
                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <img
                        src={auditResult.recommendedProduct.images[0]}
                        alt={auditResult.recommendedProduct.name}
                        className="w-14 h-14 rounded-xl object-cover bg-slate-50 flex-shrink-0 border border-slate-100 dark:border-zinc-850"
                      />
                      <div className="text-left">
                        <div className="text-[9px] uppercase font-bold text-emerald-650 dark:text-emerald-400 tracking-wider font-sans">
                          Recommended System
                        </div>
                        <h5 className="font-bold text-xs text-slate-900 dark:text-white leading-snug mt-0.5 font-sans">
                          {auditResult.recommendedProduct.name}
                        </h5>
                        <p className="text-[10px] text-slate-450 dark:text-zinc-500 mt-1">
                          R{auditResult.recommendedProduct.price.toLocaleString()} • {auditResult.recommendedProduct.status}
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => onViewProduct(auditResult.recommendedProduct)}
                      className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-900 text-[11px] font-bold px-4 py-2.5 rounded-full text-white flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap transition-transform active:scale-95 duration-100"
                    >
                      Explore Equipment
                      <Check className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-3 py-12">
                  <div className="w-11 h-11 bg-white dark:bg-zinc-950 rounded-full flex items-center justify-center border border-slate-250/20 shadow-sm shadow-slate-100/40">
                    <Sparkles className="w-5 h-5 text-emerald-600" />
                  </div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-white font-sans">
                    Unlock Eco-System Recommendations
                  </h4>
                  <p className="text-xs text-slate-400 dark:text-zinc-500 max-w-sm leading-relaxed">
                    Enter your weekly weight, space availability type, and scrap consistency on the left parameter cards to generate carbon score projections.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>      {/* 2. Floating Live Chat Widget (Bottom Right Overlay) */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
        <AnimatePresence>
          {isChatOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-900 rounded-3xl shadow-xl w-80 md:w-96 overflow-hidden flex flex-col mb-4 max-h-[480px] transition-colors duration-300"
            >
              {/* Chat Title bar */}
              <div className="bg-slate-900 dark:bg-zinc-900 px-4 py-4 flex items-center justify-between text-white border-b border-slate-800 dark:border-zinc-800">
                <div className="flex items-center gap-2.5">
                  <div className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </div>
                  <div>
                    <h4 className="font-bold text-xs tracking-wide">EarthLoop Advisor</h4>
                    <span className="text-[9px] text-slate-400 block leading-none mt-1">Interactive Composting Help</span>
                  </div>
                </div>
                <button
                  onClick={() => setIsChatOpen(false)}
                  className="p-1.5 hover:bg-slate-800 dark:hover:bg-zinc-800 rounded-full transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4 text-slate-400" />
                </button>
              </div>

              {/* Chat messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50/50 dark:bg-zinc-950 min-h-[250px] max-h-[300px]">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {msg.sender === 'ai' && (
                      <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-zinc-900 flex items-center justify-center flex-shrink-0 mt-0.5 border border-slate-200/50 dark:border-zinc-800">
                        <Bot className="w-3 h-3 text-emerald-600" />
                      </div>
                    )}
                    <div className="max-w-[80%] flex flex-col">
                      <div
                        className={`text-xs p-3 rounded-2xl ${
                          msg.sender === 'user'
                            ? 'bg-slate-900 dark:bg-zinc-100 text-white dark:text-slate-900 rounded-tr-none font-medium'
                            : 'bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-800 dark:text-zinc-200 rounded-tl-none shadow-sm shadow-slate-100/40 dark:shadow-none'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span
                        className={`text-[9px] text-slate-400 font-mono mt-1 ${
                          msg.sender === 'user' ? 'text-right' : 'text-left'
                        }`}
                      >
                        {msg.date}
                      </span>
                    </div>
                    {msg.sender === 'user' && (
                      <div className="w-6 h-6 rounded-full bg-slate-205 dark:bg-zinc-850 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <User className="w-3 h-3 text-slate-600 dark:text-zinc-300" />
                      </div>
                    )}
                  </div>
                ))}

                {isAiTyping && (
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-zinc-900 flex items-center justify-center border border-slate-200/50 dark:border-zinc-800">
                      <Bot className="w-3 h-3 text-emerald-600" />
                    </div>
                    <div className="bg-white dark:bg-zinc-900 border border-slate-200 p-3 rounded-2xl rounded-tl-none">
                      <div className="flex items-center gap-1">
                        <div className="w-1 h-1 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <div className="w-1 h-1 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <div className="w-1 h-1 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Chat Quick Prompts */}
              <div className="px-3 py-2 border-t border-slate-100 dark:border-zinc-900 bg-white dark:bg-zinc-950 flex flex-wrap gap-1">
                {[
                  'How to treat compost odor?',
                  'Composter sizes',
                  'Farming carbon ratios',
                ].map((txt) => (
                  <button
                    key={txt}
                    type="button"
                    onClick={() => {
                      setInputText(txt);
                    }}
                    className="text-[9px] font-bold bg-slate-50 dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-850 border border-slate-200 dark:border-zinc-800 rounded-full px-3 py-1 cursor-pointer text-slate-600 dark:text-zinc-300 transition-colors"
                  >
                    {txt}
                  </button>
                ))}
              </div>

              {/* Chat Input form */}
              <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-100 dark:border-zinc-900 flex gap-2 bg-white dark:bg-zinc-950">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Ask a technical organic query..."
                  className="flex-1 bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs text-slate-800 dark:text-white rounded-full px-4 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
                <button
                  type="submit"
                  className="bg-slate-900 hover:bg-slate-800 dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-900 text-white rounded-full p-2 w-8 h-8 cursor-pointer flex items-center justify-center transition-all duration-100"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* WhatsApp Support Floating Action Button */}
        <motion.a
          href="https://wa.me/27632661365?text=Hello%20EcoLoop!%20I%20am%20inquiring%20about%20your%20premium%20composting%20systems%20and%20hardware."
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group bg-[#25D366] hover:bg-[#128C7E] text-white p-4 rounded-full shadow-2xl flex items-center justify-center cursor-pointer border border-emerald-500/20 relative transition-all duration-200"
        >
          <MessageCircle className="w-5 h-5 fill-white text-white" />
          
          {/* Tooltip visible on hover */}
          <span className="absolute right-full mr-3 bg-zinc-950 text-white text-[10px] uppercase font-extrabold tracking-widest px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity shadow-lg border border-zinc-800">
            WhatsApp Live Support (+27 63 266 1365)
          </span>
          
          {/* Active online glowing dot */}
          <span className="absolute -top-0.5 -right-0.5 bg-emerald-400 w-3 h-3 rounded-full flex items-center justify-center shadow-md animate-pulse border border-white" />
        </motion.a>

        {/* Toggle Button */}
        <motion.button
          onClick={() => setIsChatOpen(!isChatOpen)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-slate-900 dark:bg-zinc-100 text-white dark:text-zinc-950 p-4 rounded-full shadow-2xl flex items-center justify-center cursor-pointer relative border border-slate-800 dark:border-zinc-700"
        >
          {isChatOpen ? <X className="w-5 h-5" /> : <MessageCircle className="w-5 h-5" />}
          {!isChatOpen && (
            <span className="absolute -top-0.5 -right-0.5 bg-red-500 text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold animate-pulse">
              1
            </span>
          )}
        </motion.button>
      </div>
    </>
  );
}
