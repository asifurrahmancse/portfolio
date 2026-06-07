'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { SectionTitle } from '@/components/common/SectionTitle';
import { Button } from '@/components/common/Button';
import { profile } from '@/data/profile';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setStatus('error');
      setErrorMessage('Please fill in all fields.');
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok && data.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
        setErrorMessage(data.error || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setStatus('error');
      setErrorMessage('Failed to send message. Please check your network connection.');
    }
  };

  return (
    <section id="contact" className="py-20 bg-background relative z-10">
      {/* Background Neon glows */}
      <div className="bg-glow top-1/2 right-10 -translate-y-1/2 opacity-50" />

      <div className="container mx-auto px-6">
        <SectionTitle 
          title="Get in Touch" 
          subtitle="Have a question or want to work together? Drop me a message below."
        />

        <div className="grid md:grid-cols-12 gap-12 max-w-5xl mx-auto">
          {/* Contact Details Column */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5 flex flex-col justify-between gap-8"
          >
            <div className="flex flex-col gap-6">
              <h3 className="font-heading text-2xl font-bold text-gradient">
                Let&apos;s Connect
              </h3>
              <p className="font-sans text-sm md:text-base text-text-muted leading-relaxed">
                Whether you have an interesting full-stack opportunity, cybersecurity query, or want to say hello, feel free to drop a message. I&apos;ll do my best to get back to you as soon as possible!
              </p>
            </div>

            {/* Icons List */}
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4 glass p-4 rounded-xl border border-card-border hover:border-accent/40 transition-colors">
                <div className="p-3 bg-accent/10 text-accent rounded-lg">
                  <Mail size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans text-xs text-text-muted font-bold uppercase">Email</span>
                  <a href={`mailto:${profile.email}`} className="font-sans text-sm font-semibold hover:text-accent transition-colors">
                    {profile.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 glass p-4 rounded-xl border border-card-border hover:border-accent/40 transition-colors">
                <div className="p-3 bg-accent/10 text-accent rounded-lg">
                  <MapPin size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="font-sans text-xs text-text-muted font-bold uppercase">Location</span>
                  <span className="font-sans text-sm font-semibold">
                    {profile.location}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-7"
          >
            <div className="glass p-8 rounded-3xl border border-card-border shadow-md">
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="font-sans text-xs font-bold text-foreground uppercase tracking-wider">
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    disabled={status === 'submitting'}
                    className="w-full px-4 py-3 rounded-xl border border-card-border bg-background/50 focus:border-accent focus:outline-none transition-colors font-sans text-sm text-foreground"
                    placeholder="John Doe"
                    required
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="font-sans text-xs font-bold text-foreground uppercase tracking-wider">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={status === 'submitting'}
                    className="w-full px-4 py-3 rounded-xl border border-card-border bg-background/50 focus:border-accent focus:outline-none transition-colors font-sans text-sm text-foreground"
                    placeholder="john@example.com"
                    required
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="font-sans text-xs font-bold text-foreground uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    disabled={status === 'submitting'}
                    className="w-full px-4 py-3 rounded-xl border border-card-border bg-background/50 focus:border-accent focus:outline-none transition-colors font-sans text-sm text-foreground resize-none"
                    placeholder="Hi Shishir, I would love to connect..."
                    required
                  />
                </div>

                {/* Status message */}
                {status === 'success' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 font-sans text-sm font-semibold"
                  >
                    <CheckCircle2 size={18} />
                    Message sent successfully! Thank you.
                  </motion.div>
                )}

                {status === 'error' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-2 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 font-sans text-sm font-semibold"
                  >
                    <AlertCircle size={18} />
                    {errorMessage}
                  </motion.div>
                )}

                {/* Submit button */}
                <Button 
                  type="submit" 
                  variant="primary" 
                  disabled={status === 'submitting'}
                  className="mt-2 self-start py-3.5 px-8"
                >
                  {status === 'submitting' ? 'Sending Message...' : 'Send Message'}
                  <Send size={14} className="ml-1" />
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
