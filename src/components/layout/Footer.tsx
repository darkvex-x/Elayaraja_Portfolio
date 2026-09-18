import React from 'react';
import { portfolioData } from '../../data/portfolio';

export const Footer = () => {
  return (
    <footer className="border-t border-neutral-900 bg-black mt-20 md:mt-32">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-neutral-500 text-sm">
            © {new Date().getFullYear()} {portfolioData.personal.name}. All rights reserved.
          </div>
          <div className="flex gap-6 text-sm font-medium text-neutral-400">
            <a href={portfolioData.personal.github} target="_blank" rel="noreferrer" className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 rounded px-1">
              GitHub
            </a>
            <a href={portfolioData.personal.linkedin} target="_blank" rel="noreferrer" className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 rounded px-1">
              LinkedIn
            </a>
            <a href={`mailto:${portfolioData.personal.email}`} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 rounded px-1">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
