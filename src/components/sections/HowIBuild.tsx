"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { portfolioData } from "../../data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";

export const HowIBuild = () => {
  const { workflow } = portfolioData;
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section id="workflow" className="py-24 md:py-32 max-w-7xl mx-auto px-6">
      <SectionHeader
        title="How I Build"
        number="04"
        subtitle="My process for learning and developing applications."
      />

      <div ref={containerRef} className="relative max-w-3xl mx-auto">
        {/* Background track line */}
        <div className="absolute left-6 md:left-8 top-8 bottom-8 w-px bg-neutral-800" />
        {/* Scroll-linked glowing progress line */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY }}
          className="absolute left-6 md:left-8 top-8 bottom-8 w-[2px] -ml-[0.5px] bg-accent origin-top shadow-[0_0_12px_rgba(0,255,204,0.5)]"
        />

        {workflow.map((step, index) => (
          <motion.div
            key={step.phase}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            className="relative pl-16 md:pl-24 py-6 group"
          >
            <div className="absolute left-4 md:left-6 top-8 w-4 h-4 rounded-full bg-neutral-950 border-2 border-neutral-600 group-hover:border-accent group-hover:shadow-[0_0_12px_rgba(0,255,204,0.6)] transition-all z-10" />

            <div className="text-xs font-mono text-accent/80 mb-1">
              0{index + 1}
            </div>
            <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white group-hover:text-accent transition-colors mb-2">
              {step.phase}
            </h3>
            <p className="text-neutral-400 text-base md:text-lg leading-relaxed">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
