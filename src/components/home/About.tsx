'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/common/SectionTitle';
import { profile as staticProfile } from '@/data/profile';
import { Cpu } from 'lucide-react';
import { usePortfolio } from '@/context/PortfolioContext';

export const About: React.FC = () => {
  const { profile: dynamicProfile } = usePortfolio();
  const currentProfile = dynamicProfile || staticProfile;
  const bioDetails = (currentProfile as any).bioDetails || (currentProfile as any).bio_details || "";

  return (
    <section id="about" className="py-20 bg-background relative z-10">
      <div className="container mx-auto px-6">
        <SectionTitle 
          title="About Me" 
          subtitle="Bridging the gap between software reliability and system security."
        />

        <div className="grid md:grid-cols-12 gap-12 items-center">
          {/* Bio statement */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-7 flex flex-col gap-6"
          >
            <h3 className="font-heading text-2xl font-bold text-gradient">
              My Philosophy
            </h3>
            <p className="font-sans text-base text-text-muted leading-relaxed">
              {bioDetails}
            </p>
            <p className="font-sans text-base text-text-muted leading-relaxed">
              I believe in writing code that is clean, modular, and optimized for performance while integrating threat modeling and secure protocols from inception, rather than treating security as an afterthought.
            </p>
          </motion.div>

          {/* Cards Section */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5 flex flex-col gap-6"
          >
            {/* Software Engineering Focus Card */}
            <div className="glass p-6 rounded-2xl glass-hover relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent/5 rounded-bl-full pointer-events-none transition-all group-hover:bg-accent/10" />
              <div className="flex items-start gap-4">
                <div className="p-3 bg-accent/10 text-accent rounded-xl">
                  <Cpu size={24} />
                </div>
                <div className="flex flex-col gap-1.5">
                  <h4 className="font-heading text-lg font-bold text-foreground">
                    Enterprise Full-Stack
                  </h4>
                  <p className="font-sans text-sm text-text-muted leading-relaxed">
                    Experienced in constructing Java/Spring Boot server ecosystems, SQL configurations, and reactive Next.js client layers.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
