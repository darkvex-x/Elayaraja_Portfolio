"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { portfolioData } from "../../data/portfolio";

interface NavLink {
  name: string;
  href: string;
}

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("#hero");
  const scrollYRef = useRef(0);

  const navLinks: NavLink[] = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Workflow", href: "#workflow" },
    { name: "Journey", href: "#journey" },
    { name: "Contact", href: "#contact" },
  ];

  const handleScroll = useCallback(() => {
    const y = window.scrollY;
    setIsScrolled(y > 20);
    scrollYRef.current = y;

    // Scroll spy: find which section is currently in view
    const headerOffset = 80;
    const sections = navLinks.map((link) => {
      const el = document.querySelector(link.href);
      if (!el) return null;
      const rect = el.getBoundingClientRect();
      return { ...link, top: rect.top + window.pageYOffset - headerOffset, bottom: rect.bottom + window.pageYOffset - headerOffset };
    }).filter(Boolean) as Array<NavLink & { top: number; bottom: number }>;

    const active = sections.find((s) => y >= s.top && y < s.bottom);
    if (active) setActiveSection(active.href);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    // Run once on mount to set initial active section
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  const scrollProgress = Math.min((scrollYRef.current / 1500) * 100, 100);

  return (
    <>
      {/* Scroll progress bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-accent z-[60] transition-all duration-300"
        style={{ width: `${scrollProgress}%` }}
      ></div>

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-black/70 backdrop-blur-md border-b border-neutral-900" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a
            href="#"
            className="text-xl font-bold tracking-tight text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
          >
            {portfolioData.personal.name}
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-2 py-1 ${
                  activeSection === link.href
                    ? "text-accent"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                {link.name}
              </a>
            ))}
            <a
              href={portfolioData.personal.resume}
              className="text-sm font-medium text-black bg-white hover:bg-neutral-200 transition-colors px-4 py-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Resume
            </a>
          </nav>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-neutral-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 rounded"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-neutral-950 border-b border-neutral-900 overflow-hidden"
            >
              <div className="px-6 py-4 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-base font-medium transition-colors ${
                      activeSection === link.href ? "text-accent" : "text-neutral-300 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
                <a
                  href={portfolioData.personal.resume}
                  className="text-base font-medium text-black bg-white text-center py-2 rounded-md mt-2"
                >
                  Resume
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
