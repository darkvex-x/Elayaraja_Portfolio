"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowUpRight, Copy, Check } from "lucide-react";
import { portfolioData } from "../../data/portfolio";
import { Button } from "../ui/Button";
import { Magnetic } from "../ui/Magnetic";
import { GithubIcon, LinkedinIcon } from "../ui/SocialIcons";

export const Contact = () => {
  const { email, secondaryEmail, github, linkedin } = portfolioData.personal;
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);

  const handleCopy = (addr: string) => {
    navigator.clipboard?.writeText(addr).catch(() => {});
    setCopiedEmail(addr);
    window.setTimeout(() => {
      setCopiedEmail((curr) => (curr === addr ? null : curr));
    }, 1800);
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-32 max-w-7xl mx-auto px-6 text-center"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto p-10 md:p-14 rounded-3xl bg-neutral-900/25 border border-neutral-800/80 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-[30rem] h-[16rem] rounded-full bg-[radial-gradient(ellipse,rgba(0,255,204,0.12)_0%,transparent_70%)] blur-2xl pointer-events-none"
        />

        <p className="relative z-10 text-accent font-mono text-sm mb-4">
          06. What&apos;s Next?
        </p>
        <h2 className="relative z-10 text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
          Get In Touch
        </h2>

        <p className="relative z-10 text-neutral-400 text-lg mb-10 leading-relaxed">
          My inbox is always open. Whether you have a question, a project idea,
          or just want to say hi, I&apos;ll try my best to get back to you!
        </p>

        <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Magnetic>
            <Button
              as="a"
              href={`mailto:${email}`}
              variant="primary"
              size="lg"
              className="!bg-accent !text-black hover:!opacity-90 shadow-accent group"
            >
              Say Hello
              <ArrowUpRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Button>
          </Magnetic>
        </div>

        {/* One-click copyable email pills */}
        <div className="relative z-10 mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          {[email, secondaryEmail].map((addr) => {
            const isCopied = copiedEmail === addr;
            return (
              <div
                key={addr}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-neutral-950/70 border border-neutral-800 hover:border-accent/35 transition-colors text-xs sm:text-sm font-mono"
              >
                <a
                  href={`mailto:${addr}`}
                  className="text-neutral-300 hover:text-accent transition-colors"
                >
                  {addr}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(addr)}
                  aria-label={`Copy ${addr}`}
                  className="p-1 rounded text-neutral-500 hover:text-accent transition-colors"
                  title={isCopied ? "Copied!" : "Copy email"}
                >
                  {isCopied ? (
                    <Check className="w-3.5 h-3.5 text-accent" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div className="relative z-10 mt-8 flex items-center justify-center gap-6">
          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="text-neutral-400 hover:text-accent transition-colors p-2.5 rounded-xl border border-neutral-800 hover:border-accent/40 bg-neutral-950/60"
            aria-label="GitHub"
          >
            <GithubIcon className="w-5 h-5" />
          </a>
          <a
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-neutral-400 hover:text-accent transition-colors p-2.5 rounded-xl border border-neutral-800 hover:border-accent/40 bg-neutral-950/60"
            aria-label="LinkedIn"
          >
            <LinkedinIcon className="w-5 h-5" />
          </a>
          <a
            href={`mailto:${email}`}
            className="text-neutral-400 hover:text-accent transition-colors p-2.5 rounded-xl border border-neutral-800 hover:border-accent/40 bg-neutral-950/60"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </motion.div>
    </section>
  );
};
