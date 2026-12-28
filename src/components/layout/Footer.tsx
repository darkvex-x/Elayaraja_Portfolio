import React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/SocialIcons";
import { portfolioData } from "../../data/portfolio";

export const Footer = () => {
  return (
    <footer className="print:hidden border-t border-neutral-900 bg-black mt-16 md:mt-24">
      <div className="max-w-7xl mx-auto px-6 py-10 md:py-12 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left space-y-1">
          <div className="text-neutral-400 text-sm">
            © {new Date().getFullYear()} {portfolioData.personal.name}. All
            rights reserved.
          </div>
          <div className="text-neutral-600 text-xs font-mono">
            Built with Next.js, Tailwind CSS &amp; Framer Motion
          </div>
        </div>

        <div className="flex items-center gap-5">
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-neutral-500 hover:text-accent transition-colors p-1.5 rounded"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href={portfolioData.personal.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-neutral-500 hover:text-accent transition-colors p-1.5 rounded"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${portfolioData.personal.email}`}
            aria-label="Email"
            className="text-neutral-500 hover:text-accent transition-colors p-1.5 rounded"
          >
            <Mail className="w-4 h-4" />
          </a>
          <span className="h-4 w-px bg-neutral-800" aria-hidden="true" />
          <a
            href="#hero"
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-400 hover:text-accent transition-colors"
          >
            Top
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
};
