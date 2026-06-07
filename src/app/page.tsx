'use client';

import React from 'react';
import { motion, useScroll } from 'framer-motion';
import Hero from '@/components/home/Hero';
import About from '@/components/home/About';
import Skills from '@/components/home/Skills';
import StatisticsSection from '@/components/home/StatisticsSection';
import BankingExpertise from '@/components/home/BankingExpertise';
import FeaturedProjects from '@/components/home/FeaturedProjects';
import ExperienceTimeline from '@/components/home/ExperienceTimeline';
import ContactSection from '@/components/home/ContactSection';

export default function Home() {
  const { scrollYProgress } = useScroll();

  return (
    <>
      {/* Global Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-600 origin-left z-[100] shadow-[0_0_10px_#06b6d4]"
        style={{ scaleX: scrollYProgress }}
      />
      
      <div className="relative overflow-hidden flex flex-col gap-12">
        <Hero />
        <About />
        <Skills />
        <StatisticsSection />
        <BankingExpertise />
        <FeaturedProjects />
        <ExperienceTimeline />
        <ContactSection />
      </div>
    </>
  );
}
