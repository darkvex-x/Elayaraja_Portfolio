"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ExternalLink, FolderGit2 } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import { Badge } from "./Badge";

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

const headerGradients = [
  "from-emerald-500/20 via-teal-500/10 to-transparent",
  "from-cyan-500/20 via-sky-500/10 to-transparent",
  "from-teal-400/20 via-neutral-800/30 to-transparent",
];

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const gradient = headerGradients[index % headerGradients.length];

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      className="group relative flex flex-col rounded-2xl bg-neutral-900/45 border border-neutral-800 overflow-hidden hover:border-accent/40 transition-colors"
    >
      {/* Interactive spotlight overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background: `radial-gradient(420px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 255, 204, 0.08), transparent 60%)`,
        }}
      />

      {/* Stylized project header */}
      <div className="h-44 bg-neutral-950 border-b border-neutral-800/80 relative overflow-hidden flex items-center justify-center bg-grid">
        <div
          aria-hidden="true"
          className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-75 group-hover:opacity-100 transition-opacity duration-300`}
        />
        <div className="relative z-10 flex flex-col items-center gap-3 text-center px-6">
          <div className="w-11 h-11 rounded-xl bg-black/50 border border-accent/25 flex items-center justify-center text-accent backdrop-blur-sm group-hover:scale-105 transition-transform">
            <FolderGit2 className="w-5 h-5" />
          </div>
          <span className="text-neutral-300 font-mono tracking-[0.2em] uppercase text-xs">
            0{index + 1} · {project.title}
          </span>
        </div>
      </div>

      <div className="relative z-10 p-6 md:p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start gap-4 mb-4">
          <h3 className="text-xl md:text-2xl font-semibold text-white group-hover:text-accent transition-colors">
            {project.title}
          </h3>
          <div className="flex gap-3 shrink-0">
            {project.github !== "#" && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="text-neutral-400 hover:text-accent transition-colors p-1 rounded"
                aria-label={`${project.title} GitHub repository`}
              >
                <GithubIcon className="w-5 h-5" />
              </a>
            )}
            {project.demo !== "#" && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="text-neutral-400 hover:text-accent transition-colors p-1 rounded"
                aria-label={`${project.title} live demo`}
              >
                <ExternalLink className="w-5 h-5" />
              </a>
            )}
          </div>
        </div>

        <p className="text-neutral-400 mb-6 flex-grow leading-relaxed text-sm md:text-base">
          {project.description}
        </p>

        {/* Accessible, touch-friendly expandable case study */}
        {project.caseStudy && (
          <div className="mb-6">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded py-1"
            >
              <span>{expanded ? "Hide Case Study" : "Read Case Study"}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  expanded ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {expanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 space-y-2.5 text-sm text-neutral-300 bg-neutral-950/75 p-4 rounded-xl border border-neutral-800/90">
                    <p>
                      <span className="text-accent font-mono text-xs uppercase tracking-wide mr-2">
                        Problem:
                      </span>
                      {project.caseStudy.problem}
                    </p>
                    <p>
                      <span className="text-accent font-mono text-xs uppercase tracking-wide mr-2">
                        Idea:
                      </span>
                      {project.caseStudy.idea}
                    </p>
                    <p>
                      <span className="text-accent font-mono text-xs uppercase tracking-wide mr-2">
                        Built:
                      </span>
                      {project.caseStudy.built}
                    </p>
                    <p>
                      <span className="text-accent font-mono text-xs uppercase tracking-wide mr-2">
                        Role:
                      </span>
                      {project.caseStudy.contribution}
                    </p>
                    <p>
                      <span className="text-accent font-mono text-xs uppercase tracking-wide mr-2">
                        Result:
                      </span>
                      {project.caseStudy.result}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-neutral-800/60">
          {project.technologies.map((tech) => (
            <Badge
              key={tech}
              variant="outline"
              className="border-neutral-800 text-neutral-300 bg-neutral-950/40"
            >
              {tech}
            </Badge>
          ))}
        </div>
      </div>
    </motion.article>
  );
};
