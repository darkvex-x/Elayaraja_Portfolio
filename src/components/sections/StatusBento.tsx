"use client";

import React, { useEffect, useState } from "react";
import { Clock, MapPin, Sparkles, BookOpen } from "lucide-react";
import { portfolioData } from "../../data/portfolio";

export const StatusBento = () => {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
      }).format(new Date());
      setTime(formatted);
    };

    const rafId = window.requestAnimationFrame(updateClock);
    const interval = window.setInterval(updateClock, 1000);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <section
      aria-label="Current status"
      className="py-12 max-w-7xl mx-auto px-6"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-neutral-900/30 border border-neutral-800/80 hover:border-accent/30 transition-colors">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-500 mb-3">
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            Availability
          </div>
          <div className="text-sm font-medium text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-accent shrink-0" />
            Open to internships &amp; collabs
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-neutral-900/30 border border-neutral-800/80 hover:border-accent/30 transition-colors">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-500 mb-3">
            <Clock className="w-3.5 h-3.5 text-accent" />
            Local Time (IST)
          </div>
          <div className="text-lg font-mono font-semibold text-white tabular-nums">
            {time || "—"}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-neutral-900/30 border border-neutral-800/80 hover:border-accent/30 transition-colors">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-500 mb-3">
            <MapPin className="w-3.5 h-3.5 text-accent" />
            Location
          </div>
          <div className="text-sm font-medium text-white">
            {portfolioData.personal.location}
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-neutral-900/30 border border-neutral-800/80 hover:border-accent/30 transition-colors">
          <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-500 mb-3">
            <BookOpen className="w-3.5 h-3.5 text-accent" />
            Focusing On
          </div>
          <div className="text-sm font-medium text-white">
            Backend APIs, Databases &amp; GenAI
          </div>
        </div>
      </div>
    </section>
  );
};
