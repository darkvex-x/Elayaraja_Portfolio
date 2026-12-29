"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, Download, Printer, Mail, MapPin, Phone } from "lucide-react";
import { portfolioData } from "../../data/portfolio";
import { GithubIcon, LinkedinIcon } from "../../components/ui/SocialIcons";

export default function ResumePage() {
  const { personal, skills, projects, journey } = portfolioData;

  return (
    <div className="min-h-screen pt-28 pb-20 px-6 max-w-4xl mx-auto print:min-h-0 print:pt-0 print:pb-0 print:px-0 print:max-w-none">
      {/* Top action bar (hidden when printing) */}
      <div className="print:hidden flex flex-wrap items-center justify-between gap-4 mb-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-mono text-neutral-400 hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </Link>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-neutral-800 text-neutral-300 hover:border-accent/50 hover:text-accent text-sm transition-colors"
          >
            <Printer className="w-4 h-4" />
            Print
          </button>
          <a
            href={personal.resume}
            download
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-black font-medium text-sm hover:opacity-90 transition-opacity"
          >
            <Download className="w-4 h-4" />
            Download PDF
          </a>
        </div>
      </div>

      {/* Printable Resume Sheet */}
      <article className="p-8 sm:p-12 rounded-3xl bg-neutral-950 border border-neutral-800 print:rounded-none print:border-0 print:bg-white print:text-neutral-900 print:p-[0.5in] space-y-10 print:space-y-4 print:text-[13px] print:leading-snug">
        {/* Header */}
        <header className="border-b border-neutral-800 print:border-neutral-300 pb-8 print:pb-4 print:!block">
          <h1 className="text-4xl print:text-3xl font-bold tracking-tight text-white print:text-black">
            {personal.name}
          </h1>
          <p className="text-accent print:text-neutral-700 font-mono text-sm print:text-xs mt-2 print:mt-1">
            {personal.role}
          </p>

          <div className="flex flex-wrap gap-x-6 gap-y-2 print:gap-x-4 print:gap-y-1 text-xs sm:text-sm print:text-[11px] text-neutral-400 print:text-neutral-700 mt-5 print:mt-2.5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              {personal.location}
            </span>
            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-1.5 hover:text-accent"
            >
              <Mail className="w-3.5 h-3.5" />
              {personal.email}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5" />
              {personal.phone}
            </span>
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-accent"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              github.com/darkvex-x
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-accent"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              LinkedIn
            </a>
          </div>
        </header>

        {/* Summary */}
        <section>
          <h2 className="text-xs font-mono uppercase tracking-widest text-accent print:text-neutral-900 mb-3 print:mb-1.5 print:font-bold">
            Summary
          </h2>
          <p className="text-neutral-300 print:text-neutral-800 leading-relaxed print:leading-snug text-sm sm:text-base print:text-xs">
            {personal.about}
          </p>
        </section>

        {/* Skills */}
        <section>
          <h2 className="text-xs font-mono uppercase tracking-widest text-accent print:text-neutral-900 mb-4 print:mb-2 print:font-bold">
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-3 print:gap-x-6 print:gap-y-1.5 text-sm print:text-xs">
            {[
              { label: "Programming", items: skills.programming },
              { label: "Frontend", items: skills.frontend },
              { label: "Backend", items: skills.backend },
              { label: "Core CS", items: skills.coreCs },
              { label: "AI & Tools", items: skills.aiAndTools },
              { label: "Currently Learning", items: skills.currentlyLearning },
            ].map((group) => (
              <div key={group.label}>
                <span className="font-semibold text-white print:text-black">
                  {group.label}:{" "}
                </span>
                <span className="text-neutral-400 print:text-neutral-700">
                  {group.items.join(", ")}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section>
          <h2 className="text-xs font-mono uppercase tracking-widest text-accent print:text-neutral-900 mb-4 print:mb-2 print:font-bold">
            Selected Projects
          </h2>
          <div className="space-y-5 print:space-y-2.5">
            {projects.map((p) => (
              <div key={p.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1 print:mb-0.5">
                  <h3 className="font-semibold text-white print:text-black print:text-sm">
                    {p.title}
                  </h3>
                  <span className="text-xs print:text-[10px] font-mono text-neutral-500 print:text-neutral-600">
                    {p.technologies.join(" · ")}
                  </span>
                </div>
                <p className="text-sm print:text-xs text-neutral-400 print:text-neutral-700 leading-relaxed print:leading-snug">
                  {p.caseStudy?.built ?? p.description}{" "}
                  {p.caseStudy?.result}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education & Achievements */}
        <section>
          <h2 className="text-xs font-mono uppercase tracking-widest text-accent print:text-neutral-900 mb-4 print:mb-2 print:font-bold">
            Education &amp; Journey
          </h2>
          <div className="space-y-3 print:space-y-1.5">
            {journey.map((item) => (
              <div
                key={`${item.year}-${item.title}`}
                className="flex flex-col sm:flex-row print:flex-row sm:items-baseline print:items-baseline gap-1 sm:gap-4 print:gap-4"
              >
                <span className="font-mono text-xs print:text-[11px] text-accent print:text-neutral-600 w-20 shrink-0">
                  {item.year}
                </span>
                <div>
                  <div className="font-semibold text-sm print:text-xs text-white print:text-black">
                    {item.title}
                  </div>
                  <div className="text-sm print:text-xs text-neutral-400 print:text-neutral-700">
                    {item.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
