"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Layout,
  Server,
  Cpu,
  Wrench,
  BookOpen,
} from "lucide-react";
import { portfolioData } from "../../data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";
import { Badge } from "../ui/Badge";

export const Skills = () => {
  const { skills } = portfolioData;

  const categories = [
    { title: "Programming", icon: Code2, items: skills.programming },
    { title: "Frontend", icon: Layout, items: skills.frontend },
    { title: "Backend", icon: Server, items: skills.backend },
    { title: "Core CS", icon: Cpu, items: skills.coreCs },
    { title: "AI & Tools", icon: Wrench, items: skills.aiAndTools },
    {
      title: "Currently Learning",
      icon: BookOpen,
      items: skills.currentlyLearning,
    },
  ];

  return (
    <section id="skills" className="py-24 md:py-32 max-w-7xl mx-auto px-6">
      <SectionHeader
        title="Skills & Arsenal"
        number="02"
        subtitle="Technologies and foundations I use to build."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category, idx) => {
          const Icon = category.icon;
          return (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="group bg-neutral-900/25 border border-neutral-800/70 hover:border-accent/40 hover:bg-neutral-900/50 transition-all p-6 rounded-2xl relative overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(0,255,204,0.06),transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
              />
              <div className="relative z-10 flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-lg bg-accent-surface border border-accent-border flex items-center justify-center text-accent">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-lg font-semibold text-white tracking-tight">
                  {category.title}
                </h3>
              </div>
              <div className="relative z-10 flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <Badge
                    key={skill}
                    variant="outline"
                    className="border-neutral-700/60 text-neutral-300 bg-neutral-950/60 group-hover:border-accent/25 transition-colors"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
