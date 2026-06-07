"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Activity, CreditCard, Send, IdCard, Users } from "lucide-react";
import { usePortfolio } from "@/context/PortfolioContext";

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  aml: ShieldCheck,
  transaction: Activity,
  atm: CreditCard,
  remittance: Send,
  nid: IdCard,
  kyc: Users,
};

const STATIC_EXPERTISE = [
  {
    id: "aml",
    title: "AML Monitoring",
    description: "Automated alert scoring engine to track high-risk transactions in real-time, integrating complex risk profiling algorithms.",
    impact: "Reduced false positives by 40% and improved regulatory compliance audits.",
    stack: ["Spring Boot", "SQL Server", "Ext JS"],
  },
  {
    id: "transaction",
    title: "Transaction Monitoring",
    description: "High-throughput transaction ledger systems that process millions of records daily with instant reconciliation flows.",
    impact: "Enabled real-time auditing across 15+ legacy CBS nodes.",
    stack: ["Java", "Oracle", "Redis"],
  },
  {
    id: "atm",
    title: "ATM Reconciliation",
    description: "Automated dispute resolution systems that match inter-bank switch data with core banking ledgers.",
    impact: "Cut dispute resolution times from weeks to 24 hours.",
    stack: ["Spring Batch", "SQL Server", "React"],
  },
  {
    id: "remittance",
    title: "Remittance Management",
    description: "Secure cross-border payment gateways connecting local banks with international remittance houses via APIs.",
    impact: "Processed $500M+ in inward remittance smoothly.",
    stack: ["Spring Boot", "REST API", "Ext JS"],
  },
  {
    id: "nid",
    title: "NID Verification",
    description: "National ID gateway integration for seamless eKYC onboarding and account opening validation.",
    impact: "Automated 10k+ daily identity verifications instantly.",
    stack: ["SOAP API", "Spring Boot", "Oracle"],
  },
  {
    id: "kyc",
    title: "KYC Solutions",
    description: "Dynamic customer profiling system ensuring complete regulatory adherence for new and existing accounts.",
    impact: "Streamlined branch onboarding across 150+ locations.",
    stack: ["Java", "SQL Server", "React"],
  }
];

export default function BankingExpertise() {
  const { expertise } = usePortfolio();
  const displayExpertise = expertise && expertise.length > 0 ? expertise : STATIC_EXPERTISE;

  return (
    <section id="expertise" className="py-24 relative z-10">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="font-sans text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-4 block">
            Domain Specialization
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-black text-white">
            Enterprise Banking <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Expertise</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayExpertise.map((item, index) => {
            const Icon = ICON_MAP[item.id] || ShieldCheck;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative p-8 bg-[#0a1020] border border-cyan-500/10 rounded-2xl overflow-hidden hover:border-cyan-500/40 transition-colors"
              >
                {/* Hover Glow Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-[#020817] border border-cyan-500/20 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-cyan-500/5 group-hover:shadow-cyan-500/20 group-hover:scale-110 transition-all duration-300">
                    <Icon size={24} className="text-cyan-400" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3 font-heading">
                    {item.title}
                  </h3>
                  
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {item.description}
                  </p>
                  
                  <div className="mb-6">
                    <div className="text-[10px] font-bold text-cyan-500 uppercase tracking-wider mb-2">Business Impact</div>
                    <p className="text-slate-300 text-sm italic border-l-2 border-cyan-500/30 pl-3 py-1">
                      "{item.impact}"
                    </p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {item.stack.map(tech => (
                      <span key={tech} className="px-2.5 py-1 bg-cyan-950/40 border border-cyan-500/20 rounded-md text-[11px] font-semibold text-cyan-200">
                        {tech}
                      </span>
                    ))}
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
