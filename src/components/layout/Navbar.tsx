"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { Menu, X, Search } from "lucide-react";
import { portfolioData } from "../../data/portfolio";

interface NavLink {
  name: string;
  href: string;
}

const navLinks: NavLink[] = [
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Workflow", href: "#workflow" },
  { name: "Journey", href: "#journey" },
  { name: "Contact", href: "#contact" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const handleScroll = useCallback(() => {
    const y = window.scrollY;
    setIsScrolled(y > 20);

    // If near the bottom of the page, highlight Contact
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 80) {
      setActiveSection("#contact");
      return;
    }

    if (y < 200) {
      setActiveSection("");
      return;
    }

    const offset = 140;
    let current = "";
    for (const link of navLinks) {
      const el = document.querySelector(link.href) as HTMLElement | null;
      if (el && y + offset >= el.offsetTop) {
        current = link.href;
      }
    }
    setActiveSection(current);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    const rafId = window.requestAnimationFrame(handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, [handleScroll]);

  return (
    <>
      {/* Scroll progress bar */}
      <motion.div
        aria-hidden="true"
        className="print:hidden fixed top-0 left-0 right-0 h-[2px] bg-accent origin-left z-[60] shadow-[0_0_10px_rgba(0,255,204,0.6)]"
        style={{ scaleX }}
      />

      <header
        className={`print:hidden fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-black/75 backdrop-blur-md border-b border-neutral-900/90"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <a
            href="#hero"
            className="text-xl font-bold tracking-tight text-white hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded flex items-center gap-2"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_rgba(0,255,204,0.8)]" />
            {portfolioData.personal.name}
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  className={`relative text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-2 py-1 ${
                    isActive
                      ? "text-accent"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute left-2 right-2 -bottom-0.5 h-[2px] bg-accent rounded-full"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new Event("open-command-palette"))
              }
              aria-label="Open command palette"
              className="inline-flex items-center gap-2 text-xs font-mono text-neutral-400 hover:text-accent border border-neutral-800 hover:border-accent/40 bg-neutral-950/60 px-2.5 py-1.5 rounded-md transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Search</span>
              <kbd className="px-1.5 py-0.5 text-[10px] rounded bg-neutral-900 border border-neutral-700 text-neutral-400">
                ⌘K
              </kbd>
            </button>
            <Link
              href="/resume"
              className="text-sm font-medium text-accent border border-accent/40 bg-accent-surface hover:bg-accent hover:text-black transition-all px-4 py-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Resume
            </Link>
          </nav>

          {/* Mobile Toggle */}
          <button
            type="button"
            className="md:hidden text-neutral-400 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded p-1"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close mobile menu" : "Open mobile menu"}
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
              className="md:hidden bg-neutral-950/95 backdrop-blur-lg border-b border-neutral-900 overflow-hidden"
            >
              <nav className="px-6 py-4 flex flex-col gap-3" aria-label="Mobile">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-base font-medium transition-colors py-1 ${
                      activeSection === link.href
                        ? "text-accent"
                        : "text-neutral-300 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
                <Link
                  href="/resume"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-black bg-accent hover:opacity-90 text-center py-2.5 rounded-md mt-2 transition-opacity"
                >
                  Resume
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
