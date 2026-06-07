'use client';

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects as staticProjects } from '@/data/projects';
import { Button } from '@/components/common/Button';
import { SectionTitle } from '@/components/common/SectionTitle';
import { Github, ExternalLink, Search, Layers, ChevronDown, ChevronUp } from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';

const tags = ['All', 'FinTech / Banking', 'GovTech / Utilities', 'Utility & Tools'];

export default function ProjectsPage() {
  const [selectedTag, setSelectedTag] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedProjectId, setExpandedProjectId] = useState<string | null>(null);
  
  const { projects: dynamicProjects } = usePortfolio();
  const currentProjects = dynamicProjects && dynamicProjects.length > 0 ? dynamicProjects : staticProjects;

  const toggleExpand = (id: string) => {
    if (expandedProjectId === id) {
      setExpandedProjectId(null);
    } else {
      setExpandedProjectId(id);
    }
  };

  const filteredProjects = useMemo(() => {
    return currentProjects.filter((project) => {
      const matchesTag = selectedTag === 'All' || project.tag === selectedTag;
      const matchesSearch = 
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tech.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesTag && matchesSearch;
    });
  }, [selectedTag, searchQuery]);

  return (
    <div className="min-h-screen pt-32 pb-20 relative overflow-hidden bg-background">
      {/* Background glow blobs */}
      <div className="bg-glow top-1/4 left-1/2 -translate-x-1/2 opacity-30" />

      <div className="container mx-auto px-6 relative z-10">
        <SectionTitle 
          title="All Projects" 
          subtitle="An index of professional applications and standalone research work."
        />

        {/* Search & Filter Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto mb-16">
          {/* Tag filters */}
          <div className="flex flex-wrap items-center gap-2.5 order-2 md:order-1">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-full font-sans text-xs sm:text-sm font-semibold tracking-wide border transition-all cursor-pointer ${
                  selectedTag === tag
                    ? 'bg-accent text-white border-accent shadow-md shadow-accent/20'
                    : 'bg-card-bg text-text-muted border-card-border hover:border-accent/40'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full md:w-80 order-1 md:order-2">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
            <input
              type="text"
              placeholder="Search title, desc, tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full border border-card-border bg-card-bg/60 text-foreground placeholder-text-muted focus:outline-none focus:border-accent transition-colors font-sans text-sm"
            />
          </div>
        </div>

        {/* Projects Index Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-sans text-text-muted italic">No projects found matching the criteria.</p>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto"
          >
            {filteredProjects.map((project) => {
              const isExpanded = expandedProjectId === project.id;
              
              return (
                <motion.div
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5 }}
                  className="glass p-6 rounded-3xl flex flex-col justify-between h-fit relative border border-card-border group"
                >
                  <div className="flex flex-col gap-4">
                    {/* Header */}
                    <div className="flex justify-between items-center text-xs font-bold uppercase tracking-wider text-accent">
                      <span className="flex items-center gap-1.5 bg-accent/10 px-3 py-1 rounded-full">
                        <Layers size={12} />
                        {project.tag}
                      </span>
                      <span className="text-text-muted">{project.year}</span>
                    </div>

                    {/* Title */}
                    <h3 className="font-heading text-xl font-bold text-foreground">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="font-sans text-sm text-text-muted leading-relaxed">
                      {project.desc}
                    </p>

                    {/* Tech List */}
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

                    {/* Detailed bullet list (Collapsible) */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden border-t border-card-border/50 pt-4 mt-2"
                        >
                          <h4 className="font-heading text-sm font-bold text-foreground mb-3">Key Features & Technical Details:</h4>
                          <ul className="list-none flex flex-col gap-2.5 font-sans text-sm text-text-muted">
                            {project.details.map((detail, dIdx) => (
                              <li key={dIdx} className="flex items-start gap-2 leading-relaxed">
                                <span className="text-accent mt-1.5 min-w-1.5 h-1.5 rounded-full bg-accent" />
                                {detail}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Actions & Expansion Trigger */}
                  <div className="flex items-center justify-between border-t border-card-border/50 pt-5 mt-6">
                    <button
                      onClick={() => toggleExpand(project.id)}
                      className="flex items-center gap-1 font-sans text-xs font-bold text-accent hover:text-accent-glow transition-colors cursor-pointer"
                    >
                      {isExpanded ? (
                        <>
                          Hide Details <ChevronUp size={14} />
                        </>
                      ) : (
                        <>
                          Show Details <ChevronDown size={14} />
                        </>
                      )}
                    </button>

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
              );
            })}
          </motion.div>
        )}
      </div>
    </div>
  );
}
