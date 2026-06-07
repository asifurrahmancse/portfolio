'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Shield, KeyRound, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { api } from '@/utils/api';

export default function AdminLoginPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const router = useRouter();

  useEffect(() => {
    // If already logged in, redirect to admin dashboard
    const token = localStorage.getItem('admin_token');
    if (token) {
      router.push('/admin');
    }
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      setStatus('error');
      setErrorMsg('Please enter both username and password.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      await api.login(username, password);
      router.push('/admin');
    } catch (err: any) {
      console.error(err);
      setStatus('error');
      setErrorMsg(err.message || 'Invalid username or password.');
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center pt-24 pb-16 bg-[#020817] overflow-hidden">
      {/* Background glow blobs */}
      <div className="bg-glow top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-35" />

      <div className="container mx-auto px-6 relative z-10 flex justify-center">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="w-full max-w-md glass p-8 rounded-3xl border border-card-border shadow-[0_0_30px_rgba(6,182,212,0.1)] relative"
        >
          {/* Top edge glowing accent */}
          <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-60" />

          {/* Header */}
          <div className="flex flex-col items-center gap-3 text-center mb-8">
            <div className="w-14 h-14 bg-cyan-500/10 border border-cyan-500/30 rounded-2xl flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)]">
              <Shield size={26} />
            </div>
            <h1 className="font-heading text-2xl font-black tracking-tight text-white mt-2">
              Admin Portal
            </h1>
            <p className="font-sans text-xs text-text-muted">
              Authenticate to manage portfolio data and content updates.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Username */}
            <div className="flex flex-col gap-2">
              <label htmlFor="username" className="font-sans text-xs font-bold text-foreground uppercase tracking-wider">
                Username
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                disabled={status === 'submitting'}
                placeholder="admin"
                required
                className="w-full px-4 py-3 rounded-xl border border-card-border bg-background/50 focus:border-accent focus:outline-none transition-colors font-sans text-sm text-foreground focus:ring-1 focus:ring-accent/50"
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-2">
              <label htmlFor="password" className="font-sans text-xs font-bold text-foreground uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={status === 'submitting'}
                  placeholder="••••••••"
                  required
                  className="w-full pl-4 pr-10 py-3 rounded-xl border border-card-border bg-background/50 focus:border-accent focus:outline-none transition-colors font-sans text-sm text-foreground focus:ring-1 focus:ring-accent/50"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-text-muted hover:text-white"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {status === 'error' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2.5 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 font-sans text-xs sm:text-sm font-semibold"
              >
                <AlertCircle size={16} className="shrink-0" />
                <span>{errorMsg}</span>
              </motion.div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full mt-2 relative overflow-hidden group py-3.5 bg-cyan-500 text-white rounded-xl font-bold text-sm tracking-wide flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-400 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <KeyRound size={16} className="relative z-10" />
              <span className="relative z-10">
                {status === 'submitting' ? 'AUTHENTICATING...' : 'LOG IN'}
              </span>
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
