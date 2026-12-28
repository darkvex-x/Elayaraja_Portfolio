"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { portfolioData } from "../../data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";

function AnimatedCounter({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 900;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 max-w-7xl mx-auto px-6">
      <SectionHeader
        title="About"
        number="01"
        subtitle="My journey and focus as a developer."
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-7 space-y-8"
        >
          <p className="text-neutral-300 text-lg md:text-xl leading-relaxed font-light">
            {portfolioData.personal.about}
          </p>

          {/* Animated Stats */}
          <div className="grid grid-cols-3 gap-4 pt-4">
            {portfolioData.stats.map((stat) => (
              <div
                key={stat.label}
                className="p-4 sm:p-5 rounded-xl bg-neutral-900/40 border border-neutral-800/80 hover:border-accent/30 transition-colors"
              >
                <div className="text-2xl sm:text-3xl font-bold text-accent mb-1">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs sm:text-sm text-neutral-400">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="lg:col-span-5 bg-neutral-900/30 border border-neutral-800 hover:border-accent/30 transition-colors p-8 rounded-2xl relative overflow-hidden"
        >
          <div
            aria-hidden="true"
            className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle,rgba(0,255,204,0.12)_0%,transparent_70%)] pointer-events-none"
          />
          <h3 className="text-xl font-semibold text-white mb-6 flex items-center gap-2.5">
            <span className="w-1.5 h-5 rounded-full bg-accent inline-block" />
            Core Focus
          </h3>
          <ul className="space-y-4">
            {portfolioData.coreFocus.map((item) => (
              <li
                key={item}
                className="flex items-center text-neutral-300 group"
              >
                <span className="text-accent mr-3 font-mono transition-transform group-hover:translate-x-1">
                  ▹
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};
