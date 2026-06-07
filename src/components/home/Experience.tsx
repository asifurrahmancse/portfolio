'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SectionTitle } from '@/components/common/SectionTitle';
import { experiences, education } from '@/data/experience';
import { Briefcase, GraduationCap, Calendar, MapPin } from 'lucide-react';

export const Experience: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'work' | 'education'>('work');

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
    hidden: { opacity: 0, x: activeTab === 'work' ? -30 : 30 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    },
  };

  return (
    <section id="experience" className="py-20 bg-background relative z-10">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="Professional Journey" 
          subtitle="My timeline of work experiences in software engineering and academic foundation."
        />

        {/* Tab Controls */}
        <div className="flex justify-center items-center gap-4 mb-16">
          <button
            onClick={() => setActiveTab('work')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-sans text-sm font-bold border transition-all cursor-pointer ${
              activeTab === 'work'
                ? 'bg-accent text-white border-accent shadow-md shadow-accent/20'
                : 'bg-card-bg text-text-muted border-card-border hover:border-accent/40'
            }`}
          >
            <Briefcase size={16} />
            Work History
          </button>
          
          <button
            onClick={() => setActiveTab('education')}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-sans text-sm font-bold border transition-all cursor-pointer ${
              activeTab === 'education'
                ? 'bg-accent text-white border-accent shadow-md shadow-accent/20'
                : 'bg-card-bg text-text-muted border-card-border hover:border-accent/40'
            }`}
          >
            <GraduationCap size={16} />
            Education
          </button>
        </div>

        {/* Timeline Frame */}
        <div className="max-w-3xl mx-auto relative pl-6 sm:pl-8 border-l-2 border-card-border">
          <AnimatePresence mode="wait">
            {activeTab === 'work' ? (
              <motion.div
                key="work-timeline"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                exit="hidden"
                className="flex flex-col gap-10"
              >
                {experiences.map((exp, idx) => (
                  <motion.div
                    key={`${exp.title}-${idx}`}
                    variants={itemVariants}
                    className="relative flex flex-col gap-3 group"
                  >
                    {/* Timeline node icon */}
                    <div className="absolute -left-[39px] sm:-left-[47px] top-1.5 p-2 bg-background border-2 border-accent text-accent rounded-full transition-transform group-hover:scale-110 shadow-sm z-10">
                      <Briefcase size={14} />
                    </div>

                    {/* Content Card */}
                    <div className="glass p-6 rounded-2xl glass-hover flex flex-col gap-3">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-card-border/50 pb-3">
                        <div className="flex flex-col gap-1">
                          <h4 className="font-heading text-lg font-bold text-foreground">
                            {exp.title}
                          </h4>
                          <span className="font-sans text-sm font-semibold text-accent flex items-center gap-1">
                            <MapPin size={12} />
                            {exp.location}
                          </span>
                        </div>
                        <span className="font-sans text-xs font-bold text-text-muted flex items-center gap-1.5 bg-card-border/40 px-3 py-1 rounded-full self-start sm:self-center">
                          <Calendar size={12} />
                          {exp.date}
                        </span>
                      </div>
                      
                      {/* Tasks List */}
                      <ul className="list-none flex flex-col gap-2 font-sans text-sm text-text-muted">
                        {exp.tasks.map((task, tIdx) => (
                          <li key={tIdx} className="flex items-start gap-2 leading-relaxed">
                            <span className="text-accent mt-1.5 min-w-1.5 h-1.5 rounded-full bg-accent" />
                            {task}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="edu-timeline"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                exit="hidden"
                className="flex flex-col gap-10"
              >
                {education.map((edu, idx) => (
                  <motion.div
                    key={`${edu.title}-${idx}`}
                    variants={itemVariants}
                    className="relative flex flex-col gap-3 group"
                  >
                    {/* Timeline node icon */}
                    <div className="absolute -left-[39px] sm:-left-[47px] top-1.5 p-2 bg-background border-2 border-accent text-accent rounded-full transition-transform group-hover:scale-110 shadow-sm z-10">
                      <GraduationCap size={14} />
                    </div>

                    {/* Content Card */}
                    <div className="glass p-6 rounded-2xl glass-hover flex flex-col gap-3">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-card-border/50 pb-3">
                        <div className="flex flex-col gap-1">
                          <h4 className="font-heading text-lg font-bold text-foreground">
                            {edu.title}
                          </h4>
                          <span className="font-sans text-sm font-semibold text-accent flex items-center gap-1">
                            <MapPin size={12} />
                            {edu.location}
                          </span>
                        </div>
                        <span className="font-sans text-xs font-bold text-text-muted flex items-center gap-1.5 bg-card-border/40 px-3 py-1 rounded-full self-start sm:self-center">
                          <Calendar size={12} />
                          {edu.year}
                        </span>
                      </div>
                      
                      <p className="font-sans text-sm text-text-muted leading-relaxed">
                        {edu.desc}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default Experience;
