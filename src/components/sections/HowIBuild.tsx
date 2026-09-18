"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';


export const HowIBuild = () => {
  const { workflow } = portfolioData;

  return (
    <section id="workflow" className="py-24 md:py-32 max-w-7xl mx-auto px-6">
      <SectionHeader title="How I Build" number="04" subtitle="My process for learning and developing applications." />
      
      <div className="relative max-w-3xl mx-auto">
        <div className="absolute left-6 md:left-8 top-8 bottom-8 w-px bg-neutral-800" />
        
        {workflow.map((step, index) => (
          <motion.div
            key={step.phase}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative pl-16 md:pl-24 py-6"
          >
            <div className="absolute left-4 md:left-6 top-8 w-4 h-4 rounded-full bg-neutral-900 border-2 border-neutral-600 shadow-[0_0_10px_rgba(255,255,255,0.1)] z-10" />
            
            <h3 className="text-xl md:text-2xl font-bold tracking-tight text-white mb-2">
              {step.phase}
            </h3>
            <p className="text-neutral-400 text-base md:text-lg">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
