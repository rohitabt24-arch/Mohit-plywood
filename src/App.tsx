/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  Sparkles,
  Phone,
  MessageSquare,
  Shield,
  Truck,
  Users,
  Compass,
  ArrowRight,
  CheckCircle,
  HelpCircle,
  ChevronDown,
  Navigation,
  Quote,
  Star,
  Layers,
  MapPin,
  Flame,
  ArrowUpRight
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Components
import Logo from "./components/Logo";
import ProductCatalogue from "./components/ProductCatalogue";
import BulkEstimator from "./components/BulkEstimator";
import ContactSection from "./components/ContactSection";
import ShowroomGallery from "./components/ShowroomGallery";
import StrategistOverlay from "./components/StrategistOverlay";

// Data
import { BRAND_TAGLINE, BRAND_STORY, REVIEWS, FAQ_LIST } from "./data";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  // Smooth scroll helper
  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Helper to pre-select items in calculation grid
  const [calculatorInputProductName, setCalculatorInputProductName] = useState<string>("");

  const handleSelectProductForEstimate = (productName: string) => {
    // Scroll directly to dynamic cost estimator
    scrollTo("cost-estimator-section");
    // Pulse animation or state bridge can indicate selection
    setCalculatorInputProductName(productName);
  };

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#3E362E] selection:bg-[#F5F2ED] selection:text-[#5D4037] overflow-x-hidden">
      {/* Upper Announcement Trust Bar */}
      <div className="bg-[#2C1E18] text-white py-2.5 px-4 text-xs font-medium relative border-b border-[#5D4037]/20">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="flex items-center gap-1.5 text-stone-300">
            <span className="w-1.5 h-1.5 bg-[#2D5A27] rounded-full animate-pulse shrink-0"></span>
            Direct Store Order Hotline Open: <strong className="text-white">+91 89550 71642</strong> (Same-Day Site Delivery)
          </p>
          <div className="flex gap-4 items-center">
            <span className="text-[10px] text-[#8D6E63] font-mono tracking-widest uppercase">
              ★ 10+ YEARS OF REPUTABLE MERCHANDISE
            </span>
          </div>
        </div>
      </div>

      {/* Floating Sticky Header */}
      <nav className="sticky top-0 bg-white/80 backdrop-blur-sm border-b border-[#EBE6E1] z-40 shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Store branding Logo */}
            <div className="cursor-pointer" onClick={() => scrollTo("hero-home")}>
              <Logo className="h-10.5 w-10.5" theme="light" />
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-[#5D4037]/70">
              <button
                onClick={() => scrollTo("product-categories-section")}
                className="hover:text-[#5D4037] cursor-pointer focus:outline-none transition-colors border-b-2 border-transparent hover:border-[#5D4037] pb-1"
              >
                Our Products
              </button>
              <button
                onClick={() => scrollTo("value-proposition-section")}
                className="hover:text-[#5D4037] cursor-pointer focus:outline-none transition-colors"
              >
                Builder Support
              </button>
              <button
                onClick={() => scrollTo("digital-specimen-section")}
                className="hover:text-[#5D4037] cursor-pointer focus:outline-none transition-colors"
              >
                Veneers & Specimens
              </button>
              <button
                onClick={() => scrollTo("cost-estimator-section")}
                className="hover:text-[#5D4037] cursor-pointer focus:outline-none transition-colors text-[#5D4037] font-semibold"
              >
                B2B Estimate Engine
              </button>
              <button
                onClick={() => scrollTo("testimonials-section")}
                className="hover:text-[#5D4037] cursor-pointer focus:outline-none transition-colors"
              >
                About Us
              </button>
            </div>

            {/* Desktop Quick Contacts */}
            <div className="hidden sm:flex items-center gap-3">
              <a
                href="https://api.whatsapp.com/send?phone=918955071642&text=Hello%20Mohit%20Plywood%2C%20I%20visited%20your%20website%20and%20want%20to%20get%20a%20wholesale%20material%20price%20quote!"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#2D5A27] hover:bg-[#22441d] font-sans font-semibold text-xs py-2.5 px-5 rounded-full text-white shadow-lg shadow-[#2D5A27]/20 active:scale-95 transition-all flex items-center gap-2"
              >
                <MessageSquare className="h-4 w-4" /> Whatsapp Store
              </a>
              <button
                onClick={() => scrollTo("cost-estimator-section")}
                className="bg-[#2D5A27] text-white px-6 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 shadow-lg shadow-[#2D5A27]/20 hover:bg-[#22441d] active:scale-95 transition-all cursor-pointer"
              >
                Get Free Quote
              </button>
            </div>

            {/* Mobile Hamburger menu */}
            <div className="lg:hidden flex items-center">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-[#3E362E] hover:text-[#5D4037] p-2 focus:outline-none"
              >
                <span className="sr-only">Toggle Main Menu</span>
                <div className="w-6 h-5 flex flex-col justify-between py-0.5">
                  <span className={`block w-full h-[2.5px] bg-[#3E362E] rounded-sm transition-transform duration-300 ${mobileMenuOpen ? "rotate-45 translate-y-2" : ""}`}></span>
                  <span className={`block w-full h-[2.5px] bg-[#3E362E] rounded-sm transition-opacity duration-300 ${mobileMenuOpen ? "opacity-0" : ""}`}></span>
                  <span className={`block w-full h-[2.5px] bg-[#3E362E] rounded-sm transition-transform duration-300 ${mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile slide drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-[#EBE6E1] px-4 py-6 space-y-4 animate-fade-in">
            <div className="flex flex-col gap-3 font-sans font-bold text-[#5D4037]/80 uppercase tracking-wider text-xs">
              <button onClick={() => scrollTo("product-categories-section")} className="text-left py-2 hover:text-[#5D4037]">
                Showroom Catalogue
              </button>
              <button onClick={() => scrollTo("value-proposition-section")} className="text-left py-2 hover:text-[#5D4037]">
                Carpenter Program
              </button>
              <button onClick={() => scrollTo("digital-specimen-section")} className="text-left py-2 hover:text-[#5D4037]">
                Veneers & Specimens
              </button>
              <button onClick={() => scrollTo("cost-estimator-section")} className="text-left py-3 hover:text-[#5D4037] text-[#5D4037] bg-[#F5F2ED] px-3.5 rounded-lg border border-[#EBE6E1] font-semibold">
                B2B Estimate Engine
              </button>
              <button onClick={() => scrollTo("testimonials-section")} className="text-left py-2 hover:text-[#5D4037]">
                Client Trust Reviews
              </button>
              <button onClick={() => scrollTo("store-location-section")} className="text-left py-2 hover:text-[#5D4037]">
                Directions
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3.5 pt-4 border-t border-[#EBE6E1]">
              <a
                href="https://api.whatsapp.com/send?phone=918955071642&text=Hello%20Mohit%20Plywood%2C%20I%20visited%20your%20website%20and%20want%20to%20get%20a%20wholesale%20material%20price%20quote!"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#2D5A27] text-center text-white text-xs font-semibold py-3 px-3 rounded-xl flex items-center justify-center gap-1.5 shadow"
              >
                <MessageSquare className="h-4 w-4" /> Whatsapp
              </a>
              <button
                onClick={() => scrollTo("cost-estimator-section")}
                className="bg-[#2D5A27] text-white text-center text-xs font-semibold py-3 px-3 rounded-xl uppercase tracking-wider shadow"
              >
                Get Quote
              </button>
            </div>
          </div>
        )}
      </nav>      {/* Hero Section */}
      <header className="relative bg-[#2C1E18] text-white pt-20 pb-24 overflow-hidden" id="hero-home">
        {/* Subtle wood grains geometric highlights */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#8D6E63] rounded-full filter blur-[150px] opacity-15"></div>
        <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-[#5D4037]/20 rounded-full filter blur-[120px] opacity-25"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Text details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#8D6E63]/25 text-[#F5F2ED] rounded-full text-[11px] font-mono tracking-widest uppercase border border-[#8D6E63]/30">
                <Sparkles className="h-3.5 w-3.5 text-[#8D6E63]" /> <span>ESTABLISHED 2016 • PREMIUM SUPPLIER</span>
              </div>

              {/* Tagline pairing */}
              <h1 className="space-y-3">
                <span className="block text-amber-400 text-xs sm:text-sm font-mono tracking-widest uppercase font-extrabold">
                  Sourced Strong • Crafted Elegant
                </span>
                <span className="block font-serif italic text-3xl sm:text-4xl text-[#FDFCFB] font-light leading-snug">
                  Complete Plywood &amp; Hardware Solutions in
                </span>
                <span className="block font-display font-black not-italic text-white text-4xl sm:text-5xl lg:text-5xl mt-1 leading-none tracking-tight">
                  Losal, Rajasthan.
                </span>
              </h1>

              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed max-w-[600px] font-sans">
                From plywood, sunmica, Fevicol, pipes, fittings, silicone, handles, hinges, and door closers to complete furniture raw materials — <strong>Mohit Plywood</strong> brings everything under one roof for carpenters, builders, contractors, homeowners, and interior designers across the Shekhawati region.
              </p>

              {/* Conversion Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
                <button
                  onClick={() => scrollTo("cost-estimator-section")}
                  className="bg-[#2D5A27] hover:bg-[#22441d] text-white font-display font-bold text-xs uppercase tracking-widest py-4.5 px-8 rounded-full shadow-lg shadow-[#2D5A27]/20 transition-all hover:scale-[1.02] active:scale-95 text-center flex items-center justify-center gap-2"
                >
                  Configure Estimate Bill <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => scrollTo("product-categories-section")}
                  className="bg-transparent border border-white/20 hover:bg-[#5D4037]/20 text-[#F5F2ED] hover:text-white font-sans font-bold text-xs py-4.5 px-8 rounded-full transition-all text-center focus:outline-none"
                >
                  Explore Showroom Stock
                </button>
              </div>

              {/* Trust parameters banner */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-white/10 max-w-[500px]">
                <div>
                  <span className="block font-display font-bold text-xl sm:text-2xl text-[#8D6E63]">10+ Yrs</span>
                  <span className="block text-[10px] uppercase font-mono tracking-wider text-stone-400 mt-1">Local Pedigree</span>
                </div>
                <div>
                  <span className="block font-display font-bold text-xl sm:text-2xl text-[#8D6E63]">100%</span>
                  <span className="block text-[10px] uppercase font-mono tracking-wider text-stone-400 mt-1">Gurjan Content</span>
                </div>
                <div>
                  <span className="block font-display font-bold text-xl sm:text-2xl text-[#2D5A27]">5-Star</span>
                  <span className="block text-[10px] uppercase font-mono tracking-wider text-stone-400 mt-1">Contractor Rating</span>
                </div>
              </div>
            </div>

            {/* Handcrafted Visual Card representing logo artwork on fine wood board texture */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group bg-[#1C130F] rounded-3xl p-8 border border-[#5D4037]/30 shadow-2xl overflow-hidden w-full max-w-[380px] aspect-square flex flex-col items-center justify-center text-center">
                {/* Decorative wood slice ring lines */}
                <div className="absolute inset-0 opacity-10 bg-gradient-radial from-[#8D6E63] to-transparent"></div>
                <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full border-4 border-[#5D4037]/25 font-mono text-[9px] py-12 px-6 flex items-center justify-center text-[#8D6E63] select-none uppercase tracking-widest animate-spin-slow">
                  FINEST QUALITY TIMBERS
                </div>

                {/* Big high quality logo representation */}
                <Logo className="h-32 w-32 filter drop-shadow-2xl" showText={false} />

                <div className="mt-6 space-y-1 relative z-10">
                  <h4 className="font-display font-black text-white text-md uppercase tracking-wider">
                    MOHIT PLYWOOD
                  </h4>
                  <p className="text-[11px] text-[#8D6E63] font-mono tracking-widest uppercase">
                    Authentic Timber Sourcing
                  </p>
                  <p className="text-[10px] text-stone-400 mt-2 max-w-[240px] leading-relaxed mx-auto italic">
                    "Look for the branded Star hammer-wrench emblem as a mark of direct-from-mill raw materials"
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Trust credentials Strip */}
      <section className="bg-[#F5F2ED] border-y border-[#EBE6E1] py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#2D5A27]/10 text-[#2D5A27] rounded-xl">
              <Shield className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-sans font-bold text-[#3E362E] text-xs uppercase tracking-wide">
                IS:710 Marine Approved
              </h4>
              <p className="text-[11px] text-[#70645C] mt-0.5 leading-tight">
                Vacuum-pressure core plywood tested for 72 hours.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#2D5A27]/10 text-[#2D5A27] rounded-xl">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-sans font-bold text-[#3E362E] text-xs uppercase tracking-wide">
                Site Direct Logistics
              </h4>
              <p className="text-[11px] text-[#70645C] mt-0.5 leading-tight">
                Bulk delivery across Sikar district and Shekhawati region.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#2D5A27]/10 text-[#2D5A27] rounded-xl">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-sans font-bold text-[#3E362E] text-xs uppercase tracking-wide">
                B2B Contractor Pricing
              </h4>
              <p className="text-[11px] text-[#70645C] mt-0.5 leading-tight">
                Direct trade discounts saving up to 15% on bulk cabinetry.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#2D5A27]/10 text-[#2D5A27] rounded-xl">
              <Flame className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-sans font-bold text-[#3E362E] text-xs uppercase tracking-wide">
                Borer & Termite Security
              </h4>
              <p className="text-[11px] text-[#70645C] mt-0.5 leading-tight">
                Organic chemical infusion guarantees core immunity.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Core Content Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" id="product-categories-section">
        {/* Title details */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
          <span className="text-[10px] font-mono tracking-widest text-[#5D4037] font-semibold bg-[#F5F2ED] border border-[#EBE6E1] px-3.5 py-1 rounded-full uppercase">
            Luxury Furniture Raw Materials
          </span>
          <h2 className="font-serif italic text-3xl sm:text-4xl text-[#3E362E] font-light">
            Curated Structural Wood, Laminates &amp;{" "}
            <span className="font-display font-black not-italic text-[#2D5A27]">
              Architectural Accessories.
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 leading-normal font-sans">
            Our materials feature premium thickness range compliance, rust-roof steel backings, CPVC high pressure pipeline systems, and robust adhesion glues.
          </p>
        </div>

        {/* Dynamic products catalog with filter tabs */}
        <ProductCatalogue onSelectProductForEstimate={handleSelectProductForEstimate} />
      </section>

      {/* Premium Value Proposition Bento Grid */}
      <section className="bg-[#F9F7F5] border-y border-[#EBE6E1] py-20" id="value-proposition-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-[10px] font-mono tracking-widest text-[#8D6E63] font-bold uppercase">
                WHY LEADING BUILDERS TRUST MOHIT
              </span>
              <h3 className="font-serif italic text-3xl sm:text-4xl text-[#3E362E] font-light leading-tight">
                Supplying Premium Construction Stocks Since{" "}
                <span className="font-display font-black not-italic text-[#5D4037]">
                  2016.
                </span>
              </h3>
            </div>
            <div className="lg:col-span-6 text-[#70645C] text-sm space-y-3 leading-relaxed font-sans">
              <p>
                We source our materials directly from specialized raw timber plywood processors and certified hardware manufacturing plants. By keeping middlemen commissions at absolute zero, we offer competitive bulk contractor pricing packages.
              </p>
            </div>
          </div>

          {/* Bento grid configuration with micro interactions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6.5">
            {/* Box 1 */}
            <div className="bg-white border border-[#EBE6E1] rounded-3xl p-6.5 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="bg-[#2D5A27]/10 text-[#2D5A27] p-3 rounded-2xl w-max">
                <CheckCircle className="h-5 w-5 stroke-[2]" />
              </div>
              <div className="mt-12 space-y-2">
                <h4 className="font-display font-bold text-base text-[#3E362E]">
                  IS:710 Vacuum Treated Marine Grade
                </h4>
                <p className="text-[#70645C] text-xs leading-relaxed font-sans">
                  Boasting elite boiling-water resistance, our marine timber sheet is calibrated on all faces for zero thickness deviations. Lifetime termite protection.
                </p>
              </div>
            </div>

            {/* Box 2 */}
            <div className="bg-white border border-[#EBE6E1] rounded-3xl p-6.5 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="bg-[#2D5A27]/10 text-[#2D5A27] p-3 rounded-2xl w-max">
                <Users className="h-5 w-5 stroke-[2]" />
              </div>
              <div className="mt-12 space-y-2">
                <h4 className="font-display font-bold text-base text-[#3E362E]">
                  Carpenter Guild Partner Program
                </h4>
                <p className="text-[#70645C] text-xs leading-relaxed font-sans">
                  We maintain a dedicated trade registration network. Partner carpenters enjoy referral loyalty rewards, physical stock trial priority, and bulk sample books.
                </p>
              </div>
            </div>

            {/* Box 3 */}
            <div className="bg-white border border-[#EBE6E1] rounded-3xl p-6.5 flex flex-col justify-between hover:shadow-md transition-shadow">
              <div className="bg-[#2D5A27]/10 text-[#2D5A27] p-3 rounded-2xl w-max">
                <Truck className="h-5 w-5 stroke-[2]" />
              </div>
              <div className="mt-12 space-y-2">
                <h4 className="font-display font-bold text-base text-[#3E362E]">
                  Site-Direct Logistics Dispatch
                </h4>
                <p className="text-[#70645C] text-xs leading-relaxed font-sans">
                  Avoid costly construction halts. Our fleet same-day delivery drives directly to your building layout, keeping your carpentry crew highly productive.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated Service Areas & Delivery Support Section */}
      <section className="bg-white border-b border-[#EBE6E1] py-20" id="service-areas-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#2C1E18] text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
            {/* Decorative organic shapes */}
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#8D6E63] rounded-full filter blur-[120px] opacity-15"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#2D5A27] rounded-full filter blur-[100px] opacity-10"></div>

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <span className="text-[10px] font-mono tracking-widest text-[#FFE07A] font-bold uppercase bg-[#FFE07A]/10 border border-[#FFE07A]/20 px-3 py-1 rounded-full">
                  🚚 SHEKHAWATI REGION LOGISTICS LOG
                </span>
                <h3 className="font-serif italic text-3xl sm:text-4xl text-white font-light leading-tight">
                  Prompt Direct-to-Site Delivery to{" "}
                  <span className="font-display font-black not-italic text-amber-400">
                    Your Construction Layout.
                  </span>
                </h3>
                <p className="text-stone-300 text-xs sm:text-sm leading-relaxed font-sans">
                  Don't waste fuel traveling across Sikar district to source heavy materials. We run a dedicated logistics fleet delivering calibrated IS:710 Marine boards, thick blockboards, white glue synthetic adhesives, and premium plumbing fittings directly to your site steps.
                </p>

                {/* Delivery Benefits Checklist */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans text-stone-200">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-amber-400 shrink-0" />
                    <span>Moisture-Barrier Protective Loading</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-amber-400 shrink-0" />
                    <span>Same-day Dispatch on Active Stocks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-amber-400 shrink-0" />
                    <span>In-Transit Damage Safeguards</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-amber-400 shrink-0" />
                    <span>Hassle-free Trolley / Cargo Unloading</span>
                  </div>
                </div>
              </div>

              {/* Delivery Service Area Nodes Map details Container */}
              <div className="lg:col-span-6 bg-[#1C130F] rounded-2xl p-6 sm:p-8 border border-[#5D4037]/35 space-y-5">
                <h4 className="text-[#FFE07A] font-mono text-xs uppercase font-extrabold tracking-widest flex items-center gap-2">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></span>
                  Active Delivery Cities &amp; Towns
                </h4>
                <p className="text-[11.5px] text-stone-400 font-sans leading-relaxed">
                  We supply building raw materials across Losal and the entire surrounding Rajasthan trade corridors:
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 text-xs font-sans font-medium">
                  {["Losal City Hub", "Sikar District", "Laxmangarh", "Didwana Route", "Sujangarh", "Nawalgarh", "Fatehpur Town", "Kuchaman Area", "Nechwa Sectors"].map((loc) => (
                    <div key={loc} className="flex items-center gap-1.5 text-stone-200 bg-[#2C1E18] px-3 py-2 rounded-xl border border-stone-850 hover:border-amber-400/30 transition-all">
                      <MapPin className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                      <span className="font-mono text-[10.51px] font-bold whitespace-nowrap">{loc}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-[10px] text-stone-500 font-mono">ORDER STATUS: 🟢 DISPATCH SHED ACTIVE</span>
                  <button
                    onClick={() => scrollTo("store-location-section")}
                    className="text-amber-400 hover:text-white font-sans text-xs font-bold leading-none flex items-center gap-1 transition-colors"
                  >
                    View Showroom Address <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contractor & Carpenter Support Programs Section */}
      <section className="bg-[#FDFCFB] py-20 border-b border-[#EBE6E1]" id="trade-partners-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="text-[10px] font-mono tracking-widest text-[#2D5A27] font-semibold bg-[#2D5A27]/10 border border-[#2D5A27]/20 px-3.5 py-1.5 rounded-full uppercase">
              Professional Partner Corridors
            </span>
            <h2 className="font-serif italic text-3xl sm:text-4xl text-[#3E362E] font-light">
              Supplying Quality Materials for{" "}
              <span className="font-display font-black not-italic text-[#5D4037]">
                Sutars &amp; Builders.
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-normal font-sans">
              Whether you are an independent wood craftsmen running a village shop or a civil builder managing residential towers, we support your timeline.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Column 1: Bulk order and contractor support section */}
            <div className="bg-[#F9F7F5] border border-[#EBE6E1] rounded-3xl p-8 flex flex-col justify-between hover:shadow-lg transition-all hover:border-amber-700/20 group">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-amber-800 bg-amber-100 rounded px-2.5 py-1.5 border border-amber-200">
                    B2B Commercial Accounts
                  </span>
                  <Layers className="h-5 w-5 text-amber-850 shrink-0" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-black text-xl text-stone-900 group-hover:text-amber-850 transition-colors">
                    Bulk Order &amp; Contractor Support
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed font-sans">
                    Engineered support for developers, builders, and large decorators across Rajasthan. Fast quote sheets, tax billing, calibrated core thickness certifications, and scheduled heavy flatbed trucks to keep your projects on budget.
                  </p>
                </div>

                {/* Features included */}
                <div className="space-y-3 pt-2">
                  {[
                    "Wholesale discount brackets on bulk plywood sheets",
                    "Dedicated billing managers & custom order matching",
                    "IS:303 & IS:710 test certificates for municipal filings",
                    "Credit facility limits for registered trade entities"
                  ].map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5 text-xs font-sans text-stone-700">
                      <CheckCircle className="h-4 w-4 text-[#2D5A27] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-stone-250/60 mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-stone-500 uppercase tracking-wider">HOTLINE FOR BUILDERS</span>
                  <a href="tel:+918955071642" className="text-stone-950 font-mono font-bold hover:text-amber-800 transition-colors text-sm">+91 89550 71642</a>
                </div>
                <a
                  href="https://api.whatsapp.com/send?phone=918955071642&text=Hello%20Mohit%20Bhai%2C%20we%20have%20an%20active%20site%20construction%20project%20and%20want%20to%20request%20a%20bulk%20price%20package%20for%20plywood%20and%20materials!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-stone-900 hover:bg-stone-850 text-white font-sans font-bold text-xs py-3.5 px-5 rounded-xl transition-all shadow text-center inline-flex items-center justify-center gap-1.5 focus:outline-none"
                >
                  Request Bulk Price <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Column 2: Carpenter and furniture-maker support section */}
            <div className="bg-[#F9F7F5] border border-[#EBE6E1] rounded-3xl p-8 flex flex-col justify-between hover:shadow-lg transition-all hover:border-amber-700/20 group">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono font-bold uppercase tracking-wider text-[#2D5A27] bg-[#2D5A27]/10 rounded px-2.5 py-1.5 border border-[#2D5A27]/20">
                    Sutar Trade Partnership
                  </span>
                  <Users className="h-5 w-5 text-[#2D5A27] shrink-0" />
                </div>

                <div className="space-y-2">
                  <h3 className="font-display font-black text-xl text-stone-900 group-hover:text-amber-850 transition-colors">
                    Sutar Guild &amp; Carpenter Program
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed font-sans">
                    Created exclusively for local carpenters, wood turners, and modular kitchen crafts-workshops around Sikar. Get actual design display mockups, physical high-gloss sample books to present to homeowners, and loyalty benefits.
                  </p>
                </div>

                {/* Features included */}
                <div className="space-y-3 pt-2">
                  {[
                    "Client showroom access with full-sheet viewing boards",
                    "Referral loyalty incentives paid on registered client walk-ins",
                    "Priority test drive for next-generation auto soft-close hinges",
                    "Complimentary trade catalogs & handle specimens booklets"
                  ].map((feat) => (
                    <div key={feat} className="flex items-start gap-2.5 text-xs font-sans text-stone-700">
                      <CheckCircle className="h-4 w-4 text-[#2D5A27] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-stone-250/60 mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <div className="flex flex-col">
                  <span className="text-[10px] font-mono text-stone-500 uppercase tracking-wider">WHATSAPP PARTNER DESK</span>
                  <a href="https://api.whatsapp.com/send?phone=918955071642&text=Hello%20Mohit%20Bhai%2C%20I%20am%20a%20carpenter%20near%20Sikar%20region%20and%20want%20to%20register%20in%20your%20Sutar%20guild%20partner%20program!" className="text-stone-950 font-mono font-bold hover:text-amber-800 transition-colors text-sm">Register as Partner</a>
                </div>
                <a
                  href="https://api.whatsapp.com/send?phone=918955071642&text=Hello%20Mohit%20Bhai%2C%20I%20am%20a%20carpenter%20near%20Sikar%20region%20and%20want%20to%20register%20in%20your%20Sutar%20guild%20partner%20program!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#2D5A27] hover:bg-[#20401c] text-white font-sans font-bold text-xs py-3.5 px-5 rounded-xl transition-all shadow text-center inline-flex items-center justify-center gap-1.5 focus:outline-none"
                >
                  Contact on WhatsApp <MessageSquare className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B2B Calculator & Estimate Generator section */}
      <section className="bg-[#F5F2ED] py-24 border-b border-[#EBE6E1]" id="cost-estimator-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="text-[10px] font-mono tracking-widest text-[#5D4037] font-semibold bg-white border border-[#EBE6E1] px-3.5 py-1 rounded-full uppercase">
              Wholesale Pricing Calculator
            </span>
            <h2 className="font-serif italic text-3xl sm:text-4xl text-[#3E362E] font-light">
              Build an Instant BWP Plywood &amp;{" "}
              <span className="font-display font-bold not-italic text-[#2D5A27] animate-pulse">
                Hardware Estimate.
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-[#70645C] leading-normal font-sans">
              No phone confirmation needed. Generate your bill with customized options, input quantities, and send directly to Mohit Bhai on WhatsApp to finalize trade discounts.
            </p>
          </div>

          <BulkEstimator />
        </div>
      </section>

      {/* Digital Specimen Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20" id="digital-specimen-section">
        <div className="border border-[#EBE6E1] bg-white rounded-3xl p-6 sm:p-8 lg:p-10 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-44 h-44 bg-[#8D6E63] rounded-full filter blur-[100px] opacity-10"></div>
          {/* Internal Gallery */}
          <ShowroomGallery />
        </div>
      </section>

      {/* Customer Trust Reviews Testimonials */}
      <section className="bg-[#2C1E18] text-white py-24 relative overflow-hidden" id="testimonials-section">
        <div className="absolute top-0 left-0 w-80 h-80 bg-[#8D6E63] rounded-full filter blur-[180px] opacity-15"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="text-[10px] font-mono tracking-widest text-[#FDFCFB] font-bold uppercase border border-[#5D4037]/60 bg-[#1C130F] px-4 py-1.5 rounded-full">
              CARPENTER, CONTRACTOR & HOME OWNER LOVE
            </span>
            <h2 className="font-serif italic text-3xl sm:text-4xl text-[#FDFCFB]/90 font-light">
              What Local Builders Say About{" "}
              <span className="font-display font-black not-italic text-white">
                Mohit Plywood.
              </span>
            </h2>
          </div>

          {/* Review Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {REVIEWS.map((rev) => (
              <div
                key={rev.id}
                className="bg-[#1C130F] border border-[#5D4037]/25 rounded-3xl p-6.5 sm:p-8 flex flex-col justify-between relative hover:border-[#2D5A27]/30 transition-colors"
                id={`customer-testimonial-card-${rev.id}`}
              >
                <Quote className="absolute top-6 right-6 h-10 w-10 text-stone-850 shrink-0 opacity-20" />
                
                <div className="space-y-4 relative z-10">
                  <div className="flex gap-1 text-[#8D6E63]">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <Star key={i} className="h-4.5 w-4.5 fill-[#8D6E63]" />
                    ))}
                  </div>
                  <p className="text-stone-300 text-xs sm:text-sm leading-relaxed italic font-sans">
                    "{rev.text}"
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#5D4037]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
                  <div>
                    <h4 className="font-display font-bold text-sm text-[#FDFCFB]">{rev.name}</h4>
                    <p className="text-[10px] uppercase font-mono tracking-widest text-[#8D6E63] mt-1">
                      {rev.role} • {rev.location}
                    </p>
                  </div>
                  <span className="text-[10px] font-mono bg-stone-900/40 text-stone-350 py-1 px-2.5 rounded font-bold">
                    Project: {rev.projectCompleted.split(" (")[0]}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location / Contact details */}
      <section className="bg-white py-24 border-b border-stone-200" id="store-location-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactSection />
        </div>
      </section>

      {/* Expandable FAQs Accordion */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-20" id="faqs-accordion-panel">
        <div className="text-center space-y-3 mb-12">
          <HelpCircle className="h-8 w-8 text-amber-800 mx-auto stroke-[1.5] mb-2" />
          <h3 className="font-serif italic text-3xl font-light text-stone-900">
            Frequently Asked{" "}
            <span className="font-display font-black not-italic text-stone-950">
              Questions.
            </span>
          </h3>
          <p className="text-stone-600 text-xs sm:text-sm font-sans">
            Need guidance regarding timber specs or site logistics schedules?
          </p>
        </div>

        <div className="space-y-3">
          {FAQ_LIST.map((faq, idx) => (
            <div
              key={idx}
              className="bg-white border border-stone-200 rounded-2xl overflow-hidden transition-all shadow-xs"
            >
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full text-left font-sans font-bold text-xs sm:text-sm text-stone-900 p-5 focus:outline-none flex justify-between items-center gap-4 cursor-pointer select-none hover:bg-stone-50"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`h-4.5 w-4.5 text-stone-500 transition-transform shrink-0 ${
                    activeFaq === idx ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {activeFaq === idx && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: "auto" }}
                    exit={{ height: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 border-t border-stone-100 pt-3 text-xs sm:text-sm leading-relaxed text-stone-600 font-sans">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      {/* Brand Footer elements */}
      <footer className="bg-stone-900 text-stone-300 pt-16 pb-8 border-t border-stone-800 font-sans select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Logo Block */}
          <div className="space-y-4">
            <Logo className="h-10.5 w-10.5" theme="dark" />
            <p className="text-xs text-stone-400 leading-relaxed font-sans pr-4 pt-1">
              {BRAND_TAGLINE}. We process fine architectural hardware, premium modular kitchen fittings, waterproof plywood materials, and adhesives for the Sikar and Shekhawati district builders.
            </p>
            <div className="flex gap-3 text-xs pt-1">
              <span className="text-[#e2b144] font-bold">★ SOURCED DIRECT</span>
              <span className="text-stone-500">|</span>
              <span className="text-[#e2b144] font-bold">★ ZERO DEFECTS</span>
            </div>
          </div>

          {/* Sub Products navigation links */}
          <div className="space-y-4">
            <h4 className="font-display font-medium text-stone-200 text-xs tracking-wider uppercase">
              Showroom Inventory
            </h4>
            <div className="flex flex-col gap-2.5 text-xs text-stone-400">
              <button onClick={() => scrollTo("product-categories-section")} className="hover:text-[#ffe07a] text-left">
                IS:710 Waterproof Plywood
              </button>
              <button onClick={() => scrollTo("product-categories-section")} className="hover:text-[#ffe07a] text-left">
                Super Matte Laminates (1.2mm)
              </button>
              <button onClick={() => scrollTo("product-categories-section")} className="hover:text-[#ffe07a] text-left">
                Hydraulic Auto-Soft Close Hinges
              </button>
              <button onClick={() => scrollTo("product-categories-section")} className="hover:text-[#ffe07a] text-left">
                CPVC Leak-Proof Pressure Pipes
              </button>
              <button onClick={() => scrollTo("product-categories-section")} className="hover:text-[#ffe07a] text-left">
                Fevicol Structural White Glue PVA
              </button>
            </div>
          </div>

          {/* Localized SEO supplier nodes description */}
          <div className="space-y-4">
            <h4 className="font-display font-medium text-stone-200 text-xs tracking-wider uppercase">
              Local Delivery Corridors
            </h4>
            <div className="text-xs leading-relaxed text-stone-400 space-y-2">
              <p>
                Our specialized freight transit containers provide direct site unloading to construction layouts across the following Rajasthani towns:
              </p>
              <div className="grid grid-cols-2 gap-1 font-mono text-[10.5px]">
                <span>• Losal Hub</span>
                <span>• Sikar City</span>
                <span>• Laxmangarh</span>
                <span>• Sujangarh</span>
                <span>• Didwana Route</span>
                <span>• Nawalgarh Sectors</span>
              </div>
            </div>
          </div>

          {/* Quick contact panel */}
          <div className="space-y-4 bg-stone-950 p-5 rounded-2xl border border-stone-800">
            <h4 className="font-display font-medium text-stone-200 text-xs tracking-wider uppercase border-b border-stone-850 pb-2">
              Quick B2B Contact
            </h4>
            <div className="space-y-3 font-sans text-xs">
              <p className="text-stone-400 leading-snug">
                Connect with Mohit Bhai directly for wholesale quotation, stock verification, and custom dimension cutting.
              </p>
              <div className="pt-1.5 space-y-2 font-mono">
                <a href="tel:+918955071642" className="flex items-center gap-2 text-[#FFE07A] font-bold text-[13px]">
                  <Phone className="h-4 w-4 shrink-0" /> +91 89550 71642
                </a>
                <span className="flex items-center gap-2 text-stone-400">
                  <MapPin className="h-4 w-4 shrink-0" /> Didwana Road, Losal
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Lower footer copyright */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-stone-800 text-center text-xs text-stone-500">
          <p>
            © {new Date().getFullYear()} Mohit Plywood. All rights reserved. Sourced direct &amp; certified in Sikar &amp; Shekhawati region, Rajasthan.
          </p>
        </div>
      </footer>

      {/* The Strategic Overlay component targeting owners and conversion experts */}
      <StrategistOverlay />
    </div>
  );
}
