/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { MapPin, Phone, MessageSquare, Clock, ShieldCheck, Mail, Navigation, ToggleLeft, ToggleRight } from "lucide-react";

export default function ContactSection() {
  const [mapLayer, setMapLayer] = useState<"standard" | "delivery">("standard");

  const localNodes = [
    { name: "Sikar City Hub", type: "Active Delivery", coords: "top-1/4 left-1/3" },
    { name: "Laxmangarh", type: "Delivery Node", coords: "top-1/3 left-1/12" },
    { name: "Sujangarh Corridor", type: "Delivery Node", coords: "top-1/2 left-1/4" },
    { name: "Didwana Route", type: "Logistics Node", coords: "top-2/5 left-1/2" },
    { name: "Mohit Store Losal", type: "Store Location", coords: "top-2/3 left-1/2", highlight: true }
  ];

  return (
    <div className="font-sans grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" id="store-location-panel">
      {/* Contact Details Column */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-6">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-bold font-sans">
            <Clock className="h-3.5 w-3.5" /> <span>Direct-to-Site Fulfillment</span>
          </div>

          <h3 className="font-display font-black text-3xl text-stone-900 leading-tight tracking-tight">
            Stop by Our Luxury Showroom or Request Delivery
          </h3>
          <p className="text-sm text-stone-600 leading-relaxed font-sans">
            Need physical luxury laminates block matching your house decor plans, or looking to inspect solid timber grain density? Register your requirements with Mohit Bhai. We serve developers, contractors, and elite carpenters (Sutars) across the entire Shekhawati region.
          </p>

          <div className="space-y-4 pt-2">
            {/* Address Info */}
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-stone-100 text-stone-700 rounded-xl shrink-0">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wide text-stone-500">Warehouse Store Address</h4>
                <p className="text-sm text-stone-950 font-bold mt-1 leading-normal font-sans">
                  Mohit Plywood,<br />
                  Didwana Road, Near Main Market,<br />
                  Losal, Sikar District, Rajasthan - 332025.
                </p>
              </div>
            </div>

            {/* Direct Phone */}
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-stone-100 text-stone-700 rounded-xl shrink-0">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wide text-stone-500">Store Frontline / Bulk Billing</h4>
                <p className="text-sm text-stone-950 font-mono font-black mt-1 leading-normal">
                  <a href="tel:+918955071642" className="hover:text-amber-800 transition-colors">
                    +91 89550 71642
                  </a>
                </p>
              </div>
            </div>

            {/* Operation Hours */}
            <div className="flex gap-4 items-start">
              <div className="p-3 bg-stone-150 text-stone-600 rounded-xl shrink-0">
                <Clock className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wide text-stone-500">Store Hours</h4>
                <p className="text-sm text-stone-850 mt-1 leading-normal font-sans font-semibold">
                  Monday to Sunday: <span className="text-[#2D5A27] font-bold">9:00 AM – 8:30 PM</span><br />
                  <span className="text-emerald-700 font-bold text-xs uppercase tracking-wider flex items-center gap-1.5 mt-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                    Open All 7 Days (Now Open on Sundays for your convenience!)
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action button card */}
        <div className="bg-amber-500/10 border border-amber-500/20 p-5 rounded-2xl flex flex-col sm:flex-row items-center gap-4">
          <div className="p-3 bg-white text-amber-950 rounded-xl shrink-0 shadow-xs">
            <ShieldCheck className="h-6 w-6 stroke-[2]" />
          </div>
          <div>
            <h5 className="font-sans font-bold text-stone-900 text-sm">
              Same-Day Site Delivery Fleet
            </h5>
            <p className="text-[11px] text-stone-600 font-sans mt-0.5 leading-relaxed">
              We operate multiple high-volume freight containers. Secure peace of mind as materials arrive undamaged directly inside the building layout.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Map Visualizer Column */}
      <div className="lg:col-span-7 bg-stone-900 rounded-3xl overflow-hidden relative border border-stone-800 shadow-xl flex flex-col justify-between p-6 text-white min-h-[380px]">
        {/* Background Grid Pattern simulating a luxury dark UI map blueprint */}
        <div className="absolute inset-0 bg-stone-950 opacity-40"></div>
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: "radial-gradient(ellipse at 50% 50%, #44403c 1px, transparent 1px)",
            backgroundSize: "24px 24px"
          }}
        ></div>

        {/* Custom Decorative Mock Map Roads & Delivery Corridors */}
        <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          {/* Main Highway artery connecting Thane corridor, Kalyan, Dombivli, down to Ambernath */}
          <path d="M 50,110 Q 150,130 200,105 T 320,180 T 400,260 T 500,320" fill="none" stroke="#f59e0b" strokeWidth="3" strokeDasharray="6,4" />
          <path d="M 200,105 L 180,320" fill="none" stroke="#78716c" strokeWidth="2" />
          <path d="M 50,225 L 340,225" fill="none" stroke="#78716c" strokeWidth="1.5" />
          
          {/* Active Logistics delivery rings */}
          {mapLayer === "delivery" && (
            <>
              <circle cx="280" cy="225" r="90" fill="none" stroke="#10b981" strokeWidth="1.5" strokeDasharray="3,3" className="animate-spin-slow" />
              <circle cx="280" cy="225" r="150" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="5,5" />
            </>
          )}
        </svg>

        {/* Map Header / Controller Overlay */}
        <div className="relative z-10 flex items-center justify-between pointer-events-auto">
          <div className="flex items-center gap-2 bg-stone-950/80 px-3 py-1.5 rounded-lg border border-stone-800">
            <Navigation className="h-4 w-4 text-amber-500 animate-pulse" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
              Shekhawati - Losal Logistics Radar
            </span>
          </div>

          {/* Toggle Map Mode */}
          <button
            onClick={() => setMapLayer(mapLayer === "standard" ? "delivery" : "standard")}
            className="flex items-center gap-1.5 bg-stone-900 border border-stone-700 rounded-lg py-1 px-2 text-[10px] text-stone-300 hover:text-white transition-all cursor-pointer focus:outline-none focus:ring-1 focus:ring-amber-500"
          >
            <span>Show Delivery Coverage</span>
            {mapLayer === "delivery" ? (
              <ToggleRight className="h-4.5 w-4.5 text-emerald-400 fill-emerald-400/20" />
            ) : (
              <ToggleLeft className="h-4.5 w-4.5 text-stone-500" />
            )}
          </button>
        </div>

        {/* Interactive nodes rendered inside Map coordinates */}
        <div className="relative w-full h-[240px] pointer-events-auto">
          {localNodes.map((node, index) => (
            <div
              key={index}
              className={`absolute transition-all duration-300 ${node.coords} transform -translate-x-1/2 -translate-y-1/2 z-10 group`}
            >
              <div className="relative flex flex-col items-center">
                {/* Pointer Dot */}
                <div
                  className={`relative h-4.5 w-4.5 rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-125 ${
                    node.highlight
                      ? "bg-amber-500 border-2 border-white ring-4 ring-amber-500/30 animate-bounce"
                      : "bg-stone-500 border border-stone-700 group-hover:bg-amber-400"
                  }`}
                >
                  {node.highlight && <div className="h-2 w-2 rounded-full bg-stone-950"></div>}
                </div>

                {/* Node Label Popover */}
                <div className="mt-2.5 bg-stone-950/95 border border-stone-800 rounded-md px-2.5 py-1 text-center pointer-events-none shadow-xl">
                  <span className="block font-sans font-bold text-[10.5px] tracking-wide whitespace-nowrap text-stone-100">
                    {node.name}
                  </span>
                  <span className="block text-[8px] font-mono uppercase tracking-wider text-stone-400 mt-0.5">
                    {node.type}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Map Footer / Directions panel */}
        <div className="relative z-10 bg-stone-950/90 border border-stone-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 pointer-events-auto mt-2">
          <div className="flex gap-2.5">
            <div className="p-2 bg-stone-850 rounded-xl text-amber-500 mt-0.5 shrink-0 border border-stone-800">
              <MapPin className="h-4.5 w-4.5" />
            </div>
            <div>
              <h5 className="font-display font-medium text-xs text-white">Need exact GPS coordinates?</h5>
              <p className="text-[10.5px] text-stone-400 mt-0.5 leading-normal">
                Located on Didwana Road, Losal, Sikar. Just a 2-minute walk from the Losal Bus Stand. Ample parking & trolley access!
              </p>
            </div>
          </div>

          <a
            href="https://maps.google.com/?q=Mohit+Plywood+Losal+Sikar"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto text-center bg-stone-100 hover:bg-stone-200 text-stone-950 font-display font-bold text-[10px] uppercase tracking-wider shrink-0 py-2.5 px-4 rounded-xl transition-all shadow-md focus:outline-none focus:ring-1 focus:ring-white"
          >
            Open in Google Maps
          </a>
        </div>
      </div>
    </div>
  );
}
