/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Eye, Layers, Compass, Landmark, CheckCircle2, MessageSquare, Award, Droplets, Flame, Sparkles, Box, ShieldCheck, HelpCircle } from "lucide-react";

interface GalleryItem {
  id: string;
  category: "laminates" | "hardware" | "woods";
  name: string;
  vintage: string;
  description: string;
  techHighlight: string;
  textureBg: string; // Tailwinds classes or inline hex colors to represent wood/metal textures
  colorText: string;
}

const CONST_TILES: GalleryItem[] = [
  {
    id: "g1",
    category: "laminates",
    name: "Royal Walnut Deep Veneer",
    vintage: "Designer Collection v4",
    description: "Deep relief embossed laminate sheet featuring true-to-life timber grain ridges, perfect for executive conference desks and media cabinetry.",
    techHighlight: "1.2mm calibrated thickness, heavy scratch shield",
    textureBg: "bg-gradient-to-r from-amber-900 via-amber-800 to-stone-900 border-l-[16px] border-[#5c3d24]",
    colorText: "text-amber-100"
  },
  {
    id: "g2",
    category: "laminates",
    name: "Carbon Brushed Charcoal Mica",
    vintage: "Ultra Matte Suede v1.0",
    description: "Smudge-free dark slate aesthetic with anti-bacterial layers, highly popular for modular kitchen shutters and commercial receptionist desks.",
    techHighlight: "Anti-fingerprint, Zero reflection light absorption",
    textureBg: "bg-gradient-to-tr from-stone-900 via-zinc-800 to-stone-950 border-l-[16px] border-zinc-700",
    colorText: "text-stone-300"
  },
  {
    id: "g3",
    category: "hardware",
    name: "Varnished Satin Brass Mortice Handle",
    vintage: "Heritage Collection",
    description: "Solid forged brass core hardware hand-polished in direct compliance with luxury interior hardware specifications.",
    techHighlight: "tested for 40,000 load weights, anti-tarnish",
    textureBg: "bg-gradient-to-r from-yellow-600 via-amber-500 to-yellow-700 border-l-[16px] border-amber-300",
    colorText: "text-amber-950"
  },
  {
    id: "g4",
    category: "woods",
    name: "Gurjan Solid core Core Board",
    vintage: "GreenGuard Premium IS:710",
    description: "Full broad-panel ply manufactured from uniform Gurjan hardwood. Features cross-directional tension layers to guard against bending.",
    techHighlight: "Boiling water tested 72-hours, lifetime warranty",
    textureBg: "bg-gradient-to-r from-amber-700 via-amber-600 to-amber-800 border-l-[16px] border-stone-800",
    colorText: "text-amber-50"
  },
  {
    id: "g5",
    category: "hardware",
    name: "Rose-Gold T-Bar Architectural Handle",
    vintage: "Minimalist Series",
    description: "Linear architectural anodized aluminum handles providing a luxurious accent for wardrobe glass sliders.",
    techHighlight: "SS304 raw materials, satin brush feels",
    textureBg: "bg-gradient-to-b from-rose-950 via-rose-800 to-stone-950 border-l-[16px] border-rose-300",
    colorText: "text-rose-100"
  }
];

export default function ShowroomGallery() {
  const [mainTab, setMainTab] = useState<"boards" | "specimens">("boards");
  const [boardTab, setBoardTab] = useState<"plywood" | "fevicol" | "laminates">("plywood");
  const [filter, setFilter] = useState<"all" | "laminates" | "hardware" | "woods">("all");
  const [zoomedItem, setZoomedItem] = useState<GalleryItem | null>(null);

  const displayedItems = CONST_TILES.filter(
    (item) => filter === "all" || item.category === filter
  );

  return (
    <div className="font-sans relative" id="showroom-gallery-root">
      {/* Upper Mode Selector - Seamless high-contrast pill selector */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto space-y-4 mb-10">
        <span className="text-[10px] font-mono tracking-widest text-[#5D4037] font-bold bg-[#F5F2ED] border border-[#EBE6E1] px-4 py-1 rounded-full uppercase flex items-center gap-1.5 shadow-xs">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
          Interactive Digital Showroom
        </span>
        <h3 className="font-serif italic text-2xl sm:text-3xl text-stone-900 leading-tight">
          Browse Our{" "}
          <span className="font-display font-black not-italic text-[#2D5A27] uppercase tracking-wide">
            Exhibition Boards &amp; Samples
          </span>
        </h3>
        <p className="text-xs text-stone-500 max-w-xl">
          We have digitized the physical product selection boards from our Losal showroom. Review exact thicknesses, sizes, weights and configurations easily.
        </p>

        {/* Global Tab Selection */}
        <div className="flex bg-stone-100 p-1.5 rounded-2xl border border-stone-200 mt-2">
          <button
            id="btn-tab-boards"
            onClick={() => setMainTab("boards")}
            className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all flex items-center gap-2 cursor-pointer focus:outline-none ${
              mainTab === "boards"
                ? "bg-stone-950 text-amber-400 shadow-md border border-stone-800"
                : "text-stone-550 hover:text-stone-800"
            }`}
          >
            <Layers className="h-4 w-4" /> 📸 Store Wallpaper Boards
          </button>
          <button
            id="btn-tab-specimens"
            onClick={() => setMainTab("specimens")}
            className={`px-5 py-2.5 rounded-xl text-xs font-extrabold uppercase tracking-widest transition-all flex items-center gap-2 cursor-pointer focus:outline-none ${
              mainTab === "specimens"
                ? "bg-stone-950 text-amber-400 shadow-md border border-stone-800"
                : "text-stone-550 hover:text-stone-800"
            }`}
          >
            <Compass className="h-4 w-4" /> 🔬 Live Timber Specimens
          </button>
        </div>
      </div>

      {mainTab === "boards" ? (
        <div className="space-y-8 animate-fade-in" id="showroom-boards-pane">
          {/* Sub Tab Selection for the three boards */}
          <div className="flex flex-wrap items-center justify-center gap-2 border-b border-stone-200 pb-5 max-w-lg mx-auto">
            <button
              id="sub-plywood-board"
              onClick={() => setBoardTab("plywood")}
              className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wider uppercase transition-all cursor-pointer focus:outline-none ${
                boardTab === "plywood"
                  ? "bg-[#5D4037] text-white shadow"
                  : "bg-stone-50 text-stone-600 border border-stone-200 hover:bg-stone-100"
              }`}
            >
              10 Plywood Chart
            </button>
            <button
              id="sub-fevicol-board"
              onClick={() => setBoardTab("fevicol")}
              className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wider uppercase transition-all cursor-pointer focus:outline-none ${
                boardTab === "fevicol"
                  ? "bg-blue-900 text-white shadow"
                  : "bg-stone-50 text-stone-600 border border-stone-200 hover:bg-stone-100"
              }`}
            >
              Fevicol Adhesives
            </button>
            <button
              id="sub-laminates-board"
              onClick={() => setBoardTab("laminates")}
              className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wider uppercase transition-all cursor-pointer focus:outline-none ${
                boardTab === "laminates"
                  ? "bg-[#2D5A27] text-white shadow"
                  : "bg-stone-50 text-stone-600 border border-stone-200 hover:bg-stone-100"
              }`}
            >
              10 Laminate Swatches
            </button>
          </div>

          {/* BOARD 1: ALL TYPES OF PLYWOOD */}
          {boardTab === "plywood" && (
            <div className="border border-[#705246]/30 bg-white rounded-3xl overflow-hidden shadow-lg animate-fade-in" id="board-plywood-view">
              {/* Board Header style aligned with physical wall board */}
              <div className="bg-[#4E342E] text-white p-6 sm:p-8 text-center relative border-b border-[#3E2723]">
                <div className="absolute top-4 left-6 text-[10px] text-amber-300 font-mono tracking-widest hidden sm:block uppercase">ESTD 2016 • RAJASTHAN</div>
                <h4 className="font-display font-black text-2xl sm:text-3xl text-[#FFE082] uppercase tracking-wider leading-none">ALL TYPES OF PLYWOOD</h4>
                <p className="text-stone-300 font-sans tracking-wide text-xs mt-2 font-medium uppercase">
                  MOHIT PLYWOOD • PREMIUM SELECTIONS FOR LUXURY BUILDINGS
                </p>
                <div className="mt-2.5 inline-flex items-center gap-1.5 text-[9.5px] font-mono tracking-widest text-amber-200 uppercase bg-[#3E2723]/60 px-3.5 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span> Certified IS Quality Woods
                </div>
              </div>

              {/* Grid of 10 blocks */}
              <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 bg-stone-50/50">
                {[
                  { num: "01", name: "Commercial Plywood", ideal: "General furniture, interior, dry partitions", size: "8x4, 7x4, 6x4, 8x3, 7x3", thick: "4, 6, 9, 12, 16, 18, 19, 25mm", use: "Furniture/Shelves" },
                  { num: "02", name: "Waterproof Plywood", ideal: "Moisture resistant kitchen base, bathrooms", size: "8x4, 7x4, 6x4", thick: "6, 9, 12, 16, 18, 19mm", use: "Kitchen/Humid Area" },
                  { num: "03", name: "Marine Plywood (BWP)", ideal: "100% boiling water waterproof, long life", size: "8x4, 7x4, 6x4", thick: "6, 9, 12, 16, 18, 19, 25mm", use: "Luxury wet zones" },
                  { num: "04", name: "Shuttering Plywood", ideal: "Construction concrete framing, slabs", size: "8x4, 7x4, 6x4", thick: "12, 18, 19mm", use: "Concrete site slabs" },
                  { num: "05", name: "Film-Faced Plywood", ideal: "Mirror finish layout concrete formwork", size: "8x4 standard", thick: "12, 18, 19mm", use: "Smooth construction mold" },
                  { num: "06", name: "Block Board", ideal: "Strong screw hook, warp-free vertical door", size: "8x4, 7x4, 6x4", thick: "16, 18, 19, 25mm", use: "Doors & tall boards" },
                  { num: "07", name: "MDF Board", ideal: "Fibre homogeneity for jali carvings & CNC", size: "8x4 sheets", thick: "3, 6, 9, 12, 16, 18, 25mm", use: "CNC router carvings" },
                  { num: "08", name: "Particle Board", ideal: "High economic board for office partitioning", size: "8x4 sheets", thick: "9, 12, 16, 18, 25mm", use: "Budget office cabins" },
                  { num: "09", name: "Decorative Veneer Glass", ideal: "Premium natural sliced log organic waves", size: "8x4 sheets", thick: "4, 6, 9, 12, 18mm", use: "Elite luxury villas" },
                  { num: "10", name: "Flexible Plywood", ideal: "Fast rounded curve bend, reception counters", size: "8x4 sheets", thick: "4, 6, 8, 12mm", use: "Arches & rounded receptionists" }
                ].map((item) => (
                  <div key={item.num} className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm hover:border-amber-700 transition-all hover:scale-[1.02] flex flex-col justify-between" id={`ply-card-${item.num}`}>
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xl font-display font-black text-stone-300">#{item.num}</span>
                        <span className="text-[9px] font-mono font-bold px-2 py-0.5 rounded bg-[#4E342E]/10 text-[#4E342E] uppercase">PLYWOOD TIER</span>
                      </div>
                      <h5 className="font-display font-bold text-sm text-stone-900 leading-tight border-b border-stone-100 pb-2 mb-2">
                        {item.name}
                      </h5>
                      <p className="text-[11px] text-stone-500 leading-normal mb-3 font-sans">{item.ideal}</p>
                      
                      <div className="space-y-1.5 text-[10.5px] font-sans border-t border-stone-50 pt-2.5">
                        <div>
                          <strong className="text-stone-400 block text-[9.5px] uppercase tracking-wide">Standard Sizes:</strong>
                          <span className="text-stone-800 font-mono font-medium">{item.size}</span>
                        </div>
                        <div className="pt-1">
                          <strong className="text-stone-400 block text-[9.5px] uppercase tracking-wide">Thickness Profile:</strong>
                          <span className="text-stone-800 font-mono font-medium">{item.thick}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-stone-100">
                      <a
                        href={`https://api.whatsapp.com/send?phone=918955071642&text=Hello%20Mohit%20Bhai%2C%20I%20saw%20${encodeURIComponent(item.name)}%20on%20the%2010%20Plywood%20Wall%20Board%20and%20want%20to%20get%20a%20commercial%20quote!`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-[#128C7E] hover:bg-[#075e54] text-[#FFE07A] font-sans font-bold text-[10px] py-2 px-3 rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer focus:outline-none uppercase"
                      >
                        <MessageSquare className="h-3.5 w-3.5 text-white" /> Get Price
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BOARD 2: FEVICOL ADHESIVES CHART */}
          {boardTab === "fevicol" && (
            <div className="border border-blue-900/30 bg-white rounded-3xl overflow-hidden shadow-lg animate-fade-in" id="board-fevicol-view">
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-900 via-blue-850 to-indigo-950 text-white p-6 sm:p-8 text-center relative border-b border-blue-950">
                <span className="absolute top-4 right-6 text-[10px] text-amber-400 font-mono tracking-widest hidden sm:block uppercase">CERTIFIED WHOLESALER</span>
                <h4 className="font-display font-black text-2xl sm:text-3xl text-white uppercase tracking-wider leading-none">FEVICOL WOOD ADHESIVES</h4>
                <p className="text-blue-100 font-sans tracking-wide text-xs mt-2 uppercase font-medium">
                  MOHIT PLYWOOD • ORIGINAL PRODUCTS • SECURE PRESSURE JOINTS
                </p>
                <div className="mt-2.5 inline-flex items-center gap-1.5 text-[9.5px] font-mono tracking-widest text-[#FFE07A] uppercase bg-blue-950/60 px-3.5 py-1 rounded-full">
                  <Award className="h-4 w-4 text-amber-400 shrink-0" /> Lifetime Non-peel Strength Bond
                </div>
              </div>

              {/* Three main columns and auxiliary items */}
              <div className="p-6 sm:p-8 bg-stone-50/50">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                  {/* Fevicol SH */}
                  <div className="bg-white rounded-3xl p-6 border-t-8 border-blue-600 border border-stone-200 shadow-sm flex flex-col justify-between" id="fev-card-sh">
                    <div>
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-xs font-black uppercase tracking-wider text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md">CLASSIC COLD GLUE</span>
                        <Droplets className="h-5 w-5 text-blue-600" />
                      </div>
                      <h5 className="font-display font-extrabold text-xl text-stone-900 leading-tight">Fevicol SH</h5>
                      <span className="text-[11px] font-semibold text-stone-400 uppercase tracking-widest font-mono">The Ultimate White Glue</span>
                      <p className="text-xs text-stone-600 mt-2 font-sans leading-relaxed">
                        The legendary synthetic resin adhesive. High strength, long open-working block lamination, and internal carpentry fibers grip.
                      </p>

                      <div className="mt-4 pt-4 border-t border-stone-100 space-y-2">
                        <span className="block text-[10px] text-stone-400 font-bold uppercase tracking-wider">AVAILABLE TUB SIZES:</span>
                        <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                          {["50g", "125g", "250g", "500g", "1kg", "2kg", "5kg", "10kg", "20kg", "30kg", "50kg"].map((sz) => (
                            <span key={sz} className="px-1.5 py-0.5 bg-blue-50 text-blue-900 font-bold rounded border border-blue-100/50">{sz}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <a
                        href="https://api.whatsapp.com/send?phone=918955071642&text=Hello%20Mohit%20Bhai%2C%20I%20am%20enquiring%20about%20Fevicol%20SH%20sizes%20and%20contractor%20rates%20for%20our%20site."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-blue-600 hover:bg-blue-800 text-white font-sans font-bold text-xs py-3 rounded-xl transition-all shadow flex items-center justify-center gap-1.5 cursor-pointer focus:outline-none uppercase"
                      >
                        <MessageSquare className="h-4 w-4" /> Enquire SH Rates
                      </a>
                    </div>
                  </div>

                  {/* Fevicol Marine */}
                  <div className="bg-white rounded-3xl p-6 border-t-8 border-emerald-600 border border-stone-200 shadow-sm flex flex-col justify-between" id="fev-card-marine">
                    <div>
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-xs font-black uppercase tracking-wider text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">WATERPROOF BOND</span>
                        <Award className="h-5 w-5 text-emerald-600" />
                      </div>
                      <h5 className="font-display font-extrabold text-xl text-stone-900 leading-tight">Fevicol Marine</h5>
                      <span className="text-[11px] font-semibold text-stone-400 uppercase tracking-widest font-mono">100% Water Shield Protective</span>
                      <p className="text-xs text-stone-600 mt-2 font-sans leading-relaxed">
                        Advanced PVA formula designed to survive kitchen sink leakages, extreme monsoon humids, and bathroom furniture panels.
                      </p>

                      <div className="mt-4 pt-4 border-t border-stone-100 space-y-2">
                        <span className="block text-[10px] text-stone-400 font-bold uppercase tracking-wider">AVAILABLE TUB SIZES:</span>
                        <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                          {["500g", "1kg", "2kg", "5kg", "20kg"].map((sz) => (
                            <span key={sz} className="px-2 py-0.5 bg-emerald-50 text-emerald-900 font-bold rounded border border-emerald-100">{sz}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <a
                        href="https://api.whatsapp.com/send?phone=918955071642&text=Hello%20Mohit%20Bhai%2C%20I%20am%20enquiring%20about%20Fevicol%20Marine%20waterproof%20adhesive%20wholesale%20rates."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-emerald-600 hover:bg-emerald-800 text-white font-sans font-bold text-xs py-3 rounded-xl transition-all shadow flex items-center justify-center gap-1.5 cursor-pointer focus:outline-none uppercase"
                      >
                        <MessageSquare className="h-4 w-4" /> Enquire Marine Rates
                      </a>
                    </div>
                  </div>

                  {/* Fevicol HeatX */}
                  <div className="bg-white rounded-3xl p-6 border-t-8 border-purple-600 border border-stone-200 shadow-sm flex flex-col justify-between" id="fev-card-heatx">
                    <div>
                      <div className="flex justify-between items-start mb-3">
                        <span className="text-xs font-black uppercase tracking-wider text-purple-600 bg-purple-50 px-2.5 py-1 rounded-md">HEAT RESISTANT</span>
                        <Flame className="h-5 w-5 text-purple-600" />
                      </div>
                      <h5 className="font-display font-extrabold text-xl text-stone-900 leading-tight">Fevicol HeatX / PUR</h5>
                      <span className="text-[11px] font-semibold text-stone-400 uppercase tracking-widest font-mono">170°C Heat Protection Barrier</span>
                      <p className="text-xs text-stone-600 mt-2 font-sans leading-relaxed">
                        Cures in under 2 hours without massive clamping tools. Essential for stove-corner kitchen cabinets, hot ovens, and sun-facing wood doors.
                      </p>

                      <div className="mt-4 pt-4 border-t border-stone-100 space-y-2">
                        <span className="block text-[10px] text-stone-400 font-bold uppercase tracking-wider">AVAILABLE RECON CONTAINER SIZES:</span>
                        <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                          {["1kg", "2kg", "5kg", "10kg", "20kg", "50kg"].map((sz) => (
                            <span key={sz} className="px-2 py-0.5 bg-purple-50 text-purple-900 font-bold rounded border border-purple-100">{sz}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6">
                      <a
                        href="https://api.whatsapp.com/send?phone=918955071642&text=Hello%20Mohit%20Bhai%2C%20I%20am%20enquiring%20about%20Fevicol%20HeatX%20fast%20setting%20bulk%20adhesives."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-purple-600 hover:bg-purple-800 text-white font-sans font-bold text-xs py-3 rounded-xl transition-all shadow flex items-center justify-center gap-1.5 cursor-pointer focus:outline-none uppercase"
                      >
                        <MessageSquare className="h-4 w-4" /> Enquire HeatX Rates
                      </a>
                    </div>
                  </div>
                </div>

                {/* auxiliary Fevicol items footer banner on the board */}
                <div className="bg-stone-100 border border-stone-200 rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-amber-400/20 text-[#5D4037] rounded-xl">
                      <Sparkles className="h-5 w-5 stroke-[2.5]" />
                    </div>
                    <div>
                      <h6 className="text-xs font-extrabold uppercase text-stone-700 tracking-wider">Auxiliary Original Fevicol Lineups In Stock:</h6>
                      <div className="flex flex-wrap gap-2 mt-1.5 text-[11px] font-semibold text-stone-600">
                        {["Fevicol MR (Stationary Board)", "Fevicol HI-PER (Pro Kitchen)", "Fevicol Extra (General Board)", "Fevicol Super Glue", "Fevikwik Instant Adhesive"].map((aux) => (
                          <span key={aux} className="bg-white px-2.5 py-1 rounded-md border border-stone-200">✓ {aux}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-amber-850 font-extrabold bg-[#FFFDF5] border border-amber-200 px-4 py-2 rounded-xl uppercase tracking-wider shrink-0 shadow-xs">
                    <ShieldCheck className="h-4 w-4 text-[#2D5A27]" /> Wholesaler Direct Supply Certified
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* BOARD 3: LAMINATES SELECTION SPECIMENS */}
          {boardTab === "laminates" && (
            <div className="border border-[#1E4D2B]/30 bg-white rounded-3xl overflow-hidden shadow-lg animate-fade-in" id="board-laminates-view">
              {/* Header */}
              <div className="bg-[#1B4D3E] text-white p-6 sm:p-8 text-center relative border-b border-stone-900">
                <span className="absolute top-4 left-6 text-[10px] text-[#FFE07A] font-mono tracking-widest hidden sm:block uppercase">DESIGNER COLLECTION</span>
                <h4 className="font-display font-black text-2xl sm:text-3xl text-[#FFE07A] uppercase tracking-wider leading-none">ALL TYPES OF LAMINATES</h4>
                <p className="text-stone-300 font-sans tracking-wide text-xs mt-2 uppercase font-medium">
                  MOHIT PLYWOOD • LUXURY COATINGS • HIGH WEAR SCRATCH PROTECTION
                </p>
                <div className="mt-2.5 inline-flex items-center gap-1.5 text-[9.5px] font-mono tracking-widest text-[#FFE07A] uppercase bg-[#0D2E24]/60 px-3.5 py-1 rounded-full">
                  <Sparkles className="h-4 w-4 text-amber-300 shrink-0" /> Anti-scratch • Smudge-free Suede Surfaces
                </div>
              </div>

              {/* Grid of 10 blocks */}
              <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 bg-stone-50/50">
                {[
                  { num: "01", name: "Woodgrain Laminates", pattern: "bg-[#5C4033] border-amber-900", color: "Oak, Teak, Walnut timber tones", texture: "Embossed timber ridges feel", use: "Main cupboards, bedside credenzas" },
                  { num: "02", name: "Matte Solid Colors", pattern: "bg-stone-500 border-stone-600", color: "Scandinavian White, Slate Grey, Pastel Teal", texture: "Soft glare-free anti-fingerprint surface", use: "Kitchen cabinet facades" },
                  { num: "03", name: "Glossy Solid Colors", pattern: "bg-red-500 border-red-600", color: "Deep Ruby, Tangerine Yellow, Cosmic Blue", texture: "Smooth gloss mirror reflection finish", use: "Showroom display stands" },
                  { num: "04", name: "Marble / Stone Finish", pattern: "bg-[#D3D3D3] border-stone-400", color: "Carrara White, Black Portoro, Beige Travertino", texture: "Slate touch textured cold grip", use: "Main TV frame boards" },
                  { num: "05", name: "Fabric / Textile Finsish", pattern: "bg-[#C4A484] border-amber-300", color: "Grey Linen, Cream Jute, Dark Tweed", texture: "True woven threads texturing feel", use: "Wardrobes, drawers linings" },
                  { num: "06", name: "Abstract / Designer", pattern: "bg-indigo-600 border-indigo-700", color: "Geometric gold vectors, subtle curves", texture: "Semi-matte contemporary arts surface", use: "Living area accent walls" },
                  { num: "07", name: "Metallic Finish", pattern: "bg-zinc-400 border-yellow-250", color: "Brushed Aluminium, Rose Gold Foil, Anodized Bronze", texture: "True metal outer backing foil surface", use: "Commercial lifts & hotel panels" },
                  { num: "08", name: "Suede / Soft-Touch", pattern: "bg-[#2E5A27] border-emerald-900", color: "Velvet Sage, Ochre Gold, Dark Charcoal", texture: "Comfy velvety soft touch feedback", use: "Master bedrooms wardrobe panels" },
                  { num: "09", name: "High-Gloss Decorative", pattern: "bg-[#1E110B] border-[#5D4037]", color: "Ebony Blackwood, Tiger Maple gloss", texture: "Acrylic high luster piano sheen finish", use: "Main doors, boardroom sets" },
                  { num: "10", name: "Digital / Pattern", pattern: "bg-pink-400 border-pink-500", color: "Botanical leaves prints, kids cartoon motifs", texture: "UV flatbed fade-proof printing wrap", use: "Children play areas, custom cafes" }
                ].map((item) => (
                  <div key={item.num} className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm hover:border-emerald-700 transition-all hover:scale-[1.02] flex flex-col justify-between" id={`lam-card-${item.num}`}>
                    <div>
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-xl font-display font-black text-stone-300">#{item.num}</span>
                        {/* Interactive representative circle swatch representing the board color texture ring */}
                        <div className="flex gap-1">
                          <span className={`w-3.5 h-3.5 rounded-full ${item.pattern} border shadow-xs inline-block`}></span>
                          <span className="w-3.5 h-3.5 rounded-full bg-[#E5D3B3] border shadow-xs inline-block"></span>
                        </div>
                      </div>

                      <h5 className="font-display font-bold text-sm text-stone-900 leading-tight border-b border-stone-100 pb-2 mb-2">
                        {item.name}
                      </h5>
                      
                      <div className="space-y-2 text-[10.5px] font-sans">
                        <div>
                          <strong className="text-stone-400 block text-[9.5px] uppercase tracking-wide">Palette:</strong>
                          <span className="text-stone-800 font-semibold">{item.color}</span>
                        </div>
                        <div>
                          <strong className="text-stone-400 block text-[9.5px] uppercase tracking-wide">Surface Texture:</strong>
                          <span className="text-stone-800 italic">{item.texture}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-5 pt-3.5 border-t border-stone-100/70">
                      <a
                        href={`https://api.whatsapp.com/send?phone=918955071642&text=Hello%20Mohit%20Bhai%2C%20I%20am%20interested%20in%20inspecting%20swatches%20for%20${encodeURIComponent(item.name)}%20shown%20on%20the%20Laminates%20Wall%20Board.`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full bg-[#128C7E] hover:bg-[#075e54] text-[#FFE07A] font-sans font-bold text-[10px] py-2 px-3 rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer focus:outline-none uppercase"
                      >
                        <MessageSquare className="h-3.5 w-3.5 text-white" /> Get Swatch
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-8 animate-fade-in" id="showroom-specimens-pane">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-stone-200 pb-5">
            <div>
              <h4 className="font-display font-semibold text-stone-900 text-sm tracking-wide uppercase flex items-center gap-2">
                <Box className="h-4.5 w-4.5 text-stone-600" /> Multi-Texture Core Specimen Blocks
              </h4>
              <p className="text-xs text-stone-500">
                Click any specimen to inspect physical thickness structure, wood fibers density, and warranty benchmarks.
              </p>
            </div>

            {/* Filters */}
            <div className="flex items-center gap-1.5 bg-stone-100 p-1 rounded-xl border border-stone-200">
              {(["all", "laminates", "hardware", "woods"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-3 py-1.5 rounded-lg text-[10.5px] font-bold tracking-wider uppercase transition-all whitespace-nowrap cursor-pointer focus:outline-none ${
                    filter === tab
                      ? "bg-white text-stone-950 shadow-xs border border-stone-200"
                      : "text-stone-500 hover:text-stone-800"
                  }`}
                >
                  {tab === "all" ? "Whole Set" : tab}
                </button>
              ))}
            </div>
          </div>

          {/* Grid of specimen textures */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedItems.map((item) => (
              <div
                key={item.id}
                className="group relative bg-[#fafafc] border border-stone-200 shadow-sm rounded-3xl overflow-hidden cursor-pointer hover:border-amber-500 hover:shadow-lg transition-all flex flex-col justify-between"
                onClick={() => setZoomedItem(item)}
              >
                {/* Texture mockup container */}
                <div className={`h-40 ${item.textureBg} w-full p-6 flex flex-col justify-between relative overflow-hidden transition-all group-hover:scale-[1.01]`}>
                  {/* Wooden lines/grain shadow overlay */}
                  <div
                    className="absolute inset-0 opacity-15"
                    style={{
                      backgroundImage: "linear-gradient(90deg, #000 50%, transparent 50%)",
                      backgroundSize: "8px 100%"
                    }}
                  ></div>

                  <div className="flex justify-between items-start z-10">
                    <span className={`text-[9px] uppercase font-mono tracking-widest font-black bg-stone-950/80 px-2 py-0.5 rounded ${item.colorText}`}>
                      {item.category === "laminates" ? "Laminate (Mica)" : item.category === "hardware" ? "Fittings" : "Plywood Stock"}
                    </span>

                    <div className="p-1.5 rounded-full bg-stone-950/40 text-white backdrop-blur-xs hover:bg-stone-950 transition-colors">
                      <Eye className="h-4 w-4" />
                    </div>
                  </div>

                  {/* Dynamic specimen title */}
                  <div className="z-10">
                    <span className={`block text-[10px] font-mono leading-none tracking-wider ${item.colorText} opacity-80 uppercase`}>
                      {item.vintage}
                    </span>
                    <span className={`block font-display font-black text-lg ${item.colorText} mt-1 drop-shadow-md leading-tight`}>
                      {item.name}
                    </span>
                  </div>
                </div>

                {/* Specimen Description */}
                <div className="p-5 flex-1 flex flex-col justify-between bg-white">
                  <p className="text-xs text-stone-600 leading-relaxed font-sans line-clamp-3">
                    {item.description}
                  </p>
                  
                  <div className="mt-4 pt-3.5 border-t border-stone-100 flex items-center gap-2 text-[10px] tracking-wide text-stone-500 uppercase font-mono">
                    <Compass className="h-3.5 w-3.5 text-stone-400 shrink-0" />
                    <span>Specs: <strong className="text-stone-800">{item.techHighlight}</strong></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Texture Detail Modal */}
      {zoomedItem && (
        <div className="fixed inset-0 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fade-in" onClick={() => setZoomedItem(null)}>
          <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-stone-200" onClick={(e) => e.stopPropagation()}>
            <div className={`h-48 ${zoomedItem.textureBg} w-full p-8 flex flex-col justify-between relative`}>
              {/* Gloss lines detail */}
              <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/10 mix-blend-overlay"></div>
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: "linear-gradient(90deg, #000 50%, transparent 50%)",
                  backgroundSize: "12px 100%"
                }}
              ></div>

              <span className={`text-[10px] uppercase font-mono tracking-widest font-black bg-stone-950/80 px-2.5 py-1 rounded w-max z-10 ${zoomedItem.colorText}`}>
                {zoomedItem.category === "laminates" ? "Surface Specimen" : zoomedItem.category === "hardware" ? "Fittings Specimen" : "Structural Core Specimen"}
              </span>

              <div className="z-10">
                <span className={`block text-xs font-mono tracking-widest leading-none ${zoomedItem.colorText} opacity-80 uppercase`}>
                  {zoomedItem.vintage}
                </span>
                <h4 className={`font-display font-black text-2xl ${zoomedItem.colorText} mt-1.5 drop-shadow-lg leading-tight`}>
                  {zoomedItem.name}
                </h4>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-xs leading-relaxed text-stone-600 font-sans">
                {zoomedItem.description}
              </p>

              <div className="bg-stone-50 p-4 rounded-xl border border-stone-150 text-xs text-stone-700 flex flex-col gap-2">
                <div className="flex justify-between border-b border-stone-200/50 pb-2">
                  <span className="font-medium">Technical Benchmark</span>
                  <span className="font-mono font-bold text-stone-950">{zoomedItem.techHighlight}</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="font-medium">Standard Availability</span>
                  <span className="font-mono font-bold text-stone-900">In Warehouse Stack</span>
                </div>
              </div>

              {/* Trust certification line */}
              <div className="flex items-center gap-2 text-stone-500 text-[10.5px]">
                <Landmark className="h-4 w-4 text-stone-400 shrink-0" />
                <span>Fully compliant with Rajasthani extreme climate and thermal expansion standards.</span>
              </div>
            </div>

            <div className="bg-stone-50 px-6 py-4 border-t border-stone-100 flex justify-end">
              <button
                onClick={() => setZoomedItem(null)}
                className="px-5 py-2.5 bg-stone-950 text-amber-400 text-xs font-semibold rounded-xl border border-stone-800 cursor-pointer"
              >
                Close Specimen Info
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
