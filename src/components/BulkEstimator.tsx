/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { Calculator, FileSpreadsheet, Send, Printer, RotateCcw, CheckCircle2 } from "lucide-react";

interface EstimatorItem {
  id: string;
  name: string;
  category: string;
  baseRate: number;
  unit: string;
  optionsLabel: string;
  options: { label: string; rateMultiplier: number }[];
}

const ESTIMATOR_CATALOG: EstimatorItem[] = [
  {
    id: "est-ply-710",
    name: "3. Marine Plywood (IS:710 BWP Grade)",
    category: "Plywood",
    baseRate: 105, // per sq ft
    unit: "Sq. Ft. (Standard 8x4 Sheet = 32 Sq.Ft.)",
    optionsLabel: "Select Thickness",
    options: [
      { label: "25mm Core Heavy Counter (₹165/sq.ft)", rateMultiplier: 1.57 },
      { label: "19mm Heavy Bedding (₹145/sq.ft)", rateMultiplier: 1.38 },
      { label: "16mm Standard Cabinetry (₹130/sq.ft)", rateMultiplier: 1.24 },
      { label: "12mm Shelving & Backs (₹105/sq.ft)", rateMultiplier: 1.0 },
      { label: "9mm Wardrobe Backers (₹85/sq.ft)", rateMultiplier: 0.81 },
      { label: "6mm Light Accent Panelling (₹65/sq.ft)", rateMultiplier: 0.62 }
    ]
  },
  {
    id: "est-ply-comm",
    name: "1. Commercial MR Grade Plywood",
    category: "Plywood",
    baseRate: 65, // per sq ft
    unit: "Sq. Ft. (Standard 8x4 Sheet = 32 Sq.Ft.)",
    optionsLabel: "Select Thickness",
    options: [
      { label: "25mm Extra Rigid (₹115/sq.ft)", rateMultiplier: 1.77 },
      { label: "19mm Wardrobe Frame (₹95/sq.ft)", rateMultiplier: 1.46 },
      { label: "12mm Shelving (₹65/sq.ft)", rateMultiplier: 1.0 },
      { label: "6mm Thin Partition (₹45/sq.ft)", rateMultiplier: 0.69 },
      { label: "4mm Lightweight Backer (₹35/sq.ft)", rateMultiplier: 0.54 }
    ]
  },
  {
    id: "est-ply-block",
    name: "6. Solid Wood Core Block Board",
    category: "Plywood",
    baseRate: 85, // per sq ft
    unit: "Sq. Ft. (Standard 8x4 Sheet = 32 Sq.Ft.)",
    optionsLabel: "Select Thickness",
    options: [
      { label: "25mm Extra Strong Doors (₹135/sq.ft)", rateMultiplier: 1.59 },
      { label: "19mm Standard Vertical Panel (₹95/sq.ft)", rateMultiplier: 1.12 },
      { label: "18mm General Furniture (₹85/sq.ft)", rateMultiplier: 1.0 },
      { label: "16mm Interior Partition (₹75/sq.ft)", rateMultiplier: 0.88 }
    ]
  },
  {
    id: "est-lam-mate",
    name: "Luxury Laminates & Micas (Standard 8x4 Size)",
    category: "Laminates",
    baseRate: 2200, // per sheet
    unit: "Sheets (Standard 8x4 size)",
    optionsLabel: "Select Grade Finish",
    options: [
      { label: "2. Matte Solid / Anti-Fingerprint (1.2mm) (₹3200/sheet)", rateMultiplier: 1.45 },
      { label: "9. High-Gloss Decorative Tones (1.2mm) (₹2800/sheet)", rateMultiplier: 1.27 },
      { label: "1. Woodgrain Embossed Timber Texture (₹2600/sheet)", rateMultiplier: 1.18 },
      { label: "4. Marble / Stone Finish Slate Look (₹2500/sheet)", rateMultiplier: 1.14 },
      { label: "8. Suede / Soft-Touch Velvet Feel (₹2200/sheet)", rateMultiplier: 1.0 },
      { label: "5. Fabric / Textile Linen Weave (₹2100/sheet)", rateMultiplier: 0.95 },
      { label: "3. Glossy Solid Vibrant Color (₹1950/sheet)", rateMultiplier: 0.89 },
      { label: "Standard Backer Liner White (0.8mm) (₹850/sheet)", rateMultiplier: 0.39 }
    ]
  },
  {
    id: "est-adh-fev",
    name: "Fevicol SH - Classic Wood Adhesive",
    category: "Adhesives",
    baseRate: 290, // per kg
    unit: "Kilograms (kg)",
    optionsLabel: "Select Container Weight",
    options: [
      { label: "50 Kg Professional Industrial Barrel (₹240/kg)", rateMultiplier: 0.83 },
      { label: "20 Kg Contractor Heavy Bucket (₹265/kg)", rateMultiplier: 0.91 },
      { label: "10 Kg Medium Workshop Tub (₹280/kg)", rateMultiplier: 0.97 },
      { label: "5 Kg Standard Home Tub (₹290/kg)", rateMultiplier: 1.0 },
      { label: "1 Kg Minor Assembly Tub (₹325/kg)", rateMultiplier: 1.12 }
    ]
  },
  {
    id: "est-adh-marine",
    name: "Fevicol Marine - 100% Waterproof Adhesive",
    category: "Adhesives",
    baseRate: 330, // per kg
    unit: "Kilograms (kg)",
    optionsLabel: "Select Container Weight",
    options: [
      { label: "20 Kg Heavy Duty Waterproof Bucket (₹290/kg)", rateMultiplier: 0.88 },
      { label: "5 Kg Bathroom & Kitchen Tub (₹320/kg)", rateMultiplier: 0.97 },
      { label: "2 Kg Medium Site Jar (₹330/kg)", rateMultiplier: 1.0 },
      { label: "1 Kg Compact Site Tub (₹355/kg)", rateMultiplier: 1.08 }
    ]
  },
  {
    id: "est-adh-heatx",
    name: "Fevicol HeatX - High Heat-Resistant Adhesive",
    category: "Adhesives",
    baseRate: 360, // per kg
    unit: "Kilograms (kg)",
    optionsLabel: "Select Container Weight",
    options: [
      { label: "50 Kg Commercial Mass Curing Barrel (₹295/kg)", rateMultiplier: 0.82 },
      { label: "20 Kg Fast-Setting Workshop Bucket (₹320/kg)", rateMultiplier: 0.89 },
      { label: "5 Kg Standard Soft-Close Assembly Tub (₹350/kg)", rateMultiplier: 0.97 },
      { label: "1 Kg Fast Edge-Banding Tub (₹360/kg)", rateMultiplier: 1.0 }
    ]
  },
  {
    id: "est-hard-hinge",
    name: "SilentForce SS304 Hydraulic Soft-Close Hinge",
    category: "Hardware",
    baseRate: 155, // per piece
    unit: "Pieces",
    optionsLabel: "Hinge Overlay Type",
    options: [
      { label: "Full-Overlay Auto-Clip (₹180/pc)", rateMultiplier: 1.16 },
      { label: "Half-Overlay Middle Partition (₹155/pc)", rateMultiplier: 1.0 },
      { label: "Inset Inner Shutters (₹165/pc)", rateMultiplier: 1.06 }
    ]
  },
  {
    id: "est-hard-slide",
    name: "SleekLine Soft-Close Telescopic Drawer Slide",
    category: "Hardware",
    baseRate: 450, // per set
    unit: "Sets (Pair for 1 Drawer)",
    optionsLabel: "Slide Slide-Length",
    options: [
      { label: "20 Inches Heavy Deep Drawers (₹550/set)", rateMultiplier: 1.22 },
      { label: "16 Inches Standard Kitchen (₹450/set)", rateMultiplier: 1.0 },
      { label: "12 Inches Compact Workdesk (₹380/set)", rateMultiplier: 0.84 }
    ]
  },
  {
    id: "est-screw-wood",
    name: "Anti-Slip Zinc Coated Star Wood Screws",
    category: "Fasteners",
    baseRate: 2.20, // per screw
    unit: "Box (500 Pieces per box)",
    optionsLabel: "Select Size length",
    options: [
      { label: "2.0 Inch Cabinet Mounting (₹1200/box)", rateMultiplier: 1.09 },
      { label: "1.5 Inch Frame Anchor (₹1100/box)", rateMultiplier: 1.0 },
      { label: "1.0 Inch Hinge Installation (₹880/box)", rateMultiplier: 0.8 }
    ]
  }
];

export default function BulkEstimator() {
  const [selectedProductId, setSelectedProductId] = useState<string>(ESTIMATOR_CATALOG[0].id);
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(10);
  
  // Client Metadata for Quote
  const [clientName, setClientName] = useState<string>("");
  const [clientPhone, setClientPhone] = useState<string>("");
  const [clientRole, setClientRole] = useState<string>("Contractor");
  const [discountPercent, setDiscountPercent] = useState<number>(0);

  // Added/Estimated line items
  const [lineItems, setLineItems] = useState<{
    id: string;
    productName: string;
    optionLabel: string;
    quantity: number;
    unitPrice: number;
    unit: string;
    totalPrice: number;
  }[]>([
    {
      id: "line-1",
      productName: "IS:710 Marine Grade Waterproof Plywood",
      optionLabel: "16mm Standard Cabinetry (₹122/sq.ft)",
      quantity: 320, // sq ft -> 10 sheets is 320
      unitPrice: 122,
      unit: "Sq. Ft.",
      totalPrice: 39040
    },
    {
      id: "line-2",
      productName: "Super-Matte Anti-Fingerprint Mica (1.2mm)",
      optionLabel: "Luxury Suede Finish Matte (₹2400/sheet)",
      quantity: 8,
      unitPrice: 2400,
      unit: "Sheets",
      totalPrice: 19200
    },
    {
      id: "line-3",
      productName: "SilentForce SS304 Hydraulic Soft-Close Hinge",
      optionLabel: "Full-Overlay Auto-Clip (₹180/pc)",
      quantity: 50,
      unitPrice: 180,
      unit: "Pieces",
      totalPrice: 9000
    }
  ]);

  const [estimateSaved, setEstimateSaved] = useState<boolean>(false);

  const selectedProduct = useMemo(() => {
    return ESTIMATOR_CATALOG.find((p) => p.id === selectedProductId) || ESTIMATOR_CATALOG[0];
  }, [selectedProductId]);

  const activeOption = useMemo(() => {
    return selectedProduct.options[selectedOptionIndex] || selectedProduct.options[0];
  }, [selectedProduct, selectedOptionIndex]);

  const computedUnitRate = useMemo(() => {
    // If it's plywood, base rate is sq ft, let's round
    return Math.round(selectedProduct.baseRate * activeOption.rateMultiplier);
  }, [selectedProduct, activeOption]);

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (quantity <= 0) return;

    const unitAbbreviation = selectedProduct.id === "est-ply-710" ? "Sq. Ft." : 
                           selectedProduct.id === "est-screw-wood" ? "Boxes" : 
                           selectedProduct.unit.split(" ")[0];

    // Check if line item with identical combination already exists to merge
    const existingIndex = lineItems.findIndex(
      (item) => item.productName === selectedProduct.name && item.optionLabel === activeOption.label
    );

    if (existingIndex > -1) {
      const updated = [...lineItems];
      updated[existingIndex].quantity += quantity;
      updated[existingIndex].totalPrice = updated[existingIndex].quantity * updated[existingIndex].unitPrice;
      setLineItems(updated);
    } else {
      setLineItems([
        ...lineItems,
        {
          id: `line-${Date.now()}`,
          productName: selectedProduct.name,
          optionLabel: activeOption.label,
          quantity: quantity,
          unitPrice: computedUnitRate,
          unit: unitAbbreviation,
          totalPrice: quantity * computedUnitRate
        }
      ]);
    }
    setEstimateSaved(false);
  };

  const removeItem = (id: string) => {
    setLineItems(lineItems.filter((item) => item.id !== id));
    setEstimateSaved(false);
  };

  const clearEstimate = () => {
    setLineItems([]);
    setDiscountPercent(0);
    setEstimateSaved(false);
  };

  // Calculations
  const grossTotal = useMemo(() => {
    return lineItems.reduce((acc, item) => acc + item.totalPrice, 0);
  }, [lineItems]);

  const calculatedDiscountAmount = useMemo(() => {
    return Math.round((grossTotal * discountPercent) / 100);
  }, [grossTotal, discountPercent]);

  const taxAmountEstimate = useMemo(() => {
    // Standard GST on industrial items/timber varies, mock an 18% reference estimate or keep pre-tax and tax split
    return Math.round((grossTotal - calculatedDiscountAmount) * 0.18);
  }, [grossTotal, calculatedDiscountAmount]);

  const netTotal = useMemo(() => {
    return grossTotal - calculatedDiscountAmount + taxAmountEstimate;
  }, [grossTotal, calculatedDiscountAmount, taxAmountEstimate]);

  // Handle WhatsApp Link Generator
  const sendWhatsAppQuote = () => {
    const contactName = clientName.trim() || "Valued Customer";
    const phoneDetail = clientPhone.trim() ? ` (Ph: ${clientPhone})` : "";
    
    let message = `*MOHIT PLYWOOD - BULK ENQUIRY*\n`;
    message += `--------------------------------------\n`;
    message += `*Client Details:*\n`;
    message += `👤 Name: ${contactName}\n`;
    message += `📱 Profession: ${clientRole}${phoneDetail}\n\n`;
    message += `*Requested Materials:* \n`;
    
    lineItems.forEach((item, idx) => {
      message += `${idx + 1}. *${item.productName}*\n`;
      message += `   Type: ${item.optionLabel}\n`;
      message += `   Qty: ${item.quantity} ${item.unit} @ ₹${item.unitPrice}\n`;
      message += `   Subtotal: ₹${item.totalPrice.toLocaleString("en-IN")}\n\n`;
    });

    message += `--------------------------------------\n`;
    message += `*Gross Material Total:* ₹${grossTotal.toLocaleString("en-IN")}\n`;
    if (discountPercent > 0) {
      message += `*Trade Discount (${discountPercent}%):* -₹${calculatedDiscountAmount.toLocaleString("en-IN")}\n`;
    }
    message += `*Estimated GST (18% Reference):* ₹${taxAmountEstimate.toLocaleString("en-IN")}\n`;
    message += `*Estimated Grand Total:* ₹${netTotal.toLocaleString("en-IN")}\n\n`;
    message += `_Please confirm stock availability, site shipping delivery transit times, and finalize our wholesale discount!_`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=918955071642&text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
    setEstimateSaved(true);
  };

  return (
    <div className="bg-white rounded-3xl border border-[#EBE6E1] shadow-xl overflow-hidden font-sans">
      <div className="bg-[#2C1E18] px-6 py-8 text-white relative border-b border-[#5D4037]/20">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[#8D6E63] rounded-full filter blur-[80px] opacity-15"></div>
        <div className="flex items-center gap-3">
          <div className="p-3.5 bg-[#2D5A27] rounded-full text-white font-bold shadow-lg shadow-[#2D5A27]/20 animate-pulse">
            <Calculator className="h-5 w-5 stroke-[2]" />
          </div>
          <div>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#FDFCFB] tracking-tight">
              B2B Material Estimate Generator
            </h3>
            <p className="text-xs text-[#EBE6E1] mt-1 font-mono uppercase tracking-wider">
              Calculate sheets, hinges, adhesives & get wholesale prices
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Estimator Form Column */}
        <div className="lg:col-span-12 xl:col-span-5 flex flex-col gap-6">
          <div className="border border-[#EBE6E1] bg-[#F9F7F5] p-5 rounded-2xl">
            <h4 className="font-display font-semibold text-[#5D4037] text-sm tracking-wide uppercase mb-3.5 border-b border-[#EBE6E1] pb-2">
              Step 1: Input Client Information
            </h4>
            <div className="grid grid-cols-1 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#70645C] uppercase tracking-widest mb-1.5">
                  Your Full Name / Business Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ramesh Carpentry or K.R. Builders"
                  className="w-full bg-white border border-[#EBE6E1] text-[#3E362E] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2D5A27] focus:border-[#2D5A27] transition-all placeholder:text-stone-400"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#70645C] uppercase tracking-widest mb-1.5">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="e.g. 98450XXXXX"
                    className="w-full bg-white border border-[#EBE6E1] text-[#3E362E] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2D5A27] focus:border-[#2D5A27] transition-all placeholder:text-stone-400"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#70645C] uppercase tracking-widest mb-1.5">
                    Buyer Category
                  </label>
                  <select
                    className="w-full bg-white border border-[#EBE6E1] text-[#3E362E] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2D5A27] focus:border-[#2D5A27] transition-all h-[42px]"
                    value={clientRole}
                    onChange={(e) => {
                      setClientRole(e.target.value);
                      if (e.target.value === "Builder") setDiscountPercent(15);
                      else if (e.target.value === "Contractor") setDiscountPercent(10);
                      else if (e.target.value === "Carpenter") setDiscountPercent(12);
                      else setDiscountPercent(0);
                    }}
                  >
                    <option value="Builder">Builder (15% Auto Off)</option>
                    <option value="Contractor">Contractor (10% Auto Off)</option>
                    <option value="Carpenter">Carpenter Guild (12% Auto Off)</option>
                    <option value="Interior Designer">Interior Decorator (10%)</option>
                    <option value="Homeowner">Home Owner (Standard)</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleAddProduct} className="border border-[#EBE6E1] bg-[#FDFCFB] p-5 rounded-2xl flex flex-col gap-4 shadow-xs">
            <h4 className="font-display font-semibold text-[#5D4037] text-sm tracking-wide uppercase mb-1 border-b border-[#EBE6E1] pb-2 flex items-center justify-between">
              <span>Step 2: Add Branded Materials</span>
              <span className="text-[10px] font-mono bg-[#2D5A27]/10 text-[#2D5A27] px-2 py-0.5 rounded-full font-bold">LIVE STOCKS</span>
            </h4>

            <div>
              <label className="block text-xs font-semibold text-[#70645C] uppercase tracking-widest mb-1.5">
                Select Materials
              </label>
              <select
                className="w-full bg-white border border-[#EBE6E1] text-[#3E362E] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2D5A27] focus:border-[#2D5A27] transition-all h-[42px]"
                value={selectedProductId}
                onChange={(e) => {
                  setSelectedProductId(e.target.value);
                  setSelectedOptionIndex(0);
                  // set sensible default quantity
                  if (e.target.value === "est-ply-710") setQuantity(320); // 10 sheets is 320 sqft
                  else if (e.target.value === "est-screw-wood") setQuantity(2);
                  else if (e.target.value === "est-lam-mate") setQuantity(10);
                  else setQuantity(16);
                }}
              >
                {ESTIMATOR_CATALOG.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} [{p.category}]
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#70645C] uppercase tracking-widest mb-1.5">
                {selectedProduct.optionsLabel}
              </label>
              <select
                className="w-full bg-white border border-[#EBE6E1] text-[#3E362E] rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#2D5A27]"
                value={selectedOptionIndex}
                onChange={(e) => setSelectedOptionIndex(parseInt(e.target.value))}
              >
                {selectedProduct.options.map((opt, idx) => (
                  <option key={idx} value={idx}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#70645C] uppercase tracking-widest mb-1.5">
                  Quantity Required
                </label>
                <div className="flex items-center">
                  <input
                    type="number"
                    min="1"
                    className="w-full bg-white border border-[#EBE6E1] text-[#3E362E] rounded-xl px-3.5 py-2.5 text-sm text-center focus:outline-none focus:ring-2 focus:ring-[#2D5A27] focus:border-[#2D5A27] transition-all font-mono font-bold"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 0))}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-500 uppercase tracking-widest mb-1.5">
                  Estimated Rate
                </label>
                <div className="bg-[#F5F2ED] border border-[#EBE6E1] text-[#3E362E] rounded-xl px-3.5 py-2.5 text-sm text-center font-mono font-bold">
                  ₹{computedUnitRate}
                </div>
              </div>
            </div>

            <p className="text-[11px] text-[#70645C] tracking-normal leading-normal italic">
              *Unit of measurement: {selectedProduct.unit}.
              {selectedProduct.id === "est-ply-710" && " 10 sheets is equivalent to 320 Sq. Ft."}
            </p>

            <button
              type="submit"
              className="mt-2 bg-[#2D5A27] hover:bg-[#22441d] text-white font-display font-medium text-sm py-3 px-4 rounded-full transition-all shadow-md active:scale-[0.98] w-full flex items-center justify-center gap-2 border border-transparent select-none cursor-pointer"
            >
              Add Material into Bill Grid
            </button>
          </form>
        </div>

        {/* Calculations / Output Invoice Grid Column */}
        <div className="lg:col-span-12 xl:col-span-7 flex flex-col gap-5">
          <div className="border border-[#EBE6E1] rounded-2xl bg-[#F9F7F5] p-5 lg:p-6 shadow-inner flex-1 flex flex-col">
            <div className="flex items-center justify-between border-b border-[#EBE6E1] pb-3 mb-4">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="h-5 w-5 text-[#5D4037]" />
                <h4 className="font-display font-bold text-[#3E362E] text-sm uppercase tracking-wide">
                  Selected Materials Grid
                </h4>
              </div>
              <span className="text-xs font-mono text-[#70645C] uppercase">
                {lineItems.length} Category Materials Selected
              </span>
            </div>

            {lineItems.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-white rounded-xl border border-dashed border-[#EBE6E1]">
                <Calculator className="h-10 w-10 text-stone-300 stroke-[1.2] mb-3" />
                <span className="text-sm font-semibold text-[#3E362E]">The Material Invoice is Empty</span>
                <p className="text-xs text-[#70645C] mt-1 max-w-[280px]">
                  Fill in your developer requirements on the left and click 'Add Material into Bill Grid' to construct a luxury quote.
                </p>
              </div>
            ) : (
              <div className="flex-1 flex flex-col justify-between">
                {/* Scrollable Bill Table */}
                <div className="overflow-x-auto space-y-2 max-h-[290px] overflow-y-auto pr-2 pb-3">
                  {lineItems.map((item) => (
                    <div
                      key={item.id}
                      className="bg-white border border-[#EBE6E1] rounded-xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative hover:border-[#2D5A27] transition-colors"
                    >
                      <div className="flex-1 min-w-0 pr-8">
                        <span className="font-mono text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#F5F2ED] text-[#5D4037] block w-max mb-1 border border-[#EBE6E1]">
                          {item.productName.includes("Plywood") ? "PLYWOOD" : 
                           item.productName.includes("Hinge") || item.productName.includes("Slide") ? "HARDWARE & FITTING" : 
                           item.productName.includes("Mica") ? "SURFACES" : "MATERIAL"}
                        </span>
                        <h5 className="font-sans font-bold text-[13px] text-[#3E362E] leading-tight truncate">
                          {item.productName}
                        </h5>
                        <p className="text-[11px] text-[#70645C] truncate mt-0.5">
                          {item.optionLabel}
                        </p>
                      </div>

                      <div className="flex sm:flex-col items-end justify-between sm:justify-center text-right border-t sm:border-t-0 border-[#EBE6E1] pt-2 sm:pt-0">
                        <span className="text-[11px] text-[#70645C] font-mono sm:hidden block">Quantities</span>
                        <span className="font-mono text-xs text-[#3E362E]">
                          {item.quantity} {item.unit} x ₹{item.unitPrice}
                        </span>
                        <span className="font-mono text-[14px] font-bold text-[#5D4037] mt-0.5">
                          ₹{item.totalPrice.toLocaleString("en-IN")}
                        </span>
                      </div>

                      {/* Remove item button */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="absolute top-2 right-2 sm:top-1/2 sm:-translate-y-1/2 sm:right-3 p-1 text-stone-400 hover:text-red-600 rounded-full hover:bg-stone-100 transition-colors cursor-pointer"
                        title="Remove material"
                      >
                        <RotateCcw className="h-4 w-4 transform rotate-45" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Bill Breakdown Cards */}
                <div className="mt-4 border-t border-[#EBE6E1] pt-4 space-y-2.5">
                  <div className="flex justify-between items-center text-xs font-sans text-[#70645C]">
                    <span>Gross Material Cost:</span>
                    <span className="font-mono font-bold text-[#3E362E]">
                      ₹{grossTotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  {discountPercent > 0 && (
                    <div className="flex justify-between items-center text-xs font-sans bg-[#2D5A27]/5 p-2.5 rounded-lg border border-[#2D5A27]/20 text-[#2D5A27] font-semibold">
                      <span>Trade Discount Registered ({discountPercent}% for {clientRole}):</span>
                      <span className="font-mono font-bold">
                        -₹{calculatedDiscountAmount.toLocaleString("en-IN")}
                      </span>
                    </div>
                  )}

                  <div className="flex justify-between items-center text-xs font-sans text-stone-500">
                    <span className="flex items-center gap-1">
                      Estimated GST (18% reference for bill):
                    </span>
                    <span className="font-mono">
                      ₹{taxAmountEstimate.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="border-t border-[#EBE6E1] border-dashed pt-3 flex justify-between items-center text-[#3E362E]">
                    <span className="font-display font-semibold text-sm uppercase tracking-wide">
                      Estimated Grand Total:
                    </span>
                    <div className="text-right">
                      <span className="font-mono font-black text-lg sm:text-xl text-[#2D5A27] block leading-tight">
                        ₹{netTotal.toLocaleString("en-IN")}
                      </span>
                      <span className="text-[10px] text-stone-500 tracking-normal italic block">
                        *Wholesale price list finalized during warehouse dispatch
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Action Call to action panel */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={clearEstimate}
              disabled={lineItems.length === 0}
              className="border border-[#EBE6E1] bg-white hover:bg-stone-50 disabled:opacity-50 disabled:hover:bg-white text-stone-700 font-sans font-medium text-xs px-4 py-3 rounded-full transition-all flex items-center justify-center gap-1.5 focus:outline-none cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Clear All
            </button>

            <button
              onClick={() => {
                if (lineItems.length > 0) {
                  window.print();
                }
              }}
              disabled={lineItems.length === 0}
              className="border border-[#EBE6E1] bg-white hover:bg-stone-50 disabled:opacity-50 disabled:hover:bg-white text-stone-700 font-sans font-medium text-xs px-4 py-3 rounded-full transition-all flex items-center justify-center gap-1.5 focus:outline-none cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" /> Print/Save PDF
            </button>

            <button
              onClick={sendWhatsAppQuote}
              disabled={lineItems.length === 0}
              className="flex-1 bg-[#2D5A27] hover:bg-[#22441d] active:scale-[0.98] text-white font-sans font-bold text-xs py-3 px-4 rounded-full transition-all shadow-md flex items-center justify-center gap-2 border border-transparent disabled:opacity-50 disabled:hover:bg-[#2D5A27] cursor-pointer"
            >
              <Send className="h-4 w-4" />
              {estimateSaved ? "Quote Generated on WhatsApp!" : "Send Quote to Store on WhatsApp"}
            </button>
          </div>

          {estimateSaved && (
            <div className="bg-emerald-50 text-emerald-800 text-xs px-4 py-3 rounded-xl border border-emerald-100 flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>
                <strong>Your trade enquiry has been formatted!</strong> We opened WhatsApp to finalize the transaction with Mohit Bhai. Our local logistics team delivers same-day.
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
