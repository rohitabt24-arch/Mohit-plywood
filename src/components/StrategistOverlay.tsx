/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Sparkles, Calendar, Search, Map, Award, BookOpen, ChevronRight, CheckSquare, Star, ArrowUpRight, ShieldCheck, Briefcase } from "lucide-react";
import { SEO_KEYWORDS, GOOGLE_BUSINESS_TIPS, SEVEN_DAY_PLAN, THIRTY_DAY_PLAN } from "../data";

export default function StrategistOverlay() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<"overview" | "seo" | "roadmap" | "branding">("overview");

  // Keep track of resolved checklist items in localStorage
  const [checkedRoadmap, setCheckedRoadmap] = useState<{ [key: string]: boolean }>(() => {
    try {
      const saved = localStorage.getItem("mohit_roadmap_progress");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [checkedGbp, setCheckedGbp] = useState<{ [key: number]: boolean }>(() => {
    try {
      const saved = localStorage.getItem("mohit_gbp_progress");
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem("mohit_roadmap_progress", JSON.stringify(checkedRoadmap));
  }, [checkedRoadmap]);

  useEffect(() => {
    localStorage.setItem("mohit_gbp_progress", JSON.stringify(checkedGbp));
  }, [checkedGbp]);

  const toggleRoadmap = (dayTitle: string) => {
    setCheckedRoadmap(prev => ({ ...prev, [dayTitle]: !prev[dayTitle] }));
  };

  const toggleGbp = (index: number) => {
    setCheckedGbp(prev => ({ ...prev, [index]: !prev[index] }));
  };

  const totalTasks = SEVEN_DAY_PLAN.length + GOOGLE_BUSINESS_TIPS.length;
  const completedCount = 
    Object.values(checkedRoadmap).filter(Boolean).length + 
    Object.values(checkedGbp).filter(Boolean).length;
  
  const completionPercent = Math.round((completedCount / totalTasks) * 100);

  return (
    <>
      {/* Floating Entry Button with notification badge */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="relative group bg-stone-900 hover:bg-stone-800 text-amber-400 font-display font-medium text-xs py-3.5 px-5 rounded-2xl shadow-2xl flex items-center gap-2 border border-stone-700 select-none cursor-pointer focus:outline-none transition-all hover:scale-[1.03] active:scale-[0.98]"
          id="strategist-console-trigger"
        >
          <Sparkles className="h-4.5 w-4.5 animate-pulse text-amber-300" />
          <span>Strategist Growth Console</span>
          
          <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-stone-950 font-bold shrink-0 rounded-full text-[9px] w-5 h-5 flex items-center justify-center border border-stone-900 leading-none">
            {completedCount === totalTasks ? "✓" : totalTasks - completedCount}
          </span>
        </button>
      </div>

      {/* Slide-out Sidebar Drawer Container */}
      {isOpen && (
        <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs z-50 flex justify-end animate-fade-in">
          {/* Back click close area */}
          <div className="flex-1" onClick={() => setIsOpen(false)}></div>
          
          <div className="w-full max-w-xl bg-stone-950 border-l border-stone-800/80 h-full flex flex-col justify-between shadow-2xl text-stone-100 select-none animate-slide-in">
            {/* Header branding */}
            <div className="p-6 bg-stone-900 border-b border-stone-800 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="bg-amber-500/10 p-2 rounded-xl text-amber-400 border border-amber-500/20">
                  <Star className="h-5 w-5 stroke-[2.2] animate-spin-slow" />
                </div>
                <div>
                  <h3 className="font-display font-black text-amber-400 uppercase tracking-tight text-[15px]">
                    Strategist & Growth Console
                  </h3>
                  <p className="text-[10px] text-stone-400 font-mono tracking-widest uppercase">
                    Mohit Plywood Launch Strategy Report
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="text-stone-400 hover:text-stone-100 p-1 rounded-lg hover:bg-stone-800 transition-colors focus:outline-none"
              >
                ✕ Close
              </button>
            </div>

            {/* Strategy Tab Buttons */}
            <div className="flex bg-stone-900/40 border-b border-stone-800 text-[10px] uppercase font-mono tracking-widest font-bold overflow-x-auto scrollbar-none">
              <button
                onClick={() => setActiveTab("overview")}
                className={`flex-1 py-3 px-4 text-center border-b-2 hover:bg-stone-900/60 transition-colors ${
                  activeTab === "overview" ? "border-amber-400 text-amber-400 bg-stone-900" : "border-transparent text-stone-400"
                }`}
              >
                1. Report
              </button>
              <button
                onClick={() => setActiveTab("branding")}
                className={`flex-1 py-3 px-4 text-center border-b-2 hover:bg-stone-900/60 transition-colors ${
                  activeTab === "branding" ? "border-amber-400 text-amber-400 bg-stone-900" : "border-transparent text-stone-400"
                }`}
              >
                2. Branding
              </button>
              <button
                onClick={() => setActiveTab("seo")}
                className={`flex-1 py-3 px-4 text-center border-b-2 hover:bg-stone-900/60 transition-colors ${
                  activeTab === "seo" ? "border-amber-400 text-amber-400 bg-stone-900" : "border-transparent text-stone-400"
                }`}
              >
                3. Local SEO
              </button>
              <button
                onClick={() => setActiveTab("roadmap")}
                className={`flex-1 py-3 px-4 text-center border-b-2 hover:bg-stone-900/60 transition-colors ${
                  activeTab === "roadmap" ? "border-amber-400 text-amber-400 bg-stone-900" : "border-transparent text-stone-400"
                }`}
              >
                4. Roadmaps
              </button>
            </div>

            {/* Scrollable Strategy Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Tab 1: Professional SWOT & Conversion Report */}
              {activeTab === "overview" && (
                <div className="space-y-6 animate-fade-in text-[13px] leading-relaxed text-stone-300">
                  <div className="bg-amber-950/30 border border-amber-500/20 rounded-2xl p-4.5 flex gap-3 text-amber-300">
                    <Award className="h-5 w-5 shrink-0 text-amber-400 mt-0.5 animate-pulse" />
                    <div>
                      <strong className="block text-sm text-stone-100 font-display font-bold">First 5-Second Trust Check Done!</strong>
                      Our analysis shows a standard plywood website fails because builders think it's a static, outdated brochure. We resolved this by building a live, interactive, functional B2B tool that demonstrates technical competence immediately.
                    </div>
                  </div>

                  {/* SWOT Insights */}
                  <div className="space-y-3">
                    <h4 className="font-display font-medium text-amber-400 text-sm flex items-center gap-2">
                      <Briefcase className="h-4 w-4" /> Strategic Store Analysis (SWOT)
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      <div className="bg-stone-900 border border-stone-800 rounded-xl p-3.5">
                        <span className="text-[10px] font-mono uppercase bg-emerald-950/80 text-emerald-400 px-2 py-0.5 rounded font-bold">Strengths</span>
                        <p className="mt-2 text-xs leading-normal">
                          Excellent local inventory variety, long standing customer care reputation, immediate physical address with showroom capabilities in Losal (Sikar district).
                        </p>
                      </div>
                      <div className="bg-stone-900 border border-stone-800 rounded-xl p-3.5">
                        <span className="text-[10px] font-mono uppercase bg-rose-950/80 text-rose-400 px-2 py-0.5 rounded font-bold">Weaknesses</span>
                        <p className="mt-2 text-xs leading-normal">
                          Standard marketing limits leads to verbal referrals. Homeowners find plywood terminology confusing, restricting self-purchases.
                        </p>
                      </div>
                      <div className="bg-stone-900 border border-stone-800 rounded-xl p-3.5">
                        <span className="text-[10px] font-mono uppercase bg-indigo-950/80 text-indigo-400 px-2 py-0.5 rounded font-bold">Opportunities</span>
                        <p className="mt-2 text-xs leading-normal">
                          Introduce an instant B2B estimator calculating exact specifications is rare. Seducing interior decorators online generates steady referral flow.
                        </p>
                      </div>
                      <div className="bg-stone-900 border border-stone-800 rounded-xl p-3.5">
                        <span className="text-[10px] font-mono uppercase bg-amber-950/80 text-amber-400 px-2 py-0.5 rounded font-bold">Threats</span>
                        <p className="mt-2 text-xs leading-normal">
                          Expanding global aggregators selling subpar plywood online but offering fast logistics and digital billing suites.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Core conversion optimizations */}
                  <div className="space-y-3">
                    <h4 className="font-display font-medium text-amber-400 text-sm flex items-center gap-2">
                      <ShieldCheck className="h-4 w-4" /> Core Website Optimization Features Implemented
                    </h4>
                    <ul className="space-y-2 text-xs font-sans list-disc pl-5">
                      <li><strong>Instant Estimate Builder:</strong> Fulfills business conversion need, eliminating mock quote friction.</li>
                      <li><strong>Technical Specsheet:</strong> Converts engineers & builders by disclosing technical parameters, proving authenticity.</li>
                      <li><strong>WhatsApp Routing:</strong> Immediate mobile redirect flow to close deals with Mohit Bhai on site delivery.</li>
                      <li><strong>Carpenter Loyalty Guild:</strong> Dedicated onboarding hook to attract regular carpenter walk-ins.</li>
                    </ul>
                  </div>
                </div>
              )}

              {/* Tab 2: Premium Branding Style Guide */}
              {activeTab === "branding" && (
                <div className="space-y-6 animate-fade-in text-[13px] text-stone-300">
                  <div className="space-y-3">
                    <h4 className="font-display font-medium text-amber-400 text-sm">Visual & Emotional Branding Assets</h4>
                    <p className="text-xs leading-relaxed">
                      "Mohit Plywood" is positioned as an <strong>elite curator of solid architectural structures and designer fittings</strong>, rather than a cluttered storage yard.
                    </p>
                  </div>

                  {/* Color Guide */}
                  <div className="bg-stone-900 border border-stone-800 rounded-2xl p-4.5 space-y-4">
                    <h5 className="font-display font-semibold text-stone-200 text-xs uppercase tracking-wider">
                      Selected High-Contrast Color Palette
                    </h5>
                    <div className="grid grid-cols-4 gap-2 text-center text-[10px] font-mono">
                      <div className="py-3 bg-stone-950 text-amber-50 rounded-lg">
                        <span className="block font-sans font-bold">#1c1917</span>
                        <span>Stoneware Black</span>
                      </div>
                      <div className="py-3 bg-[#b58362] text-stone-950 rounded-lg">
                        <span className="block font-sans font-bold">#b58362</span>
                        <span>Amber Walnut</span>
                      </div>
                      <div className="py-3 bg-[#e8c051] text-stone-950 rounded-lg">
                        <span className="block font-sans font-bold">#e8c051</span>
                        <span>Varnished Brass</span>
                      </div>
                      <div className="py-3 bg-white text-stone-900 border border-stone-800 rounded-lg">
                        <span className="block font-sans font-bold">#fafaf8</span>
                        <span>Ivory Oak</span>
                      </div>
                    </div>
                  </div>

                  {/* Brand Tone */}
                  <div className="border border-stone-800 bg-stone-900 p-4.5 rounded-2xl space-y-3">
                    <h5 className="font-display font-semibold text-stone-200 text-xs">Recommended Brand Identity Parameters</h5>
                    <div className="grid grid-cols-2 gap-4 text-xs font-sans">
                      <div>
                        <strong className="block text-amber-400 mb-1">Brand Tagline</strong>
                        <span>"Sourced Strong, Crafted Elegant"</span>
                      </div>
                      <div>
                        <strong className="block text-amber-400 mb-1">Tone of Voice</strong>
                        <span>Authoritative, reliable, builder-friendly, expert.</span>
                      </div>
                      <div>
                        <strong className="block text-amber-400 mb-1">Target Ideal Buyer</strong>
                        <span>Contractors, premium carpenters, architects.</span>
                      </div>
                      <div>
                        <strong className="block text-amber-400 mb-1">Key Value</strong>
                        <span>Direct-from-facory rates & zero defects.</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 3: Local SEO and Google Maps playbooks */}
              {activeTab === "seo" && (
                <div className="space-y-6 animate-fade-in text-[13px] text-stone-300">
                  <div className="space-y-3">
                    <h4 className="font-display font-medium text-amber-400 text-sm flex items-center gap-2">
                      <Search className="h-4.5 w-4.5" /> High-Yield Local SEO Keywords for Losal & Shekhawati
                    </h4>
                    <p className="text-xs text-stone-400">
                      Inject these keywords inside local blogs, Google maps product descriptions, and metadata headers.
                    </p>

                    <div className="space-y-2.5">
                      {SEO_KEYWORDS.map((key, idx) => (
                        <div key={idx} className="bg-stone-900 border border-stone-800/60 p-3 rounded-xl flex items-start gap-3">
                          <span className="font-mono text-amber-400 font-bold bg-stone-800 px-2 py-0.5 rounded text-xs shrink-0">{idx + 1}</span>
                          <div>
                            <strong className="text-stone-200 block text-xs font-mono">{key.term}</strong>
                            <p className="text-[11px] text-stone-400 mt-0.5">{key.purpose}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Google Business Profile Checkbook */}
                  <div className="space-y-3">
                    <h4 className="font-display font-medium text-amber-400 text-sm flex items-center gap-2">
                      <Map className="h-4.5 w-4.5" /> Google Business Maps Optimization Checklist
                    </h4>
                    <p className="text-xs text-stone-400">
                      Check off items as you optimize your physical profile on Google:
                    </p>

                    <div className="space-y-2 bg-stone-900 p-4 border border-stone-850 rounded-2xl">
                      {GOOGLE_BUSINESS_TIPS.map((tip, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3.5 py-1.5 border-b border-stone-800 last:border-b-0 cursor-pointer select-none"
                          onClick={() => toggleGbp(idx)}
                        >
                          <div className="mt-0.5 shrink-0 text-amber-400">
                            {checkedGbp[idx] ? (
                              <CheckSquare className="h-4.5 w-4.5 text-amber-400 fill-amber-400/20" />
                            ) : (
                              <div className="h-4.5 w-4.5 rounded border border-stone-600"></div>
                            )}
                          </div>
                          <span className={`text-xs ${checkedGbp[idx] ? "line-through text-stone-500" : "text-stone-300"}`}>
                            {tip}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Tab 4: Day-by-Day Roadmaps */}
              {activeTab === "roadmap" && (
                <div className="space-y-6 animate-fade-in text-[13px] text-stone-300">
                  {/* Progress tracker */}
                  <div className="bg-stone-900 border border-amber-500/20 rounded-2xl p-4 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-mono text-amber-400 uppercase tracking-widest font-bold">Campaign Readiness</span>
                      <strong className="block text-base text-stone-100 font-display mt-0.5">{completionPercent}% Progress Achieved</strong>
                    </div>
                    <div className="w-16 h-16 rounded-full border-4 border-stone-850 flex items-center justify-center relative bg-stone-950 font-mono text-sm font-semibold text-amber-400 shadow-inner">
                      {completionPercent}%
                    </div>
                  </div>

                  {/* 7-day conversion campaign */}
                  <div className="space-y-3">
                    <h4 className="font-display font-medium text-amber-400 text-sm flex items-center gap-2">
                      <Calendar className="h-4.5 w-4.5" /> 7-Day Business Setup & Contact Campaign
                    </h4>
                    <p className="text-xs text-stone-400">
                      Check off daily tasks to systematically drive phone calls and buyer showroom walk-ins:
                    </p>

                    <div className="space-y-3">
                      {SEVEN_DAY_PLAN.map((plan, idx) => (
                        <div
                          key={idx}
                          onClick={() => toggleRoadmap(plan.title)}
                          className={`border border-stone-850 p-3 rounded-xl cursor-pointer transition-colors ${
                            checkedRoadmap[plan.title] ? "bg-stone-900/40 border-stone-800" : "bg-stone-900 hover:border-amber-500/20"
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <div className="mt-0.5 shrink-0 text-amber-400">
                              {checkedRoadmap[plan.title] ? (
                                <CheckSquare className="h-4.5 w-4.5 text-amber-400 fill-amber-400/20" />
                              ) : (
                                <div className="h-4.5 w-4.5 rounded border border-stone-600"></div>
                              )}
                            </div>
                            <div>
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-[10px] uppercase font-mono font-bold bg-stone-800 text-amber-300 px-1.5 py-0.5 rounded leading-none">
                                  {plan.day}
                                </span>
                                <span className={`text-xs font-bold font-sans ${checkedRoadmap[plan.title] ? "line-through text-stone-500" : "text-stone-200"}`}>
                                  {plan.title}
                                </span>
                              </div>
                              <p className={`text-[11px] mt-1 line-clamp-2 ${checkedRoadmap[plan.title] ? "text-stone-500 line-through" : "text-stone-400"}`}>
                                {plan.task}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 30-day expansion blueprint */}
                  <div className="space-y-3">
                    <h4 className="font-display font-medium text-amber-400 text-sm flex items-center gap-2">
                      <BookOpen className="h-4.5 w-4.5" /> 30-Day Website Growth & Lead Generation Blueprint
                    </h4>
                    
                    <div className="border-l-2 border-stone-800 pl-4 space-y-4">
                      {THIRTY_DAY_PLAN.map((week, idx) => (
                        <div key={idx} className="relative">
                          <div className="absolute -left-[21px] top-1 w-2 h-2 rounded-full bg-amber-400"></div>
                          <span className="text-[10px] font-mono uppercase bg-stone-850 text-stone-400 px-2 py-0.5 rounded inline-block leading-none mb-1">
                            {week.week}
                          </span>
                          <h5 className="font-display font-bold text-xs text-stone-200">{week.title}</h5>
                          <p className="text-[11px] text-stone-400 mt-0.5 leading-normal">{week.task}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Strategist Console Footer */}
            <div className="p-6 bg-stone-900 border-t border-stone-800 text-[11px] text-stone-400 flex items-center justify-between">
              <span>Prepared for: <strong>agarwalrohit22428@gmail.com</strong></span>
              <span className="font-mono text-amber-400 font-bold flex items-center gap-0.5">
                Ver 1.4 <ArrowUpRight className="h-3.3 w-3.3" />
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
