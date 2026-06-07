"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronRight, ChevronLeft, Github, Linkedin, Moon, Sun, ExternalLink } from "lucide-react";
import { profile as staticProfile } from "@/data/profile";
import { useTheme } from "@/hooks/useTheme";
import { usePortfolio } from "@/context/PortfolioContext";

export default function SocialSidebar() {
  const [isExpanded, setIsExpanded] = useState(true);
  const { theme, toggleTheme } = useTheme();
  const { profile: dynamicProfile } = usePortfolio();
  
  const currentProfile = dynamicProfile || staticProfile;
  const githubUrl = (currentProfile as any).socials?.github || (currentProfile as any).github || "";
  const linkedinUrl = (currentProfile as any).socials?.linkedin || (currentProfile as any).linkedin || "";
  const resumeUrl = (currentProfile as any).resumeUrl || (currentProfile as any).resume_url || "";

  return (
    <motion.div 
      className="fixed left-0 top-1/2 -translate-y-1/2 z-50 flex items-center"
      animate={{ x: isExpanded ? 16 : -68 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
    >
      <div 
        className="bg-[#0b1120] border border-slate-800/80 shadow-2xl backdrop-blur-xl rounded-[2rem] py-6 px-3 flex flex-col gap-6 items-center relative min-w-[56px]"
      >
        {/* Toggle Button: Positioned absolute on the right edge */}
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="absolute -right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#0b1120] border border-slate-800/80 hover:border-accent hover:text-accent transition-colors flex items-center justify-center text-slate-300 cursor-pointer shadow-md z-50"
          aria-label={isExpanded ? "Collapse Sidebar" : "Expand Sidebar"}
        >
          {isExpanded ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
        </button>

        {/* Social Links (YouTube and Twitter removed) */}
        <div className="flex flex-col gap-6 my-2">
          {githubUrl && (
            <a 
              href={githubUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-white hover:text-accent hover:scale-110 transition-all flex justify-center"
              title="GitHub"
            >
              <Github size={22} strokeWidth={1.5} />
            </a>
          )}
          {linkedinUrl && (
            <a 
              href={linkedinUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#0077b5] hover:text-accent hover:scale-110 transition-all flex justify-center"
              title="LinkedIn"
            >
              <Linkedin size={22} strokeWidth={1.5} />
            </a>
          )}
        </div>

        {/* Utilities */}
        <div className="flex flex-col gap-4 mt-2">
          {/* Functional Theme Toggle */}
          <button 
            onClick={toggleTheme}
            className="w-11 h-11 rounded-[14px] flex items-center justify-center border-[1.5px] border-slate-700/60 hover:border-accent hover:bg-slate-800/30 transition-all text-white cursor-pointer"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? <Sun size={18} strokeWidth={1.5} /> : <Moon size={18} strokeWidth={1.5} />}
          </button>
          
          {/* External Link Action (Resume download) */}
          {resumeUrl && (
            <a 
              href={resumeUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-11 h-11 rounded-[14px] bg-[#3a2072] flex items-center justify-center hover:bg-[#4d2b99] transition-all text-white shadow-[0_0_15px_rgba(58,32,114,0.5)] cursor-pointer"
              title="View Resume"
            >
              <ExternalLink size={18} strokeWidth={1.5} />
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
}
