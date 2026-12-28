"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Copy,
  Check,
  FileText,
  FolderGit2,
  Mail,
  Search,
  User,
  Wrench,
  Workflow,
  Compass,
  X,
} from "lucide-react";
import { portfolioData } from "../../data/portfolio";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

interface CommandAction {
  id: string;
  label: string;
  hint: string;
  group: "Navigate" | "Actions" | "Links";
  icon: React.ComponentType<{ className?: string }>;
  keywords?: string;
  run: () => void;
}

export const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const closePalette = () => {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  };

  const navigateToSection = (hash: string) => {
    closePalette();
    if (window.location.pathname !== "/") {
      router.push(`/${hash}`);
      return;
    }
    const el = document.querySelector(hash);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const copyText = (id: string, value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId(null);
      closePalette();
    }, 650);
  };

  const actions: CommandAction[] = useMemo(
    () => [
      {
        id: "nav-about",
        label: "Go to About",
        hint: "01",
        group: "Navigate",
        icon: User,
        keywords: "bio focus stats",
        run: () => navigateToSection("#about"),
      },
      {
        id: "nav-skills",
        label: "Go to Skills",
        hint: "02",
        group: "Navigate",
        icon: Wrench,
        keywords: "stack tech react nextjs firebase",
        run: () => navigateToSection("#skills"),
      },
      {
        id: "nav-projects",
        label: "Go to Projects",
        hint: "03",
        group: "Navigate",
        icon: FolderGit2,
        keywords: "work digi moi logix memory card",
        run: () => navigateToSection("#projects"),
      },
      {
        id: "nav-workflow",
        label: "Go to How I Build",
        hint: "04",
        group: "Navigate",
        icon: Workflow,
        keywords: "process ai workflow",
        run: () => navigateToSection("#workflow"),
      },
      {
        id: "nav-journey",
        label: "Go to Journey",
        hint: "05",
        group: "Navigate",
        icon: Compass,
        keywords: "education sih hackathon kalvium",
        run: () => navigateToSection("#journey"),
      },
      {
        id: "nav-contact",
        label: "Go to Contact",
        hint: "06",
        group: "Navigate",
        icon: Mail,
        keywords: "email reach out hire",
        run: () => navigateToSection("#contact"),
      },
      {
        id: "act-resume-page",
        label: "Open Interactive Resume",
        hint: "/resume",
        group: "Actions",
        icon: FileText,
        keywords: "cv print pdf",
        run: () => {
          closePalette();
          router.push("/resume");
        },
      },
      {
        id: "act-resume-pdf",
        label: "Download Resume PDF",
        hint: "PDF",
        group: "Actions",
        icon: FileText,
        keywords: "resume pdf download",
        run: () => {
          closePalette();
          window.open(portfolioData.personal.resume, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-copy-email",
        label: `Copy ${portfolioData.personal.email}`,
        hint: copiedId === "act-copy-email" ? "Copied!" : "Copy",
        group: "Actions",
        icon: copiedId === "act-copy-email" ? Check : Copy,
        keywords: "email primary copy mail",
        run: () => copyText("act-copy-email", portfolioData.personal.email),
      },
      {
        id: "act-copy-email-2",
        label: `Copy ${portfolioData.personal.secondaryEmail}`,
        hint: copiedId === "act-copy-email-2" ? "Copied!" : "Copy",
        group: "Actions",
        icon: copiedId === "act-copy-email-2" ? Check : Copy,
        keywords: "email secondary copy mail",
        run: () =>
          copyText("act-copy-email-2", portfolioData.personal.secondaryEmail),
      },
      {
        id: "link-github",
        label: "Open GitHub Profile",
        hint: "External",
        group: "Links",
        icon: GithubIcon,
        keywords: "code repos darkvex-x",
        run: () => {
          closePalette();
          window.open(portfolioData.personal.github, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "link-linkedin",
        label: "Open LinkedIn Profile",
        hint: "External",
        group: "Links",
        icon: LinkedinIcon,
        keywords: "social career network",
        run: () => {
          closePalette();
          window.open(
            portfolioData.personal.linkedin,
            "_blank",
            "noopener,noreferrer"
          );
        },
      },
    ],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [copiedId, router]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q) ||
        (a.keywords?.toLowerCase().includes(q) ?? false)
    );
  }, [actions, query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpen(false);
        setQuery("");
        setActiveIndex(0);
      }
    };

    const handleCustomOpen = () => {
      setOpen(true);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("open-command-palette", handleCustomOpen);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("open-command-palette", handleCustomOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 20);
    return () => window.clearTimeout(t);
  }, [open]);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev + 1) % filtered.length : 0
      );
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) =>
        filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
      );
    } else if (e.key === "Enter" && filtered[activeIndex]) {
      e.preventDefault();
      filtered[activeIndex].run();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={closePalette}
          className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[14vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl rounded-2xl bg-neutral-950 border border-neutral-800 shadow-[0_24px_80px_rgba(0,0,0,0.85),0_0_40px_rgba(0,255,204,0.08)] overflow-hidden"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-neutral-800">
              <Search className="w-4 h-4 text-accent shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder="Type a command or search..."
                className="flex-1 bg-transparent text-sm text-white placeholder:text-neutral-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={closePalette}
                aria-label="Close command palette"
                className="text-neutral-500 hover:text-white transition-colors p-1 rounded"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-neutral-500 font-mono">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                filtered.map((action, idx) => {
                  const Icon = action.icon;
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={action.run}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left text-sm transition-colors ${
                        isActive
                          ? "bg-accent-surface text-white border border-accent/25"
                          : "text-neutral-300 border border-transparent hover:bg-neutral-900"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? "text-accent" : "text-neutral-500"
                          }`}
                        />
                        <span className="truncate">{action.label}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span
                          className={`font-mono text-[11px] ${
                            isActive ? "text-accent" : "text-neutral-600"
                          }`}
                        >
                          {action.hint}
                        </span>
                        {isActive && (
                          <ArrowRight className="w-3.5 h-3.5 text-accent" />
                        )}
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer hints */}
            <div className="px-4 py-2.5 border-t border-neutral-900 bg-black/40 flex items-center justify-between text-[11px] font-mono text-neutral-500">
              <span>↑↓ Navigate · ↵ Select</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
