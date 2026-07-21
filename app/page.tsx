'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Background from "@/components/Background";
import Navbar from "@/components/Navbar";
import { 
  Globe, 
  ArrowRight, 
  Check, 
  Zap, 
  Leaf, 
  Sparkles, 
  FileText, 
  Activity, 
  ShieldCheck 
} from 'lucide-react';

export default function LandingPage() {
  return (
    <>
      <Navbar />

      <main className="relative isolate min-h-screen text-[#F8FAFC] overflow-x-hidden">
        {/* GLOBAL BRANDING BACKGROUND DESIGN SYSTEM */}
        <Background />

        {/* ================= HERO ================= */}
        <section className="relative overflow-hidden pt-28 pb-20 md:pt-32 md:pb-24">
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              
              {/* LEFT COLUMN */}
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 text-xs font-medium mb-6">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Enterprise AI Sustainability Platform
                </div>

                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black leading-[1.1] tracking-tight text-white">
                  Measure
                  <br />
                  Your Product's
                  <br />
                  <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                    Carbon Footprint
                  </span>
                  <br />
                  In Seconds
                </h1>

                <p className="mt-6 text-base sm:text-lg text-slate-400 max-w-xl leading-relaxed">
                  AI-powered lifecycle assessment platform built for modern companies.
                  Generate professional sustainability reports, receive intelligent reduction recommendations,
                  and export audit-ready PDFs instantly.
                </p>

                {/* Buttons */}
                <div className="flex flex-wrap gap-4 mt-8">
                  <Link
                    href="/assessment"
                    className="px-6 py-3.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-bold text-sm transition shadow-lg shadow-emerald-500/10"
                  >
                    Start Free Assessment →
                  </Link>

                  <Link
                    href="/#features"
                    className="px-6 py-3.5 rounded-xl border border-slate-700 hover:border-slate-500 text-white font-medium text-sm transition backdrop-blur-sm"
                  >
                    See How It Works
                  </Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 sm:gap-6 mt-12 pt-8 border-t border-slate-800/40">
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold text-white">&lt;10s</p>
                    <p className="text-slate-500 text-xs mt-1">Assessment</p>
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold text-white">AI</p>
                    <p className="text-slate-500 text-xs mt-1">Recommendations</p>
                  </div>
                  <div>
                    <p className="text-2xl sm:text-3xl font-bold text-white">PDF</p>
                    <p className="text-slate-500 text-xs mt-1">Executive Reports</p>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN */}
              <div className="w-full max-w-lg mx-auto lg:max-w-none">
                <div className="rounded-3xl border border-slate-800/80 bg-slate-900/40 backdrop-blur-xl p-6 sm:p-8 shadow-2xl">
                  
                  {/* Fixed HTML Hierarchy (Resolved missing closing tag issue here) */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <p className="text-slate-500 uppercase tracking-widest text-[10px] font-bold">
                        LIVE ANALYSIS
                      </p>
                      <h3 className="text-xl font-bold text-white mt-1">
                        EcoBottle v2
                      </h3>
                    </div>
                    <div className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      ACTIVE
                    </div>
                  </div>

                  {/* Score */}
                  <div className="bg-slate-950/60 border border-slate-900 rounded-2xl p-5">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-sm">
                        Sustainability Score
                      </span>
                      <span className="text-emerald-400 font-bold text-lg">
                        A+
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-800 mt-4 overflow-hidden">
                      <div className="w-[92%] h-full bg-gradient-to-r from-emerald-400 to-cyan-400 rounded-full" />
                    </div>
                  </div>

                  {/* Metrics */}
                  <div className="space-y-4 mt-6">
                    <div>
                      <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                        <span>Packaging</span>
                        <span className="font-mono text-slate-300">0.41 kg CO₂e</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-800">
                        <div className="w-3/4 h-full rounded-full bg-blue-500" />
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between text-xs text-slate-400 mb-1.5">
                        <span>Transport</span>
                        <span className="font-mono text-slate-300">0.19 kg CO₂e</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-slate-800">
                        <div className="w-1/3 h-full rounded-full bg-emerald-400" />
                      </div>
                    </div>
                  </div>

                  {/* AI Recommendation */}
                  <div className="mt-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-4 sm:p-5">
                    <p className="text-emerald-400 font-semibold text-xs uppercase tracking-wider mb-1.5">
                      AI Recommendation
                    </p>
                    <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                      Switch to 100% recycled corrugated cardboard.
                      Estimated carbon reduction:{" "}
                      <span className="text-emerald-400 font-bold">18%.</span>
                    </p>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ================= TRUST SIGNAL MATRIX BAR ================= */}
        <section id="methodology" className="border-y border-slate-900/60 bg-transparent px-4 py-8 relative z-10 text-center">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Framework Credibility Markers</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-8 text-slate-300 font-medium text-xs">
              <div className="flex items-center gap-2 justify-center"><Check className="w-3.5 h-3.5 text-emerald-400" /> Packaging Engineers</div>
              <div className="flex items-center gap-2 justify-center"><Check className="w-3.5 h-3.5 text-emerald-400" /> DEFRA Benchmarks</div>
              <div className="flex items-center gap-2 justify-center"><Check className="w-3.5 h-3.5 text-emerald-400" /> AI Insights</div>
              <div className="flex items-center gap-2 justify-center"><Check className="w-3.5 h-3.5 text-emerald-400" /> GHG Aligned</div>
            </div>
          </div>
        </section>

        {/* ================= WHY CHOOSE US ================= */}
        <section id="why-us" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5">
              <h2 className="text-xs font-semibold text-emerald-400 tracking-wider uppercase mb-2">Value Realization</h2>
              <p className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-4">Why teams move faster with Scope3 Mini.</p>
              <p className="text-slate-400 text-sm leading-relaxed">
                Legacy sustainability methods treat emissions as a retrospective audit project. Scope3 Mini re-imagines carbon calculation as an instant design step, ensuring regulatory compliance data maps clean into daily corporate strategy.
              </p>
            </div>
            
            <div className="lg:col-span-7 space-y-3">
              {[
                { num: '01', title: 'Meet Strict Sustainability Requirements', text: 'Unblock procurement cycles instantly. Deliver verifiable carbon footprint transparency metrics to enterprise stakeholders on demand.' },
                { num: '02', title: 'Improve Packaging & Material Choices', text: 'Model product material parameters and transport vectors to spot impact tradeoffs before committing to manufacturing runs.' },
                { num: '03', title: '95% Faster Calculation Turnaround', text: 'Transition away from multi-month consultancy lead-times down to sub-10-second automation pipelines, dropping operational overhead entirely.' }
              ].map((value, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ x: 4 }}
                  className="p-4 flex gap-4 rounded-xl border border-slate-900/80 bg-slate-950/40 backdrop-blur-sm"
                >
                  <div className="text-emerald-400 font-mono font-bold text-sm">{value.num}</div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-1">{value.title}</h4>
                    <p className="text-xs text-slate-400 leading-relaxed">{value.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= FEATURES AREA ================= */}
        <section id="features" className="border-y border-slate-900/60 bg-transparent py-20 px-4 relative z-10">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3">Precision Engine Architecture</h2>
              <p className="text-slate-400 text-sm">Every element designed to isolate footprints and power executive-grade reporting assets.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                { icon: <Zap className="w-4 h-4" />, title: 'Sub-10s Assessment', desc: 'Execute precise lifecycle calculations instantaneously without configuration delays.' },
                { icon: <Leaf className="w-4 h-4" />, title: 'Carbon Matrix Rating', desc: 'Get immediate compliance alignment flags matching active GHG protocol classifications.' },
                { icon: <Sparkles className="w-4 h-4" />, title: 'AI Hotspot Analysis', desc: 'Uncover deep actionable material recommendations mapped across your asset supply vector.' },
                { icon: <FileText className="w-4 h-4" />, title: 'Executive PDF Reports', desc: 'Download presentation-ready corporate documents optimized for direct procurement signoffs.' }
              ].map((feat, idx) => (
                <div key={idx} className="p-5 bg-slate-900/30 backdrop-blur-sm rounded-xl border border-slate-900 hover:border-emerald-500/20 transition-all duration-300 group">
                  <div className="w-9 h-9 rounded-lg bg-slate-950 border border-slate-900 flex items-center justify-center text-emerald-400 mb-3 group-hover:bg-emerald-500/10 transition-colors">
                    {feat.icon}
                  </div>
                  <h3 className="text-sm font-bold text-white mb-1.5 group-hover:text-emerald-400 transition-colors">{feat.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{feat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= LIVE DASHBOARD PREVIEW ================= */}
        <section id="demo" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">Enterprise Dashboard Visibility</h2>
            <p className="text-slate-400 text-sm">A centralized workspace framework engineered for real-time sustainability metrics modeling.</p>
          </div>

          <div className="rounded-2xl bg-slate-900/40 backdrop-blur-xl border border-slate-800/80 p-5 sm:p-6 shadow-2xl relative overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-950 mb-6">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-red-500/50" />
                <span className="w-2 h-2 rounded-full bg-yellow-500/50" />
                <span className="w-2 h-2 rounded-full bg-green-500/50" />
                <span className="text-[10px] font-mono text-slate-500 ml-1">scope3-mini-analytics-dashboard</span>
              </div>
              <span className="text-[9px] font-mono text-slate-400 bg-slate-950/80 px-2 py-0.5 rounded border border-slate-900">DEFRA 2026 Factor Baseline</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-4 space-y-4">
                <div className="bg-slate-950/50 rounded-xl border border-slate-900 p-4">
                  <span className="text-[9px] font-bold tracking-wider text-slate-500 uppercase block mb-1">Calculated Rating</span>
                  <p className="text-2xl font-black text-emerald-400 tracking-tight">A (Excellent)</p>
                  <p className="text-[10px] text-slate-400 mt-1">Ranked in top tier efficiency bracket for standard packaging assets.</p>
                </div>

                <div className="bg-slate-950/50 rounded-xl border border-slate-900 p-4">
                  <span className="text-[9px] font-bold tracking-wider text-slate-500 uppercase block mb-2">Distribution Split</span>
                  <div className="space-y-2">
                    <div>
                      <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                        <span>Substrate Materials</span>
                        <span className="text-white font-mono">96.7%</span>
                      </div>
                      <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden">
                        <div className="h-full bg-teal-500" style={{ width: '96.7%' }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                        <span>Logistics Framework</span>
                        <span className="text-white font-mono">3.3%</span>
                      </div>
                      <div className="h-1 w-full bg-slate-900 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500" style={{ width: '3.3%' }} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-8 bg-slate-950/50 rounded-xl border border-slate-900 p-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-900">
                    <div className="flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5 text-teal-400" />
                      <h4 className="text-xs font-bold text-white">Automated Optimizations Matrix</h4>
                    </div>
                    <span className="text-[8px] font-mono text-slate-500">GHG PROTOCOL CERTIFIED</span>
                  </div>

                  <div className="space-y-1.5">
                    {[
                      'Increase post-consumer material composition parameters to reduce substrate overhead.',
                      'Optimize layout dimensions to remove structural geometric waste matrix during cutting loops.',
                      'Prioritize regional logistical distribution nodes to minimize high-emission freight routes.',
                      'Utilize carbon-capped supply elements at Tier-1 manufacturing locations.'
                    ].map((insight, index) => (
                      <div key={index} className="flex gap-2.5 p-2 rounded-lg bg-slate-950/40 border border-slate-900 text-slate-400">
                        <div className="w-3.5 h-3.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center text-[9px] font-bold shrink-0 mt-0.5">{index + 1}</div>
                        <p className="leading-relaxed text-[10px]">{insight}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-900 mt-4 flex flex-wrap items-center justify-between text-[9px] text-slate-500 gap-2">
                  <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3 text-emerald-400" /> Secure Ephemeral Data Layer</span>
                  <span>Active Model: PCF-V2 Engine</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= PREMIUM CTA SECTION ================= */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 relative z-10">
          <div className="rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-slate-900/40 via-slate-950/30 to-slate-900/20 p-8 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[250px] h-[250px] bg-emerald-500/5 rounded-full blur-[70px] pointer-events-none" />
            
            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight mb-3">
              Discover Your Product&apos;s Carbon Impact.
            </h2>
            <p className="text-slate-400 text-xs sm:text-sm max-w-md mx-auto mb-6 leading-relaxed">
              Join sustainability leads and engineering teams building auditable carbon footprints instantly. No setup configuration required.
            </p>
            
            <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} className="inline-block">
              <Link 
                href="/assessment" 
                className="px-6 py-3 rounded-xl bg-emerald-400 text-slate-950 font-bold text-xs sm:text-sm hover:bg-emerald-300 transition-all duration-300 inline-flex items-center gap-2 shadow-lg shadow-emerald-500/10"
              >
                <span>Start Your First Assessment Free</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* ================= FOOTER ================= */}
        <footer className="border-t border-slate-900/60 bg-transparent px-4 sm:px-6 py-6 relative z-10 text-[10px] font-mono text-slate-500">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-1.5 font-sans font-bold text-slate-300 text-xs">
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <span>Scope3 Mini</span>
            </div>
            <div className="flex gap-4">
              <a href="#why-us" className="hover:text-slate-300 transition-colors">Why Us</a>
              <a href="#features" className="hover:text-slate-300 transition-colors">Features</a>
              <a href="/dashboard" className="hover:text-slate-300 transition-colors">My Reports</a>
            </div>
            <span>&copy; {new Date().getFullYear()} Scope3 Mini. Intelligence Reporting.</span>
          </div>
        </footer>

      </main>
    </>
  );
}