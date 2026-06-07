'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/common/SectionTitle';
import { Button } from '@/components/common/Button';
import { projects } from '@/data/projects';
import { Github, ExternalLink, ArrowRight, Layers } from 'lucide-react';

export const Projects: React.FC = () => {
  // Show first 3 projects on home page
  const featuredProjects = projects.slice(0, 3);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  return (
    <section id="projects" className="py-20 bg-background relative z-10">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="Featured Projects" 
          subtitle="Selected professional and independent work with a focus on security, architecture, and performance."
        />

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          {featuredProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              className="glass p-6 rounded-3xl glass-hover flex flex-col justify-between h-full relative overflow-hidden group shadow-sm border border-card-border"
            >
              {/* Card top banner glow */}
              <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-accent to-emerald-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />

              <div className="flex flex-col gap-4">
                {/* Tag & Year */}
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-accent">
                  <span className="flex items-center gap-1.5 bg-accent/10 px-3 py-1 rounded-full">
                    <Layers size={12} />
                    {project.tag}
                  </span>
                  <span className="text-text-muted">{project.year}</span>
                </div>

                {/* Title */}
                <h3 className="font-heading text-xl font-bold text-foreground group-hover:text-accent transition-colors">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="font-sans text-sm text-text-muted leading-relaxed line-clamp-4">
                  {project.desc}
                </p>

                {/* Tech Pills */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {project.tech.map((t) => (
                    <span 
                      key={t}
                      className="px-2.5 py-1 text-xs font-semibold rounded-md bg-card-border/40 text-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between border-t border-card-border/50 pt-5 mt-6">
                <span className="font-sans text-xs font-bold text-text-muted">
                  Role: <span className="text-foreground">{project.role}</span>
                </span>
                
                <div className="flex items-center gap-3">
                  {project.repo && (
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full glass hover:text-accent hover:border-accent/40 transition-colors shadow-sm"
                      title="View Repository"
                    >
                      <Github size={16} />
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full glass hover:text-accent hover:border-accent/40 transition-colors shadow-sm"
                      title="View Live Site"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View All Projects Button */}
        <div className="flex justify-center">
          <Link href="/projects">
            <Button variant="outline">
              Explore All Projects
              <ArrowRight size={16} />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;
