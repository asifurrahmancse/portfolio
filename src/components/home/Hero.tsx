'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { profile as staticProfile } from '@/data/profile';
import { Briefcase, Code, GraduationCap, Globe, Terminal, Shield, ChevronRight } from 'lucide-react';
import FloatingFeatureBadges from './FloatingFeatureBadges';
import { usePortfolio } from '@/context/PortfolioContext';

export const Hero: React.FC = () => {
  const { profile: dynamicProfile } = usePortfolio();
  const currentProfile = (dynamicProfile || staticProfile) as any;

  const nameParts = currentProfile.name.split(' ');
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(' ');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  const handleScrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactElement = document.getElementById('contact');
    if (contactElement) {
      contactElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    const projectsElement = document.getElementById('projects');
    if (projectsElement) {
      projectsElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center pt-32 pb-16 overflow-hidden bg-transparent"
    >

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center max-w-6xl mx-auto">

          {/* Left Column: Text Content & Stats */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col gap-8 text-left"
          >
            {/* Header name stacked */}
            <motion.div variants={itemVariants} className="flex flex-col mb-2">
              <span className="font-sans text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-4">
                {currentProfile.title}
              </span>
              <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[1.1] text-white">
                {firstName} <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">{lastName}</span>
              </h1>
            </motion.div>

            <motion.div variants={itemVariants} className="flex items-start gap-4 max-w-lg">
              <div className="w-10 h-[2px] bg-cyan-500 mt-3 shrink-0 rounded-full shadow-[0_0_8px_#06b6d4]" />
              <p className="font-sans text-base md:text-lg text-slate-400 leading-relaxed">
                {currentProfile.headline}
              </p>
            </motion.div>

            {/* Call to Action Buttons */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-4 mt-4">
              {/* VIEW WORK BUTTON */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleScrollToProjects}
                className="relative overflow-hidden group px-8 py-3.5 bg-cyan-500 text-white rounded-full font-bold text-sm tracking-wide flex items-center gap-3 shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all cursor-pointer"
              >
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative z-10">VIEW PROJECTS</span>
                <div className="relative z-10 w-6 h-6 rounded-full bg-white/20 text-white flex items-center justify-center backdrop-blur-sm">
                  <Code size={14} />
                </div>
              </motion.button>

              {/* CONTACT ME BUTTON */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleScrollToContact}
                className="px-8 py-3.5 border border-cyan-500/30 bg-[#0a1020]/80 backdrop-blur-md text-cyan-50 hover:bg-cyan-500/10 rounded-full font-bold text-sm tracking-wide transition-all cursor-pointer shadow-[0_0_15px_rgba(6,182,212,0.1)]"
              >
                CONTACT ME
              </motion.button>
            </motion.div>

            {/* Horizontal Divider */}
            <motion.div variants={itemVariants} className="h-[1px] w-full bg-card-border/60 my-2" />

            {/* Stats Row */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 md:grid-cols-4 gap-6 text-left"
            >
              {/* Stat 1 */}
              <div className="flex flex-col gap-1.5">
                <span className="font-heading text-[10px] font-black text-text-muted uppercase tracking-widest">
                  Experience
                </span>
                <span className="font-sans text-base font-extrabold text-white flex items-center gap-1.5">
                  {currentProfile.stat_experience || "4+ Years"} <Briefcase size={14} className="text-accent" />
                </span>
              </div>

              {/* Stat 2 */}
              <div className="flex flex-col gap-1.5">
                <span className="font-heading text-[10px] font-black text-text-muted uppercase tracking-widest">
                  Projects
                </span>
                <span className="font-sans text-base font-extrabold text-white flex items-center gap-1.5">
                  {currentProfile.stat_projects || "8+ Total"} <Code size={14} className="text-accent" />
                </span>
              </div>

              {/* Stat 3 */}
              <div className="flex flex-col gap-1.5">
                <span className="font-heading text-[10px] font-black text-text-muted uppercase tracking-widest">
                  Education
                </span>
                <span className="font-sans text-base font-extrabold text-white flex items-center gap-1.5">
                  {currentProfile.stat_education || "B.Sc CSE"} <GraduationCap size={14} className="text-accent" />
                </span>
              </div>

              {/* Stat 4 */}
              <div className="flex flex-col gap-1.5">
                <span className="font-heading text-[10px] font-black text-text-muted uppercase tracking-widest">
                  Company
                </span>
                <span className="font-sans text-base font-extrabold text-white flex items-center gap-1.5">
                  {currentProfile.stat_company || "Naztech Inc."} <Globe size={14} className="text-accent" />
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column: Profile Image Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="lg:col-span-5 flex justify-center relative"
          >
            {/* The photo container resembling the design with glowing border */}
            <div className="relative w-full max-w-[340px] aspect-[3/4] rounded-[40px] p-[2px] bg-gradient-to-b from-cyan-400/50 via-blue-600/20 to-transparent shadow-[0_0_40px_rgba(6,182,212,0.2)] z-10 group">
              <div className="w-full h-full rounded-[38px] overflow-hidden bg-[#020817] relative">
                <img
                  alt={currentProfile.name}
                  src="/assets/images/profile.jpg"
                  className="w-full h-full object-cover select-none transition-transform duration-700 group-hover:scale-105 opacity-90"
                />
                {/* Dark overlay gradient at the bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#020817] via-transparent to-transparent opacity-80 pointer-events-none" />
              </div>
            </div>

            {/* Floating Soft Pill (Software Engineer badge on image) */}
            <div className="absolute top-8 -left-6 z-20 glass px-5 py-3 rounded-2xl border border-white/10 flex items-center gap-3 shadow-lg backdrop-blur-md">
              <div className="p-2 bg-accent/10 text-accent rounded-xl">
                <Shield size={16} />
              </div>
              <div className="flex flex-col text-left leading-tight">
                <span className="font-heading text-[9px] font-black text-text-muted uppercase tracking-wider">SOFTWARE</span>
                <span className="font-sans text-sm font-extrabold text-white">Engineer</span>
              </div>
            </div>

            {/* Continuous Animated Feature Badges */}
            <FloatingFeatureBadges />

            {/* Decorative subtle background circle ring */}
            <div className="absolute -inset-4 rounded-[48px] border border-accent/10 pointer-events-none z-0" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
