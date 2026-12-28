"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { portfolioData } from "../../data/portfolio";
import { Button } from "../ui/Button";
import { ArrowRight, ChevronDown, Code2, Sparkles } from "lucide-react";

const roles = [
  "practical web applications",
  "clean frontend interfaces",
  "AI-assisted software workflows",
  "interactive learning tools",
];

type TerminalEntry =
  | { kind: "cmd"; text: string }
  | { kind: "out"; text: string }
  | { kind: "accent"; text: string }
  | { kind: "json"; key: string; value: string };

const initialHistory: TerminalEntry[] = [
  { kind: "cmd", text: "whoami" },
  { kind: "out", text: "elayaraja.g" },
  { kind: "cmd", text: "cat profile.json" },
  { kind: "json", key: "role", value: '"B.Tech CSE (Applied AI)"' },
  { kind: "json", key: "location", value: '"Tamil Nadu, India"' },
  { kind: "json", key: "stack", value: '["React", "Next.js", "Firebase"]' },
  { kind: "accent", text: 'Type "help" for interactive commands.' },
];

export const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [visibleLines, setVisibleLines] = useState(0);
  const [history, setHistory] = useState<TerminalEntry[]>(initialHistory);
  const [command, setCommand] = useState("");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const terminalScrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Rotate tagline phrase every 3.2s
  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  // Type-in reveal for initial terminal lines
  useEffect(() => {
    if (visibleLines >= initialHistory.length) return;
    const timeout = setTimeout(() => {
      setVisibleLines((prev) => prev + 1);
    }, 220);
    return () => clearTimeout(timeout);
  }, [visibleLines]);

  // Auto-scroll terminal output when history changes
  useEffect(() => {
    const el = terminalScrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [history, visibleLines]);

  // Handle interactive terminal commands
  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([{ kind: "accent", text: 'Cleared. Type "help" anytime.' }]);
      setVisibleLines(1);
      setCommand("");
      return;
    }

    const next: TerminalEntry[] = [{ kind: "cmd", text: raw.trim() }];

    switch (cmd) {
      case "help":
        next.push({
          kind: "out",
          text: "Commands: whoami, skills, projects, journey, contact, resume, clear",
        });
        break;
      case "whoami":
        next.push({
          kind: "out",
          text: `${portfolioData.personal.name} — ${portfolioData.personal.role}`,
        });
        break;
      case "skills":
        next.push({
          kind: "accent",
          text: portfolioData.skills.frontend
            .concat(portfolioData.skills.backend)
            .join(" · "),
        });
        break;
      case "projects":
        next.push({
          kind: "out",
          text: portfolioData.projects.map((p) => `• ${p.title}`).join("   "),
        });
        break;
      case "journey":
        next.push({
          kind: "out",
          text: "2nd Yr CSE @ Takshashila (Kalvium) · SIH 2026 Internal Hackathon",
        });
        break;
      case "contact":
        next.push({
          kind: "accent",
          text: `${portfolioData.personal.email} | ${portfolioData.personal.secondaryEmail}`,
        });
        break;
      case "resume":
        next.push({
          kind: "accent",
          text: "Opening /resume.pdf in a new tab...",
        });
        window.open(portfolioData.personal.resume, "_blank", "noopener,noreferrer");
        break;
      default:
        next.push({
          kind: "out",
          text: `Command not found: "${raw.trim()}". Try "help".`,
        });
        break;
    }

    setHistory((prev) => {
      const merged = [...prev, ...next];
      setVisibleLines(merged.length);
      return merged;
    });
    setCommand("");
  };

  // Mouse-reactive parallax canvas starfield (respects prefers-reduced-motion)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    type Star = {
      baseX: number;
      baseY: number;
      depth: number;
      size: number;
      alpha: number;
      dir: number;
      isMint: boolean;
    };

    let stars: Star[] = [];

    const initStars = () => {
      const count = Math.min(120, Math.floor((width * height) / 11000));
      stars = Array.from({ length: count }, () => ({
        baseX: Math.random() * width,
        baseY: Math.random() * height,
        depth: Math.random() * 0.8 + 0.2,
        size: Math.random() * 1.6 + 0.4,
        alpha: Math.random() * 0.55 + 0.15,
        dir: Math.random() > 0.5 ? 1 : -1,
        isMint: Math.random() > 0.45,
      }));
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = canvas.width = rect ? rect.width : window.innerWidth;
      height = canvas.height = rect ? rect.height : window.innerHeight;
      initStars();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      mouse.tx = nx * 40;
      mouse.ty = ny * 40;
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      for (const star of stars) {
        if (!prefersReducedMotion) {
          star.alpha += 0.004 * star.dir;
          if (star.alpha > 0.75 || star.alpha < 0.12) star.dir *= -1;
        }

        const x = star.baseX + mouse.x * star.depth;
        const y = star.baseY + mouse.y * star.depth;

        ctx.fillStyle = star.isMint
          ? `rgba(0, 255, 204, ${star.alpha})`
          : `rgba(255, 255, 255, ${star.alpha * 0.6})`;
        ctx.beginPath();
        ctx.arc(x, y, star.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    resize();
    renderFrame();

    window.addEventListener("resize", resize, { passive: true });
    if (!prefersReducedMotion) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
    }

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] flex items-center pt-24 pb-16 overflow-hidden bg-[#0a0a0a] bg-grid"
    >
      {/* Parallax starfield canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 z-0 w-full h-full pointer-events-none"
      />

      {/* Ambient mint radial glow */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.12, 1], opacity: [0.22, 0.34, 0.22] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 -right-40 w-[42rem] h-[42rem] rounded-full bg-[radial-gradient(circle,rgba(0,255,204,0.18)_0%,rgba(0,255,204,0.03)_45%,transparent_70%)] blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none z-[1]"
      />

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left: Hero copy & CTAs */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-accent-border bg-accent-surface mb-7"
          >
            <Code2 className="w-3.5 h-3.5 text-accent" />
            <span className="text-accent font-mono text-xs md:text-sm tracking-wide">
              {portfolioData.personal.role}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-bold tracking-tighter text-white mb-6 leading-[1.05]"
          >
            Hello, I&apos;m <br />
            <span className="text-gradient">Elayaraja G.</span>
          </motion.h1>

          <div className="text-lg md:text-2xl text-neutral-400 max-w-xl mb-10 leading-relaxed font-light min-h-[3.5rem] flex items-center flex-wrap gap-x-2">
            <span>I build</span>
            <span className="relative inline-block overflow-hidden align-bottom">
              <AnimatePresence mode="wait">
                <motion.span
                  key={roles[roleIndex]}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="inline-block text-white font-normal border-b border-accent/50 pb-0.5"
                >
                  {roles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22 }}
            className="flex flex-wrap gap-4"
          >
            <Button
              as="a"
              href="#projects"
              variant="primary"
              size="lg"
              className="!bg-accent !text-black hover:!opacity-90 shadow-accent group"
            >
              Explore Projects
              <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button
              as="a"
              href={portfolioData.personal.github}
              target="_blank"
              rel="noreferrer"
              variant="outline"
              size="lg"
              className="hover:!border-accent/60 hover:!text-accent"
            >
              GitHub
            </Button>
          </motion.div>
        </div>

        {/* Right: Interactive Terminal Window */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-5 w-full max-w-md lg:max-w-none mx-auto relative"
        >
          <div
            aria-hidden="true"
            className="hidden sm:block absolute -inset-4 rounded-3xl border border-accent/10 -z-10 rotate-2"
          />

          <div
            onClick={() => inputRef.current?.focus()}
            className="bg-neutral-950/90 border border-neutral-800/90 hover:border-accent/35 transition-colors rounded-2xl overflow-hidden shadow-accent-lg backdrop-blur-md cursor-text"
          >
            {/* Terminal header */}
            <div className="bg-neutral-900/90 px-4 py-3 flex items-center justify-between border-b border-neutral-800">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500/70" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <span className="w-3 h-3 rounded-full bg-green-500/70" />
              </div>
              <span className="text-xs font-mono text-neutral-500">
                elayaraja@darkvex:~
              </span>
              <Sparkles className="w-3.5 h-3.5 text-accent/70" />
            </div>

            {/* Terminal body */}
            <div
              ref={terminalScrollRef}
              className="p-5 sm:p-6 font-mono text-xs sm:text-sm leading-relaxed space-y-2 h-[270px] overflow-y-auto"
            >
              {history.slice(0, visibleLines).map((line, i) => {
                if (line.kind === "cmd") {
                  return (
                    <div key={i} className="flex items-center gap-2 pt-1 first:pt-0">
                      <span className="text-accent select-none">❯</span>
                      <span className="text-white">{line.text}</span>
                    </div>
                  );
                }
                if (line.kind === "out") {
                  return (
                    <div key={i} className="text-neutral-300 pl-5 break-words">
                      {line.text}
                    </div>
                  );
                }
                if (line.kind === "accent") {
                  return (
                    <div key={i} className="text-accent/90 pl-5 break-words">
                      {line.text}
                    </div>
                  );
                }
                return (
                  <div key={i} className="pl-5">
                    <span className="text-neutral-500">&quot;{line.key}&quot;</span>
                    <span className="text-neutral-400">: </span>
                    <span className="text-accent">{line.value}</span>
                  </div>
                );
              })}

              {/* Interactive prompt */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runCommand(command);
                }}
                className="flex items-center gap-2 pt-1"
              >
                <span className="text-accent select-none">❯</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={command}
                  onChange={(e) => setCommand(e.target.value)}
                  placeholder="try: help"
                  aria-label="Interactive portfolio terminal"
                  spellCheck={false}
                  autoComplete="off"
                  className="flex-1 bg-transparent text-white placeholder:text-neutral-600 focus:outline-none caret-accent"
                />
              </form>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll-down indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { delay: 0.8, duration: 0.5 },
          y: { repeat: Infinity, duration: 2.2, ease: "easeInOut" },
        }}
        className="hidden md:flex flex-col items-center gap-1.5 absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-neutral-500 hover:text-accent transition-colors"
      >
        <span className="text-[11px] font-mono tracking-widest uppercase">
          Scroll
        </span>
        <ChevronDown className="w-4 h-4" />
      </motion.a>
    </section>
  );
};
