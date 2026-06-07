'use client';

import React from 'react';
import { profile as staticProfile } from '@/data/profile';
import { Github, Linkedin, Mail } from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { profile: dynamicProfile } = usePortfolio();

  const currentProfile = dynamicProfile || staticProfile;
  const name = currentProfile.name;
  const githubUrl = (currentProfile as any).socials?.github || (currentProfile as any).github || "";
  const linkedinUrl = (currentProfile as any).socials?.linkedin || (currentProfile as any).linkedin || "";
  const emailUrl = (currentProfile as any).socials?.email || (currentProfile as any).email_link || `mailto:${currentProfile.email}`;

  return (
    <footer className="bg-background border-t border-card-border py-12 relative z-10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Copyright */}
        <div className="text-center md:text-left">
          <p className="text-text-muted text-sm">
            &copy; {currentYear} {name}. All rights reserved.
          </p>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-4">
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full glass hover:text-accent hover:border-accent/40 transition-all shadow-md"
              aria-label="GitHub Profile"
            >
              <Github size={18} />
            </a>
          )}
          {linkedinUrl && (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full glass hover:text-accent hover:border-accent/40 transition-all shadow-md"
              aria-label="LinkedIn Profile"
            >
              <Linkedin size={18} />
            </a>
          )}
          {emailUrl && (
            <a
              href={emailUrl}
              className="p-2.5 rounded-full glass hover:text-accent hover:border-accent/40 transition-all shadow-md"
              aria-label="Email Me"
            >
              <Mail size={18} />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
