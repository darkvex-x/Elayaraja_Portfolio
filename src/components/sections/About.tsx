"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

export const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 max-w-7xl mx-auto px-6">
      <SectionHeader title="About" number="01" subtitle="My journey and focus as a developer." />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="prose prose-invert max-w-none text-neutral-400 text-lg leading-relaxed"
        >
          <p className="whitespace-pre-line">{portfolioData.personal.about}</p>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-neutral-900/30 border border-neutral-800 p-8 rounded-2xl"
        >
          <h3 className="text-xl font-semibold text-white mb-6">Core Focus</h3>
          <ul className="space-y-4">
            {[
              "Computer Science & Theory",
              "Frontend Interfaces & UX",
              "Backend Architecture & APIs",
              "AI-Assisted Development Workflows"
            ].map((item, i) => (
              <li key={i} className="flex items-center text-neutral-300">
                <span className="text-neutral-600 mr-3">▹</span> {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
};
