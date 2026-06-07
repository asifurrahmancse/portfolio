'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/common/SectionTitle';
import { skills as staticSkills } from '@/data/skills';
import { Shield, Code, Database, Settings } from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';

const categories = ['All', 'Front-End', 'Back-End', 'Database', 'Security', 'DevOps & Tools', 'QA & Automation'];

export const Skills: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const { skills: dynamicSkills } = usePortfolio();
  
  const currentSkills = dynamicSkills && dynamicSkills.length > 0 ? dynamicSkills : staticSkills;

  const filteredSkills = activeCategory === 'All'
    ? currentSkills
    : currentSkills.filter(skill => skill.category === activeCategory);

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Front-End':
        return <Code className="w-4 h-4 text-sky-500" />;
      case 'Back-End':
        return <Settings className="w-4 h-4 text-emerald-500" />;
      case 'Database':
        return <Database className="w-4 h-4 text-amber-500" />;
      case 'Security':
        return <Shield className="w-4 h-4 text-red-500" />;
      case 'DevOps & Tools':
        return <Settings className="w-4 h-4 text-teal-500" />;
      case 'QA & Automation':
        return <Shield className="w-4 h-4 text-purple-500" />;
      default:
        return <Code className="w-4 h-4 text-accent" />;
    }
  };

  return (
    <section id="skills" className="py-20 bg-background relative z-10">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="My Skills" 
          subtitle="A multidisciplinary toolset tailored for robustness, performance, and digital security."
        />

        {/* Filter Bar */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-full font-sans text-xs sm:text-sm font-semibold tracking-wide border transition-all cursor-pointer ${
                activeCategory === category
                  ? 'bg-accent text-white border-accent shadow-md shadow-accent/20'
                  : 'bg-card-bg text-text-muted border-card-border hover:border-accent/40'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <motion.div 
          layout
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {filteredSkills.map((skill) => (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="glass p-6 rounded-2xl flex flex-col gap-4 relative overflow-hidden group border border-card-border hover:border-accent/40 shadow-sm"
            >
              {/* Category indicator & Name */}
              <div className="flex items-start justify-between gap-4">
                <span className="font-heading font-extrabold text-base text-foreground leading-tight">
                  {skill.name}
                </span>
                <div className="p-2 rounded-xl bg-card-border/50">
                  {getCategoryIcon(skill.category)}
                </div>
              </div>

              {/* Progress Bar Container */}
              <div className="flex flex-col gap-2 mt-auto">
                <div className="flex items-center justify-between text-xs font-semibold text-text-muted">
                  <span>Proficiency</span>
                  <span className="text-accent">{skill.level}</span>
                </div>
                
                {/* Visual Fill Track */}
                <div className="h-2 w-full rounded-full bg-card-border overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: skill.level }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.1 }}
                    className="h-full bg-gradient-to-r from-accent to-emerald-500 rounded-full"
                  />
                </div>
              </div>

              {/* Decorative Subtle Background Glow on Card Hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
