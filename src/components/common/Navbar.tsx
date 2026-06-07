'use client';

import React, { useState, useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { name: 'HOME', id: 'home' },
  { name: 'ABOUT', id: 'about' },
  { name: 'SKILLS', id: 'skills' },
  { name: 'EXPERIENCE', id: 'experience' },
  { name: 'PROJECTS', id: 'projects' },
  { name: 'CONTACT', id: 'contact' }
];

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const pathname = usePathname();
  const router = useRouter();

  // Listen to scroll events to update active section
  useEffect(() => {
    const handleScroll = () => {
      if (pathname === '/') {
        const scrollPosition = window.scrollY + 180;
        
        for (const item of navItems) {
          const element = document.getElementById(item.id);
          if (element) {
            const top = element.offsetTop;
            const height = element.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
              setActiveSection(item.id);
              break;
            }
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    
    if (pathname === '/') {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      router.push(`/#${id}`);
    }
  };

  return (
    <header className="fixed top-6 left-0 right-0 z-50 px-4">
      {/* Floating Centered Glass Capsule Header */}
      <div className="max-w-5xl mx-auto glass rounded-full px-6 py-3 flex items-center justify-between md:justify-center border border-white/10 shadow-xl shadow-black/30 backdrop-blur-lg">

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          <ul className="flex items-center gap-1.5 bg-black/40 border border-white/5 rounded-full p-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id && pathname === '/';
              return (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`px-4 py-2 rounded-full font-heading text-xs font-black tracking-widest transition-all block relative ${
                      isActive 
                        ? 'text-white' 
                        : 'text-text-muted hover:text-white/80'
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <motion.div 
                        layoutId="navIndicator"
                        className="absolute inset-0 bg-white/10 rounded-full border border-white/10 -z-10"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
            <li>
              <a
                href="/blog"
                className={`px-4 py-2 font-heading text-xs font-black tracking-widest transition-colors block ${
                  pathname === '/blog' ? 'text-accent' : 'text-text-muted hover:text-white/80'
                }`}
              >
                BLOG
              </a>
            </li>
          </ul>
        </nav>

        {/* Mobile Actions */}
        <div className="flex items-center gap-3 md:hidden ml-auto">

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full border border-white/10 bg-white/5 hover:text-accent"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Inside the floating structure) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="md:hidden max-w-5xl mx-auto mt-2 bg-nav-bg/95 border border-white/10 rounded-3xl p-4 shadow-xl backdrop-blur-lg"
          >
            <nav>
              <ul className="flex flex-col gap-2">
                {navItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`/#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`block font-heading text-xs font-black tracking-widest py-3 px-4 rounded-xl transition-all ${
                        activeSection === item.id && pathname === '/'
                          ? 'bg-accent/10 text-accent border border-accent/20'
                          : 'text-text-muted hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {item.name}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="/blog"
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block font-heading text-xs font-black tracking-widest py-3 px-4 rounded-xl transition-all ${
                      pathname === '/blog'
                        ? 'bg-accent/10 text-accent border border-accent/20'
                        : 'text-text-muted hover:text-white hover:bg-white/5'
                    }`}
                  >
                    BLOG
                  </a>
                </li>
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
