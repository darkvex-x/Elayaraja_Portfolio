"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X, ArrowRight, ChevronDown } from "lucide-react";
import { portfolioData } from "../../data/portfolio";
import { SectionHeader } from "../ui/SectionHeader";
import { ProjectCard } from "../ui/ProjectCard";
import { Badge } from "../ui/Badge";
import { GithubIcon } from "../ui/SocialIcons";

type Project = (typeof portfolioData.projects)[number] & { image?: string };

export const Projects = () => {
  const { projects } = portfolioData;
  const [activeTech, setActiveTech] = useState("All");
  const [selected, setSelected] = useState<Project | null>(null);

  const filters = useMemo(() => {
    const counts = new Map<string, number>();
    for (const p of projects) {
      for (const tech of p.technologies) {
        counts.set(tech, (counts.get(tech) ?? 0) + 1);
      }
    }
    const common = Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name]) => name);
    return ["All", ...common];
  }, [projects]);

  const filtered = useMemo(() => {
    if (activeTech === "All") return projects;
    return projects.filter((p) => p.technologies.includes(activeTech));
  }, [activeTech, projects]);

  return (
    <section id="projects" className="py-24 md:py-32 max-w-7xl mx-auto px-6">
      <SectionHeader
        title="Selected Work"
        number="03"
        subtitle="Things I've built to learn and solve problems."
      />

      {/* Tech filter pills */}
      <div
        role="tablist"
        aria-label="Filter projects by technology"
        className="flex flex-wrap gap-2 mb-10"
      >
        {filters.map((tech) => {
          const isActive = activeTech === tech;
          return (
            <button
              key={tech}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveTech(tech)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-mono transition-all border ${
                isActive
                  ? "bg-accent text-black border-accent font-medium shadow-[0_0_16px_rgba(0,255,204,0.25)]"
                  : "bg-neutral-900/40 text-neutral-400 border-neutral-800 hover:border-accent/40 hover:text-white"
              }`}
            >
              {tech}
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              index={index}
              onOpenCaseStudy={() => setSelected(project)}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Case-study slide-over / modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[85] bg-black/75 backdrop-blur-sm flex items-center justify-end"
            role="dialog"
            aria-modal="true"
            aria-label={`${selected.title} case study`}
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg h-full bg-neutral-950 border-l border-neutral-800 p-6 sm:p-8 overflow-y-auto flex flex-col gap-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-accent">
                    Case Study
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close case study"
                  className="p-2 rounded-lg border border-neutral-800 text-neutral-400 hover:text-white hover:border-accent/40 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {selected.image && (
                <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-neutral-800 bg-neutral-900 shrink-0">
                  <Image
                    src={selected.image}
                    alt={`${selected.title} screenshot`}
                    fill
                    sizes="512px"
                    className="object-cover object-top"
                  />
                </div>
              )}

              <p className="text-neutral-300 leading-relaxed">
                {selected.description}
              </p>

              {/* Architecture flow diagram */}
              {selected.architecture && selected.architecture.length > 0 && (
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-3">
                    Architecture Flow
                  </div>
                  <div className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-800/80 flex flex-col items-stretch gap-1.5">
                    {selected.architecture.map((node, i) => (
                      <React.Fragment key={node}>
                        <div className="px-3 py-2 rounded-lg bg-neutral-950 border border-accent/25 text-xs sm:text-sm font-mono text-neutral-200 text-center">
                          {node}
                        </div>
                        {i < selected.architecture.length - 1 && (
                          <div className="flex justify-center text-accent/60">
                            <ChevronDown className="w-3.5 h-3.5" />
                          </div>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}

              {/* Visual flow */}
              {selected.caseStudy && (
                <div className="space-y-3">
                  {[
                    { label: "01 · Problem", text: selected.caseStudy.problem },
                    { label: "02 · Idea", text: selected.caseStudy.idea },
                    { label: "03 · Built", text: selected.caseStudy.built },
                    { label: "04 · Role", text: selected.caseStudy.contribution },
                    { label: "05 · Result", text: selected.caseStudy.result },
                  ].map((step) => (
                    <div
                      key={step.label}
                      className="p-4 rounded-xl bg-neutral-900/50 border border-neutral-800/80"
                    >
                      <div className="text-xs font-mono uppercase tracking-wider text-accent mb-1.5">
                        {step.label}
                      </div>
                      <p className="text-sm text-neutral-300 leading-relaxed">
                        {step.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-neutral-500 mb-3">
                  Technologies
                </div>
                <div className="flex flex-wrap gap-2">
                  {selected.technologies.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="border-neutral-700 text-neutral-300"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-6 border-t border-neutral-800 flex flex-wrap gap-3">
                {selected.github !== "#" && (
                  <a
                    href={selected.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-accent text-black font-medium text-sm hover:opacity-90 transition-opacity"
                  >
                    <GithubIcon className="w-4 h-4" />
                    View on GitHub
                    <ArrowRight className="w-4 h-4" />
                  </a>
                )}
                {selected.demo !== "#" && (
                  <a
                    href={selected.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-neutral-700 text-white text-sm hover:border-accent/50 hover:text-accent transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                )}
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
