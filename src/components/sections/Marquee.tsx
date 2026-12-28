"use client";

import React from "react";
import { portfolioData } from "../../data/portfolio";

export const Marquee = () => {
  const items = portfolioData.marqueeStack;

  return (
    <section
      aria-label="Technologies"
      className="relative py-6 border-y border-neutral-900 bg-neutral-950/60 overflow-hidden select-none"
    >
      {/* Fade edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10"
      />

      <div className="animate-marquee flex items-center gap-10 pr-10">
        {[...items, ...items].map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-10 shrink-0"
          >
            <span className="font-mono text-sm tracking-wider uppercase text-neutral-400 hover:text-accent transition-colors">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="w-1.5 h-1.5 rounded-full bg-accent/40"
            />
          </div>
        ))}
      </div>
    </section>
  );
};
