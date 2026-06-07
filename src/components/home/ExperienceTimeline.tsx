"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Building, ChevronRight } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";

const EXPERIENCES = [
  {
    id: "se",
    role: "Software Engineer",
    company: "Naztech Inc.",
    duration: "Apr 2024 - Present",
    responsibilities: [
      "Developing and maintaining enterprise-grade billing and customer management solutions for Dhaka WASA using Spring Boot, Oracle, and Next.js.",
      "Developing One Bank IQ365 (Anti-Money Laundering & Counter-Financing of Terrorism - AML & CFT) Project using Spring Boot, Ext JS, and ETL SQL Server Database.",
      "Optimizing database performance, query runtimes, and configuring ETL procedures for large-scale utility billing and banking surveillance operations.",
      "Participating throughout the software development lifecycle, including requirement analysis, development, testing support, deployment, and production maintenance."
    ],
    tech: ["Spring Boot", "Next.js", "Java", "Oracle", "Ext JS", "SQL Server", "ETL"]
  },
  {
    id: "jse",
    role: "Junior Software Engineer",
    company: "Naztech Inc.",
    duration: "Jul 2022 - Apr 2024",
    responsibilities: [
      "Developed Community Bank ATMRecon (reconciliation solution) project using Spring Boot, Ext JS, Selenium, SQL Server Database, Spring JPA, and Oracle.",
      "Supported, bug fixed, and implemented feature modifications and extensions of Southeast Bank nRemit (Remittance) Project using Spring Boot, Ext JS, and SQL Server Database."
    ],
    tech: ["Spring Boot", "Ext JS", "Selenium", "Spring JPA", "Oracle", "SQL Server"]
  },
  {
    id: "tse",
    role: "Trainee Software Engineer",
    company: "Naztech Inc.",
    duration: "Apr 2022 - Jun 2022",
    responsibilities: [
      "Developed NID Project utilizing Spring JPA, Ext JS, and SQL Server Database.",
      "Gained hands-on experience in corporate software lifecycle, secure database design, and UI components integration."
    ],
    tech: ["Spring JPA", "Ext JS", "SQL Server"]
  }
];

export default function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { experience: dynamicExperience } = usePortfolio();
  
  const currentExperience = dynamicExperience && dynamicExperience.length > 0 ? dynamicExperience : EXPERIENCES;
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-5xl" ref={containerRef}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="font-sans text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-4 block">
            Career Journey
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-black text-white">
            Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Experience</span>
          </h2>
        </motion.div>

        <div className="relative">
          {/* Background Timeline Track */}
          <div className="absolute left-[28px] md:left-1/2 top-0 bottom-0 w-[2px] bg-slate-800 -translate-x-1/2 rounded-full" />
          
          {/* Animated Glow Line */}
          <motion.div 
            className="absolute left-[28px] md:left-1/2 top-0 w-[4px] bg-cyan-500 -translate-x-1/2 rounded-full shadow-[0_0_15px_#06b6d4]"
            style={{ height: lineHeight }}
          />

          <div className="space-y-16">
            {currentExperience.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={exp.id || index} className="relative flex flex-col md:flex-row items-center w-full">
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-[28px] md:left-1/2 w-6 h-6 rounded-full bg-[#020817] border-4 border-cyan-500 -translate-x-1/2 z-10 shadow-[0_0_10px_rgba(6,182,212,0.8)]" />

                  {/* Left Spacer (Desktop) */}
                  <div className={`hidden md:block w-1/2 ${isEven ? 'pr-12 text-right' : 'order-2 pl-12 text-left'}`}>
                    {isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                      >
                        <h3 className="text-2xl font-black text-white font-heading">{exp.role}</h3>
                        <div className="flex items-center justify-end gap-2 text-cyan-400 mt-2 mb-4 font-bold">
                          <Building size={16} /> {exp.company}
                        </div>
                        <span className="inline-block px-4 py-1.5 rounded-full bg-slate-800/50 text-slate-300 text-sm font-semibold border border-slate-700">
                          {exp.duration}
                        </span>
                      </motion.div>
                    )}
                    {!isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.6 }}
                      >
                        <h3 className="text-2xl font-black text-white font-heading">{exp.role}</h3>
                        <div className="flex items-center justify-start gap-2 text-cyan-400 mt-2 mb-4 font-bold">
                          <Building size={16} /> {exp.company}
                        </div>
                        <span className="inline-block px-4 py-1.5 rounded-full bg-slate-800/50 text-slate-300 text-sm font-semibold border border-slate-700">
                          {exp.duration}
                        </span>
                      </motion.div>
                    )}
                  </div>

                  {/* Right Content / Mobile Card */}
                  <div className={`w-full md:w-1/2 pl-[70px] md:pl-0 ${isEven ? 'order-2 md:pl-12' : 'md:pr-12'}`}>
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="bg-[#0a1020] border border-cyan-500/10 p-6 md:p-8 rounded-2xl hover:border-cyan-500/30 transition-colors shadow-lg"
                    >
                      {/* Mobile Header (Hidden on Desktop) */}
                      <div className="md:hidden mb-6 pb-6 border-b border-slate-800">
                        <h3 className="text-xl font-black text-white font-heading">{exp.role}</h3>
                        <div className="flex items-center gap-2 text-cyan-400 mt-2 mb-3 font-bold text-sm">
                          <Building size={14} /> {exp.company}
                        </div>
                        <span className="inline-block px-3 py-1 rounded-full bg-slate-800/50 text-slate-300 text-xs font-semibold border border-slate-700">
                          {exp.duration}
                        </span>
                      </div>

                      <ul className="space-y-3 mb-6">
                        {exp.responsibilities.map((resp, i) => (
                          <li key={i} className="flex items-start gap-3 text-slate-400 text-sm leading-relaxed">
                            <ChevronRight size={16} className="text-cyan-600 mt-0.5 shrink-0" />
                            {resp}
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2">
                        {exp.tech.map(tech => (
                          <span key={tech} className="px-2.5 py-1 bg-[#020817] border border-slate-800 rounded-md text-xs font-semibold text-slate-300">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                  
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
