"use client";

import React from "react";
import { motion } from "framer-motion";
import { Github, ExternalLink, Server, Database, ShieldAlert, Droplet, Code } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";

const PROJECTS = [
  {
    id: "dhaka-wasa",
    title: "Dhaka WASA Billing & Customer Management",
    type: "Enterprise Utility Billing",
    problem: "Managing billing operations and customer accounts manually for millions of consumers led to processing delays and database performance bottlenecks.",
    value: "Streamlined utility billing workflows, integrated secure payment processing, and optimized Oracle queries to support high-volume runs.",
    tech: ["Spring Boot", "Next.js", "Java", "Oracle", "REST APIs"],
    github: "#",
    live: "#",
    image: "bg-gradient-to-br from-blue-900 to-cyan-950",
    icon: Droplet
  },
  {
    id: "aml-cft",
    title: "Anti-Money Laundering (AML) Platform",
    type: "Enterprise Compliance Software",
    problem: "Manual screening of millions of daily transactions leading to missed compliance risks and high false-positive alerts.",
    value: "Automated 90% of initial screening, reducing compliance team workload by 60% and ensuring 100% regulatory reporting accuracy.",
    tech: ["Spring Boot", "Ext JS", "SQL Server", "Redis"],
    github: "#",
    live: "#",
    image: "bg-gradient-to-br from-cyan-900 to-blue-950",
    icon: ShieldAlert
  },
  {
    id: "atm-recon",
    title: "Automated ATM Reconciliation",
    type: "Core Banking Integration",
    problem: "Discrepancies between ATM switch logs and core banking ledgers took weeks to resolve manually, leading to customer dissatisfaction.",
    value: "Reconciled 50,000+ daily transactions instantly, cutting dispute resolution times from 14 days to under 24 hours.",
    tech: ["Java", "Spring Batch", "Oracle DB", "React"],
    github: "#",
    live: "#",
    image: "bg-gradient-to-br from-blue-900 to-indigo-950",
    icon: Database
  },
  {
    id: "remittance",
    title: "Global Remittance Gateway",
    type: "FinTech Payment System",
    problem: "Fragmented APIs from international exchange houses caused delayed inward remittances and poor tracking.",
    value: "Unified API gateway processing $500M+ annually with zero downtime and real-time status tracking for beneficiaries.",
    tech: ["Spring Boot", "REST API", "PostgreSQL", "Next.js"],
    github: "#",
    live: "#",
    image: "bg-gradient-to-br from-teal-900 to-cyan-950",
    icon: Server
  }
];

const getProjectIcon = (id: string) => {
  switch (id) {
    case "dhaka-wasa":
      return Droplet;
    case "one-bank-iq365":
    case "aml-cft":
      return ShieldAlert;
    case "community-bank-atmrecon":
    case "atm-recon":
      return Database;
    case "southeast-bank-nremit":
    case "remittance":
      return Server;
    default:
      return Code;
  }
};

const getProjectBg = (index: number) => {
  const bgs = [
    "bg-gradient-to-br from-blue-900 to-cyan-950",
    "bg-gradient-to-br from-cyan-900 to-blue-950",
    "bg-gradient-to-br from-blue-900 to-indigo-950",
    "bg-gradient-to-br from-teal-900 to-cyan-950"
  ];
  return bgs[index % bgs.length];
};

export default function FeaturedProjects() {
  const { projects: dynamicProjects } = usePortfolio();
  
  const featured = dynamicProjects ? dynamicProjects.filter(p => p.isFeatured || (p as any).is_featured) : [];
  const currentProjects = featured.length > 0 ? featured : PROJECTS;

  return (
    <section id="projects" className="py-24 relative z-10 bg-[#020817]/80">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-sans text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-4 block">
            Case Studies
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-black text-white">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Projects</span>
          </h2>
        </motion.div>

        <div className="space-y-12">
          {currentProjects.map((project, index) => {
            const Icon = (project as any).icon || getProjectIcon(project.id);
            const projectBg = (project as any).image || getProjectBg(index);
            const projectType = (project as any).tag || (project as any).type;
            const projectProblem = (project as any).problem;
            const projectValue = (project as any).value || (project as any).value_text;
            const projectGithub = (project as any).repo || (project as any).github || "#";
            const projectLive = (project as any).live || "#";
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7 }}
                className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 lg:gap-12 items-center bg-[#0a1020] border border-cyan-500/10 rounded-3xl p-6 md:p-8 hover:border-cyan-500/30 transition-colors`}
              >
                {/* Project Image Placeholder */}
                <div className={`w-full lg:w-1/2 aspect-video rounded-2xl ${projectBg} border border-cyan-500/20 relative overflow-hidden flex items-center justify-center group`}>
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#06b6d41a_1px,transparent_1px),linear-gradient(to_bottom,#06b6d41a_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-20" />
                  <Icon size={64} className="text-cyan-500/50 group-hover:scale-110 transition-transform duration-500" />
                  
                  {/* Subtle overlay glow */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a1020] to-transparent opacity-60" />
                </div>

                {/* Project Details */}
                <div className="w-full lg:w-1/2 flex flex-col justify-center">
                  <span className="text-cyan-400 text-sm font-bold tracking-wider uppercase mb-2">{projectType}</span>
                  <h3 className="text-3xl font-black text-white font-heading mb-6">{project.title}</h3>
                  
                  <div className="space-y-5 mb-8">
                    {projectProblem && (
                      <div>
                        <h4 className="text-sm font-bold text-slate-300 mb-1 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-red-500" /> Problem
                        </h4>
                        <p className="text-slate-400 text-sm leading-relaxed">{projectProblem}</p>
                      </div>
                    )}
                    {projectValue && (
                      <div>
                        <h4 className="text-sm font-bold text-slate-300 mb-1 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Business Value
                        </h4>
                        <p className="text-slate-400 text-sm leading-relaxed">{projectValue}</p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map(tech => (
                      <span key={tech} className="px-3 py-1 bg-blue-950/30 border border-blue-500/20 rounded-full text-xs font-semibold text-blue-300">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    {projectLive && projectLive !== '#' && projectLive !== '' && (
                      <a href={projectLive} className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-full font-bold text-sm tracking-wide transition-colors flex items-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.3)]">
                        <ExternalLink size={16} /> Live Demo
                      </a>
                    )}
                    {projectGithub && projectGithub !== '#' && projectGithub !== '' && (
                      <a href={projectGithub} className="px-6 py-2.5 bg-transparent border border-slate-600 hover:border-slate-400 hover:bg-slate-800 text-white rounded-full font-bold text-sm tracking-wide transition-all flex items-center gap-2">
                        <Github size={16} /> GitHub
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
