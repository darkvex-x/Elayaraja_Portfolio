import React from 'react';
import { motion } from 'framer-motion';

import { Badge } from './Badge';

interface ProjectCardProps {
  project: {
    title: string;
    description: string;
    technologies: string[];
    github: string;
    demo: string;
    caseStudy?: {
      problem: string;
      idea: string;
      built: string;
      contribution: string;
      result: string;
    };
  };
  index: number;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col rounded-2xl bg-neutral-900/50 border border-neutral-800 overflow-hidden hover:border-neutral-700 transition-colors"
    >
      {/* Abstract Header Image Placeholder */}
      <div className="h-48 bg-neutral-950 border-b border-neutral-800 relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-gradient-to-br from-neutral-800/20 to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
        <h3 className="text-neutral-700 font-mono tracking-widest uppercase text-sm z-10 group-hover:text-neutral-500 transition-colors">
          [ {project.title} ]
        </h3>
      </div>

      <div className="p-6 md:p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl md:text-2xl font-semibold text-white group-hover:text-neutral-200 transition-colors">
            {project.title}
          </h3>
          <div className="flex gap-3">
            {project.github !== '#' && (
              <a href={project.github} target="_blank" rel="noreferrer" className="text-neutral-400 hover:text-white transition-colors" aria-label="GitHub Repository">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
              </a>
            )}
            {project.demo !== '#' && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="text-neutral-400 hover:text-white transition-colors" aria-label="Live Demo">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
              </a>
            )}
          </div>
        </div>

        <p className="text-neutral-400 mb-6 flex-grow leading-relaxed">
          {project.description}
        </p>

        {project.caseStudy && (
          <div className="mb-6 space-y-3 hidden group-hover:block transition-all text-sm text-neutral-300 bg-neutral-950/50 p-4 rounded-xl border border-neutral-800">
            <p><span className="text-neutral-500 font-medium">Problem:</span> {project.caseStudy.problem}</p>
            <p><span className="text-neutral-500 font-medium">Built:</span> {project.caseStudy.built}</p>
            <p><span className="text-neutral-500 font-medium">Contribution:</span> {project.caseStudy.contribution}</p>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-neutral-800/50">
          {project.technologies.map(tech => (
            <Badge key={tech} variant="outline">{tech}</Badge>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
