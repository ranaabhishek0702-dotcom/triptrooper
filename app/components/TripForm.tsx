"use client";

import { useState } from "react";
import { MapPin, Calendar, Coins, Plane } from "lucide-react";

export default function TripForm() {
  const [destination, setDestination] = useState("");
  const [budget, setBudget] = useState("");
  const [days, setDays] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ destination, budget, days });
    // We'll wire this to actual logic in later phases
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="relative w-full max-w-md bg-paper text-ink rounded-2xl shadow-2xl border border-paper/10 overflow-hidden boarding-pass-shadow transition-all duration-300 hover:scale-[1.01] hover:shadow-gold/5"
    >
      {/* Ticket Header Banner */}
      <div className="bg-ink text-paper px-6 py-3 flex justify-between items-center text-[10px] tracking-[0.2em] font-mono select-none">
        <span className="opacity-80">BOARDING PASS</span>
        <span className="text-gold font-semibold">TKT-2026-TRP</span>
      </div>

      {/* Top section - "route" */}
      <div className="p-6 space-y-5">
        <div className="flex justify-between items-center text-[10px] font-mono text-ink/40 pb-2 border-b border-ink/10 select-none">
          <div>FROM: <span className="text-ink font-semibold">DREAMER</span></div>
          <div className="text-right">TO: <span className="text-ink font-semibold">ADVENTURE</span></div>
        </div>

        {/* Destination input */}
        <div className="space-y-1.5">
          <label className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50 flex items-center gap-1.5 select-none">
            <MapPin className="w-3.5 h-3.5 text-stamp" /> Destination
          </label>
          <div className="relative flex items-center rounded-xl border border-ink/15 bg-ink/[0.02] focus-within:border-gold focus-within:bg-white focus-within:ring-2 focus-within:ring-gold/15 transition-all duration-200">
            <input
              type="text"
              required
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              placeholder="e.g. Manali, Goa, Bali"
              className="w-full bg-transparent px-4 py-3 font-display text-lg text-ink placeholder:text-ink/35 outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Days input */}
          <div className="space-y-1.5">
            <label className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50 flex items-center gap-1.5 select-none">
              <Calendar className="w-3.5 h-3.5 text-terrain" /> Days
            </label>
            <div className="relative flex items-center rounded-xl border border-ink/15 bg-ink/[0.02] focus-within:border-gold focus-within:bg-white focus-within:ring-2 focus-within:ring-gold/15 transition-all duration-200">
              <input
                type="number"
                required
                min={1}
                value={days}
                onChange={(e) => setDays(e.target.value)}
                placeholder="5"
                className="w-full bg-transparent px-4 py-3 font-mono text-base text-ink placeholder:text-ink/35 outline-none"
              />
            </div>
          </div>

          {/* Budget input */}
          <div className="space-y-1.5">
            <label className="font-mono text-[10px] uppercase tracking-[0.15em] text-ink/50 flex items-center gap-1.5 select-none">
              <Coins className="w-3.5 h-3.5 text-gold" /> Budget (₹)
            </label>
            <div className="relative flex items-center rounded-xl border border-ink/15 bg-ink/[0.02] focus-within:border-gold focus-within:bg-white focus-within:ring-2 focus-within:ring-gold/15 transition-all duration-200">
              <input
                type="number"
                required
                min={0}
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="25000"
                className="w-full bg-transparent px-4 py-3 font-mono text-base text-ink placeholder:text-ink/35 outline-none"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Perforation divider with ticket ticket cutouts */}
      <div className="relative my-1 select-none">
        {/* Left cutout */}
        <div className="absolute -left-3 -top-3 w-6 h-6 bg-navy rounded-full shadow-[inset_-3px_0_4px_rgba(0,0,0,0.15)] z-10" />
        {/* Right cutout */}
        <div className="absolute -right-3 -top-3 w-6 h-6 bg-navy rounded-full shadow-[inset_3px_0_4px_rgba(0,0,0,0.15)] z-10" />
        
        {/* Perforated Line */}
        <div className="border-t-2 border-dashed border-ink/20 mx-4" />
      </div>

      {/* Decorative metadata strip */}
      <div className="px-6 pb-2 pt-3 flex justify-between items-center text-[10px] font-mono text-ink/40 select-none">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-terrain animate-pulse" />
          <span>GATE: TR-1</span>
        </div>
        <div className="tracking-[0.1em]">CLASS: FIRST</div>
      </div>

      {/* Bottom section - "action" */}
      <div className="p-6 pt-1">
        <button
          type="submit"
          className="w-full bg-gold hover:bg-gold/95 active:scale-[0.98] text-navy font-display font-bold text-base py-3.5 rounded-xl transition-all duration-200 shadow-md hover:shadow-gold/15 flex items-center justify-center gap-2 group cursor-pointer"
        >
          <span>Plan My Trip</span>
          <Plane className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300 text-navy" />
        </button>
      </div>
    </form>
  );
}