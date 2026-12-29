"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ExternalLink, FolderGit2, ArrowUpRight } from "lucide-react";
import { Badge } from "./Badge";
import { GithubIcon } from "./SocialIcons";

interface ProjectCardProps {
  project: {
    title: string;
    description: string;
    technologies: string[];
    github: string;
    demo: string;
    image?: string;
    caseStudy?: {
      problem: string;
      idea: string;
      built: string;
      contribution: string;
      result: string;
    };
  };
  index: number;
  onOpenCaseStudy?: () => void;
}

const headerGradients = [
  "from-emerald-500/20 via-teal-500/10 to-transparent",
  "from-cyan-500/20 via-sky-500/10 to-transparent",
  "from-teal-400/20 via-neutral-800/30 to-transparent",
  "from-emerald-400/15 via-cyan-500/10 to-transparent",
];

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  index,
  onOpenCaseStudy,
}) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const gradient = headerGradients[index % headerGradients.length];
  const hasDemo = project.demo && project.demo !== "#";
  const hasGithub = project.github && project.github !== "#";

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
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

      {/* Stylized project header or real screenshot */}
      <div className="h-48 bg-neutral-950 border-b border-neutral-800/80 relative overflow-hidden flex items-center justify-center bg-grid">
        {project.image ? (
          <>
            <Image
              src={project.image}
              alt={`${project.title} screenshot`}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-black/20 pointer-events-none"
            />
          </>
        ) : (
          <>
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
          </>
        )}

        {/* Prominent Live badge when deployed */}
        {hasDemo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="absolute top-3.5 right-3.5 z-20 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/75 border border-accent/40 text-accent text-[11px] font-mono uppercase tracking-wider backdrop-blur-md hover:bg-accent hover:text-black transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            Live
          </a>
        )}
      </div>

      <div className="relative z-10 p-6 md:p-8 flex flex-col flex-grow">
        <div className="flex justify-between items-start gap-4 mb-3">
          <h3 className="text-xl md:text-2xl font-semibold text-white group-hover:text-accent transition-colors">
            {project.title}
          </h3>
        </div>

        <p className="text-neutral-400 mb-5 flex-grow leading-relaxed text-sm md:text-base">
          {project.description}
        </p>

        {/* Visible action buttons — easy to spot & click */}
        <div className="flex flex-wrap items-center gap-2.5 mb-5">
          {hasDemo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-accent text-black font-semibold text-xs sm:text-sm hover:opacity-90 transition-opacity shadow-[0_0_20px_rgba(0,255,204,0.18)]"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Live Demo
            </a>
          )}
          {hasGithub && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-neutral-700 bg-neutral-950/70 text-neutral-200 hover:border-accent/50 hover:text-accent font-medium text-xs sm:text-sm transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              Source Code
            </a>
          )}
          {project.caseStudy && onOpenCaseStudy && (
            <button
              type="button"
              onClick={onOpenCaseStudy}
              className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-mono uppercase tracking-wider text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
            >
              Case Study
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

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
