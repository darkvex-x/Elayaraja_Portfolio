"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';
import { Badge } from '../ui/Badge';

export const Skills = () => {
  const { skills } = portfolioData;

  const categories = [
    { title: "Programming", items: skills.programming },
    { title: "Frontend", items: skills.frontend },
    { title: "Backend", items: skills.backend },
    { title: "AI & Tools", items: skills.aiAndTools },
    { title: "Currently Learning", items: skills.currentlyLearning },
  ];

  return (
    <section id="skills" className="py-24 md:py-32 max-w-7xl mx-auto px-6">
      <SectionHeader title="Skills & Arsenal" number="02" subtitle="Technologies I use to build." />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category, idx) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="bg-neutral-900/20 border border-neutral-800/50 p-6 rounded-2xl"
          >
            <h3 className="text-lg font-medium text-white mb-4 tracking-tight">{category.title}</h3>
            <div className="flex flex-wrap gap-2">
              {category.items.map(skill => (
                <Badge key={skill} variant="outline" className="border-neutral-700/50 text-neutral-400 bg-neutral-900/30">
                  {skill}
                </Badge>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
