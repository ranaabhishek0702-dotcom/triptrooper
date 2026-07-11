"use client";

import { useState } from "react";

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
      className="relative w-full max-w-md bg-paper text-ink rounded-sm shadow-2xl"
    >
      {/* Top section - "route" */}
      <div className="p-6 space-y-4">
        <div>
          <label className="font-mono text-xs uppercase tracking-wider text-ink/50">
            Destination
          </label>
          <input
            type="text"
            required
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="e.g. Manali, Goa, Bali"
            className="w-full mt-1 bg-transparent border-b-2 border-ink/20 focus:border-gold outline-none py-2 font-display text-xl placeholder:text-ink/30"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="font-mono text-xs uppercase tracking-wider text-ink/50">
              Days
            </label>
            <input
              type="number"
              required
              min={1}
              value={days}
              onChange={(e) => setDays(e.target.value)}
              placeholder="5"
              className="w-full mt-1 bg-transparent border-b-2 border-ink/20 focus:border-gold outline-none py-2 font-mono text-lg placeholder:text-ink/30"
            />
          </div>
          <div>
            <label className="font-mono text-xs uppercase tracking-wider text-ink/50">
              Budget (₹)
            </label>
            <input
              type="number"
              required
              min={0}
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              placeholder="25000"
              className="w-full mt-1 bg-transparent border-b-2 border-ink/20 focus:border-gold outline-none py-2 font-mono text-lg placeholder:text-ink/30"
            />
          </div>
        </div>
      </div>

      {/* Perforation divider */}
      <div className="relative border-t-2 border-dashed border-ink/20 mx-0">
        <div className="absolute -left-3 -top-3 w-6 h-6 bg-navy rounded-full" />
        <div className="absolute -right-3 -top-3 w-6 h-6 bg-navy rounded-full" />
      </div>

      {/* Bottom section - "action" */}
      <div className="p-6">
        <button
          type="submit"
          className="w-full bg-gold text-ink font-display font-semibold text-lg py-3 rounded-sm hover:bg-gold/90 transition-colors"
        >
          Plan My Trip
        </button>
      </div>
    </form>
  );
}