"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../../data/portfolio';
import { Button } from '../ui/Button';
import { TextReveal } from '../ui/TextReveal';

export const Hero = () => {
  return (
    <section id="hero" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black" />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3],
            rotate: [0, 90, 0]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-[50%] -right-[20%] w-[100%] h-[150%] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-neutral-800/40 via-transparent to-transparent blur-[100px] rounded-full"
        />
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-neutral-400 font-mono text-sm md:text-base mb-6 tracking-widest uppercase">
              {portfolioData.personal.role}
            </p>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-6 leading-[1.1]"
          >
            Hello, I&apos;m <br />
            <span className="text-neutral-500">Elayaraja G.</span>
          </motion.h1>

          <TextReveal 
            text={portfolioData.personal.tagline}
            delay={0.2}
            className="text-lg md:text-xl text-neutral-400 max-w-2xl mb-10 leading-relaxed font-light"
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <Button as="a" href="#projects" variant="primary" size="lg">
              Explore Projects
            </Button>
            <Button as="a" href={portfolioData.personal.github} target="_blank" rel="noreferrer" variant="outline" size="lg">
              GitHub
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
