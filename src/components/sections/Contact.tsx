"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, ArrowUpRight } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../ui/SocialIcons";
import { portfolioData } from "../../data/portfolio";
import { Button } from "../ui/Button";
import { Magnetic } from "../ui/Magnetic";

export const Contact = () => {
  const { email, secondaryEmail, github, linkedin } = portfolioData.personal;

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

        <div className="relative z-10 mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-sm font-mono text-neutral-400">
          <a
            href={`mailto:${email}`}
            className="hover:text-accent transition-colors"
          >
            {email}
          </a>
          <span className="hidden sm:inline text-neutral-700" aria-hidden="true">
            •
          </span>
          <a
            href={`mailto:${secondaryEmail}`}
            className="hover:text-accent transition-colors"
          >
            {secondaryEmail}
          </a>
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
