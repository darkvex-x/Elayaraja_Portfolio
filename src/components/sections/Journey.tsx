"use client";

import React from "react";
import { motion } from "framer-motion";
import { portfolioData } from "../../data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";

export const Journey = () => {
  const { journey } = portfolioData;

  return (
    <section id="journey" className="py-24 md:py-32 max-w-7xl mx-auto px-6">
      <SectionHeader
        title="Journey"
        number="05"
        subtitle="My educational and development path."
      />

      <div className="relative max-w-4xl mx-auto space-y-6">
        <div
          aria-hidden="true"
          className="hidden md:block absolute left-[7.5rem] top-2 bottom-2 w-px bg-neutral-800"
        />

        {journey.map((item, index) => (
          <motion.div
            key={`${item.year}-${item.title}`}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            className="grid grid-cols-1 md:grid-cols-[7.5rem_1fr] gap-3 md:gap-8 items-start group"
          >
            <div className="md:text-right md:pr-6 pt-1">
              <span className="inline-block text-accent font-mono text-xs md:text-sm bg-accent-surface border border-accent-border px-2.5 py-1 rounded-md">
                {item.year}
              </span>
            </div>

            <div className="relative bg-neutral-900/25 border border-neutral-800/80 hover:border-accent/35 transition-colors p-6 rounded-2xl">
              <span
                aria-hidden="true"
                className="hidden md:block absolute -left-[2.3rem] top-7 w-2.5 h-2.5 rounded-full bg-neutral-950 border-2 border-accent/70 group-hover:bg-accent transition-colors"
              />
              <h3 className="text-lg font-bold text-white mb-2">
                {item.title}
              </h3>
              <p className="text-neutral-400 text-sm md:text-base leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
