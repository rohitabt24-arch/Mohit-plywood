/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { Search, SlidersHorizontal, Eye, Shield, Tag, Star, ArrowUpRight, CheckCircle2, MessageSquare } from "lucide-react";
import { Product } from "../types";
import { POPULAR_PRODUCTS, PRODUCT_CATEGORIES } from "../data";

interface CatalogueProps {
  onSelectProductForEstimate?: (productName: string) => void;
}

export default function ProductCatalogue({ onSelectProductForEstimate }: CatalogueProps) {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [activeSpecProduct, setActiveSpecProduct] = useState<Product | null>(null);

  // Filter based on category & search term
  const filteredProducts = useMemo(() => {
    return POPULAR_PRODUCTS.filter((prod) => {
      const matchCategory = selectedCategory === "all" || prod.category === selectedCategory;
      const matchSearch =
        prod.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prod.features.some((f) => f.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchCategory && matchSearch;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="font-sans relative">
      {/* Category Navigation Pills */}
      <div className="flex flex-col md:flex-row gap-5 justify-between items-center bg-white border border-stone-200/80 p-5 rounded-2xl shadow-sm mb-8">
        {/* Horizontal scrollable category list */}
        <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none pr-4">
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-4.5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all border shrink-0 ${
              selectedCategory === "all"
                ? "bg-amber-950 text-amber-400 border-amber-950 shadow-md font-bold"
                : "bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100 hover:text-stone-900"
            }`}
          >
            All Products
          </button>
          {PRODUCT_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4.5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all border shrink-0 ${
                selectedCategory === cat.id
                  ? "bg-amber-950 text-amber-400 border-amber-950 shadow-md font-bold"
                  : "bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100/85 hover:text-stone-900"
              }`}
            >
              {cat.name.split(" & ")[0]}
            </button>
          ))}
        </div>

        {/* Search tool block */}
        <div className="relative w-full md:w-80 shrink-0">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
            <Search className="h-4.5 w-4.5" />
          </div>
          <input
            type="text"
            placeholder="Search timber quality, hinge, glue..."
            className="w-full bg-stone-50/50 border border-stone-200 text-stone-950 text-sm placeholder:text-stone-400 rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {filteredProducts.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-3xl border border-stone-100 shadow-sm max-w-xl mx-auto px-6">
          <SlidersHorizontal className="h-12 w-12 text-stone-300 mx-auto stroke-[1.2] mb-4 rotate-90" />
          <h4 className="font-display font-semibold text-stone-800 text-base">No Matching Materials Found</h4>
          <p className="text-sm text-stone-500 mt-2">
            Try adjusting your search terms or choose another category tier from our active wholesale stock list.
          </p>
          <button
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("all");
            }}
            className="mt-5 bg-stone-900 text-amber-400 text-xs font-semibold tracking-wider uppercase py-2.5 px-5 rounded-xl border border-stone-800"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        /* Visual Card Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((prod) => (
            <div
              key={prod.id}
              className="bg-white rounded-3xl border border-stone-100 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 overflow-hidden flex flex-col justify-between"
            >
              {/* Product Info Block */}
              <div className="p-6">
                <div className="flex justify-between items-start gap-4 mb-3.5">
                  <span className="text-[10px] uppercase font-mono font-bold tracking-widest bg-stone-100 text-stone-600 px-2.5 py-1 rounded-md">
                    {PRODUCT_CATEGORIES.find((c) => c.id === prod.category)?.name.split(" & ")[0] || prod.category}
                  </span>
                  {prod.isPopular && (
                    <span className="flex items-center gap-1 text-[10px] font-bold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-md border border-amber-200 uppercase tracking-wider">
                      <Star className="h-3 w-3 fill-amber-700 text-amber-700" /> BEST B2B SELLER
                    </span>
                  )}
                </div>

                <h3 className="font-display font-bold text-lg text-stone-900 leading-snug tracking-tight">
                  {prod.name}
                </h3>
                <p className="text-xs text-stone-500 mt-1.5 leading-relaxed font-sans">{prod.description}</p>

                {/* Key attributes checklist */}
                <div className="mt-4.5 space-y-2">
                  {prod.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                      <span className="text-xs text-stone-700 font-sans leading-tight">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Visual Specifications Table mimicking the reference boards */}
                {prod.specs && (
                  <div className="mt-6 pt-4 border-t border-stone-100 space-y-3 font-sans bg-stone-50/50 p-4 rounded-2xl border border-stone-200/40">
                    {prod.specs["Sizes Available"] && (
                      <div className="text-center">
                        <span className="block text-[9px] text-[#5D4037] font-extrabold uppercase tracking-widest">SIZES</span>
                        <span className="block text-xs font-mono font-bold text-stone-800 mt-0.5">{prod.specs["Sizes Available"]}</span>
                      </div>
                    )}
                    {prod.specs["Colors Available"] && (
                      <div className="text-center">
                        <span className="block text-[9px] text-[#5D4037] font-extrabold uppercase tracking-widest">COLORS</span>
                        <span className="block text-xs font-mono font-bold text-stone-800 mt-0.5">{prod.specs["Colors Available"]}</span>
                      </div>
                    )}
                    {prod.specs["Thickness Specs"] && (
                      <div className="text-center">
                        <span className="block text-[9px] text-amber-850 font-extrabold uppercase tracking-widest">THICKNESS</span>
                        <span className="block text-xs font-mono font-bold text-stone-900 mt-0.5">{prod.specs["Thickness Specs"]}</span>
                      </div>
                    )}
                    {prod.specs["Available Sizes"] && (
                      <div className="text-center">
                        <span className="block text-[9px] text-[#2D5A27] font-extrabold uppercase tracking-widest">AVAILABLE PACKS</span>
                        <span className="block text-xs font-mono font-bold text-stone-900 mt-0.5">{prod.specs["Available Sizes"]}</span>
                      </div>
                    )}
                    {prod.specs["Texture Group"] && (
                      <div className="text-center">
                        <span className="block text-[9px] text-amber-850 font-extrabold uppercase tracking-widest">TEXTURE</span>
                        <span className="block text-xs font-semibold text-stone-800 mt-0.5">{prod.specs["Texture Group"]}</span>
                      </div>
                    )}
                    {prod.specs["Best Use"] && (
                      <div className="text-center pt-2 border-t border-stone-100/70">
                        <span className="block text-[9px] text-stone-400 font-extrabold uppercase tracking-widest">BEST USE</span>
                        <span className="block text-[11px] font-semibold text-stone-700 mt-0.5">{prod.specs["Best Use"]}</span>
                      </div>
                    )}
                  </div>
                )}

                {/* 🟢 ENQUIRE ON WHATSAPP button mimicking the green click triggers */}
                <div className="mt-5">
                  <a
                    href={`https://api.whatsapp.com/send?phone=918955071642&text=Hello%20Mohit%20Bhai%2C%20I%20am%20enquiring%20about%20the%20${encodeURIComponent(prod.name)}%20shown%20on%20the%20website%20chart%20for%2520our%2520construction%2520layouts!`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-[#128C7E] hover:bg-[#075e54] text-[#FFE07A] font-sans font-bold text-xs py-3 px-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 uppercase tracking-widest text-center cursor-pointer focus:outline-none"
                  >
                    <MessageSquare className="h-4.5 w-4.5 text-white shrink-0" /> ENQUIRE ON WHATSAPP
                  </a>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="px-6 py-4 bg-stone-50 border-t border-stone-100 flex items-center justify-between gap-3">
                <button
                  onClick={() => setActiveSpecProduct(prod)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-stone-700 hover:text-amber-800 transition-colors py-1.5 focus:outline-none"
                >
                  <Eye className="h-4 w-4" /> Technical Specsheet
                </button>

                {onSelectProductForEstimate && (
                  <button
                    onClick={() => onSelectProductForEstimate(prod.name)}
                    className="flex items-center gap-1 text-xs font-bold text-amber-950 hover:text-amber-700 transition-colors py-1.5"
                  >
                    Quick Estimate <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* High-Fidelity Material Specsheet Popup Overlay */}
      {activeSpecProduct && (
        <div className="fixed inset-0 bg-stone-900/40 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-200">
            {/* Spec Header */}
            <div className="bg-stone-950 p-6 text-white relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-amber-500 rounded-full filter blur-[50px] opacity-15"></div>
              <span className="text-[10px] font-mono tracking-widest text-amber-400 font-semibold uppercase">
                Contractor Specification Sheet
              </span>
              <h4 className="font-display font-black text-xl leading-tight mt-1">
                {activeSpecProduct.name}
              </h4>
              <p className="text-xs text-stone-300 mt-1 max-w-[340px] leading-normal font-sans">
                Technical parameters registered with Mohit Plywood and tested in local climate conditions.
              </p>
            </div>

            {/* Spec Parameters Table */}
            <div className="p-6">
              <h5 className="text-[11px] font-bold text-stone-500 uppercase tracking-widest mb-3 border-b pb-1.5">
                Physical Properties & Compliance
              </h5>
              <div className="divide-y divide-stone-100 border border-stone-100 rounded-xl overflow-hidden shadow-sm bg-stone-50/50 mb-5">
                {Object.entries(activeSpecProduct.specs).map(([key, value]) => (
                  <div key={key} className="flex px-4 py-3 items-center justify-between gap-4 text-xs">
                    <span className="text-stone-500 font-medium font-sans">{key}</span>
                    <span className="text-stone-900 font-mono font-bold text-right">{value}</span>
                  </div>
                ))}
              </div>

              {/* Protection assurances */}
              <div className="bg-amber-50/50 rounded-2xl p-4 border border-amber-100 flex gap-3">
                <Shield className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
                <div>
                  <h6 className="text-xs font-bold text-amber-950">
                    Sourced Direct & Certified Wood
                  </h6>
                  <p className="text-[11px] text-stone-600 mt-0.5 leading-relaxed">
                    This batch has been thoroughly tested for timber moisture range (8-12%) and boasts solid core structure density to eliminate local warpage issues common in damp areas.
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="bg-stone-50 px-6 py-4 border-t border-stone-100 flex items-center justify-end gap-3">
              <button
                onClick={() => setActiveSpecProduct(null)}
                className="px-4.5 py-2.5 rounded-xl border border-stone-300 text-stone-700 hover:bg-stone-100 text-xs font-semibold focus:outline-none transition-colors"
                id="close-spec-modal"
              >
                Close Specsheet
              </button>

              <button
                onClick={() => {
                  const pName = activeSpecProduct.name;
                  setActiveSpecProduct(null);
                  if (onSelectProductForEstimate) {
                    onSelectProductForEstimate(pName);
                  }
                }}
                className="px-4.5 py-2.5 bg-amber-950 text-amber-400 font-bold hover:bg-stone-800 text-xs rounded-xl focus:outline-none transition-all shadow-md flex items-center gap-1"
              >
                Estimate this Asset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
