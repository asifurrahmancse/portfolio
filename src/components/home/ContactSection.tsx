"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Linkedin, Github, FileText, SendHorizontal, CheckCircle2, AlertCircle } from "lucide-react";
import { profile as staticProfile } from "@/data/profile";
import { usePortfolio } from "@/context/PortfolioContext";
import { api } from "@/utils/api";

export default function ContactSection() {
  const { profile: dynamicProfile } = usePortfolio();
  const currentProfile = dynamicProfile || staticProfile;

  const githubUrl = (currentProfile as any).socials?.github || (currentProfile as any).github || "";
  const linkedinUrl = (currentProfile as any).socials?.linkedin || (currentProfile as any).linkedin || "";
  const emailUrl = (currentProfile as any).socials?.email || (currentProfile as any).email_link || `mailto:${currentProfile.email}`;
  const resumeUrl = (currentProfile as any).resumeUrl || (currentProfile as any).resume_url || "";

  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus("error");
      setErrorMessage("Please fill in all fields.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await api.sendContactMessage(formData.name, formData.email, formData.message);
      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
        setErrorMessage(res.message || "Failed to send message.");
      }
    } catch (err: any) {
      console.error(err);
      setStatus("error");
      setErrorMessage(err.message || "Failed to send message. Please try again.");
    }
  };

  return (
    <section id="contact" className="py-24 relative z-10 bg-[#020817]">
      <div className="container mx-auto px-6 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="font-sans text-cyan-400 font-semibold tracking-widest uppercase text-sm mb-4 block">
            Get In Touch
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-black text-white">
            Let's build something <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">extraordinary</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-12 gap-8 max-w-4xl mx-auto">
          {/* Direct Contact Cards */}
          <div className="md:col-span-5 flex flex-col gap-4">
            {emailUrl && (
              <motion.a 
                href={emailUrl}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="group flex items-center gap-4 p-5 bg-[#0a1020] border border-cyan-500/10 rounded-2xl hover:border-cyan-500/40 transition-all shadow-lg"
              >
                <div className="w-12 h-12 bg-[#020817] border border-cyan-500/20 rounded-xl flex items-center justify-center group-hover:bg-cyan-500/10 transition-colors">
                  <Mail className="text-cyan-400" size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">Email Me</h4>
                  <p className="text-slate-400 text-sm">{currentProfile.email}</p>
                </div>
              </motion.a>
            )}

            {linkedinUrl && (
              <motion.a 
                href={linkedinUrl} target="_blank" rel="noreferrer"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                whileHover={{ scale: 1.02 }}
                className="group flex items-center gap-4 p-5 bg-[#0a1020] border border-cyan-500/10 rounded-2xl hover:border-cyan-500/40 transition-all shadow-lg"
              >
                <div className="w-12 h-12 bg-[#020817] border border-cyan-500/20 rounded-xl flex items-center justify-center group-hover:bg-cyan-500/10 transition-colors">
                  <Linkedin className="text-cyan-400" size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">LinkedIn</h4>
                  <p className="text-slate-400 text-sm">Connect Professionally</p>
                </div>
              </motion.a>
            )}

            {githubUrl && (
              <motion.a 
                href={githubUrl} target="_blank" rel="noreferrer"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                whileHover={{ scale: 1.02 }}
                className="group flex items-center gap-4 p-5 bg-[#0a1020] border border-cyan-500/10 rounded-2xl hover:border-cyan-500/40 transition-all shadow-lg"
              >
                <div className="w-12 h-12 bg-[#020817] border border-cyan-500/20 rounded-xl flex items-center justify-center group-hover:bg-cyan-500/10 transition-colors">
                  <Github className="text-cyan-400" size={20} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">GitHub</h4>
                  <p className="text-slate-400 text-sm">View Open Source</p>
                </div>
              </motion.a>
            )}
          </div>

          {/* Quick Form & Resume */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-7 bg-[#0a1020] border border-cyan-500/10 rounded-3xl p-8 shadow-xl relative overflow-hidden"
          >
            {/* Top Glow */}
            <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50" />
            
            <h3 className="text-2xl font-bold text-white mb-6 font-heading">Send a message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="text" 
                  name="name"
                  placeholder="Your Name" 
                  value={formData.name}
                  onChange={handleChange}
                  disabled={status === "submitting"}
                  required
                  className="w-full bg-[#020817] border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all" 
                />
                <input 
                  type="email" 
                  name="email"
                  placeholder="Your Email" 
                  value={formData.email}
                  onChange={handleChange}
                  disabled={status === "submitting"}
                  required
                  className="w-full bg-[#020817] border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all" 
                />
              </div>
              <textarea 
                name="message"
                placeholder="How can I help you?" 
                rows={4} 
                value={formData.message}
                onChange={handleChange}
                disabled={status === "submitting"}
                required
                className="w-full bg-[#020817] border border-slate-800 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/50 transition-all resize-none" 
              />
              
              {status === "success" && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 font-sans text-sm font-semibold"
                >
                  <CheckCircle2 size={18} />
                  Message sent successfully!
                </motion.div>
              )}

              {status === "error" && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 font-sans text-sm font-semibold"
                >
                  <AlertCircle size={18} />
                  {errorMessage}
                </motion.div>
              )}

              <div className="flex items-center gap-4 pt-2">
                <button 
                  type="submit" 
                  disabled={status === "submitting"}
                  className="flex-1 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl py-3.5 font-bold text-sm tracking-wide transition-colors flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(6,182,212,0.3)] cursor-pointer"
                >
                  <SendHorizontal size={18} /> {status === "submitting" ? "Sending..." : "Send Message"}
                </button>
                {resumeUrl && (
                  <a 
                    href={resumeUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-6 py-3.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold text-sm tracking-wide transition-colors border border-slate-700 flex items-center justify-center gap-2"
                  >
                    <FileText size={18} className="text-cyan-400" /> Resume
                  </a>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
