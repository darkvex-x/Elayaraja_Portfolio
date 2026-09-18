"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

export const Journey = () => {
  const { journey } = portfolioData;

  return (
    <section id="journey" className="py-24 md:py-32 max-w-7xl mx-auto px-6">
      <SectionHeader title="Journey" number="05" subtitle="My educational and development path." />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {journey.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-neutral-900/20 border border-neutral-800 p-6 rounded-2xl flex flex-col h-full"
          >
            <span className="text-neutral-500 font-mono text-sm mb-4 bg-neutral-900 self-start px-2 py-1 rounded">
              {item.year}
            </span>
            <h3 className="text-lg font-bold text-white mb-3">
              {item.title}
            </h3>
            <p className="text-neutral-400 text-sm flex-grow">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
