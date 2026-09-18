"use client";

import React from 'react';
import { portfolioData } from '../../data/portfolio';
import { SectionHeader } from '../ui/SectionHeader';
import { ProjectCard } from '../ui/ProjectCard';

export const Projects = () => {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-24 md:py-32 max-w-7xl mx-auto px-6">
      <SectionHeader title="Selected Work" number="03" subtitle="Things I've built to learn and solve problems." />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
};
