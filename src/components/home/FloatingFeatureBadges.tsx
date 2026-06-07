"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Send, CreditCard, IdCard, Droplet, Receipt, ShieldAlert, FileCheck } from "lucide-react";

const SERVICES = [
  { id: 1, name: "Transaction Monitoring", icon: Activity },
  { id: 2, name: "AML Monitoring", icon: ShieldAlert },
  { id: 3, name: "ATM Reconciliation", icon: CreditCard },
  { id: 4, name: "Remittance Management", icon: Send },
  { id: 5, name: "NID Verification", icon: IdCard }
];

const POSITIONS = [
  { id: 'top', className: "absolute -top-24 left-1/2 -translate-x-1/2" },
  { id: 'top-left', className: "absolute top-8 md:top-12 -left-28 md:-left-[160px]" },
  { id: 'top-right', className: "absolute top-8 md:top-12 -right-28 md:-right-[160px]" },
  { id: 'bottom-left', className: "absolute bottom-16 md:bottom-20 -left-28 md:-left-[160px]" },
  { id: 'bottom-right', className: "absolute bottom-16 md:bottom-20 -right-28 md:-right-[160px]" },
  { id: 'bottom', className: "absolute -bottom-24 left-1/2 -translate-x-1/2" }
];

export default function FloatingFeatureBadges() {
  const [activeBadges, setActiveBadges] = useState<{posId: string, serviceId: number}[]>([]);

  useEffect(() => {
    // Initial badges set to exactly 4 positions to prevent overcrowding
    setActiveBadges([
      { posId: 'top', serviceId: 1 },
      { posId: 'bottom-right', serviceId: 2 },
      { posId: 'top-left', serviceId: 4 },
      { posId: 'bottom-left', serviceId: 5 },
    ]);

    let serviceIndex = 6;

    const interval = setInterval(() => {
      setActiveBadges(current => {
        const next = [...current];
        
        // Remove the oldest badge instead of a random one to ensure smooth rotation
        if (next.length > 3) {
           next.shift();
        }
        
        // Find available positions
        const usedPosIds = next.map(b => b.posId);
        const availPos = POSITIONS.filter(p => !usedPosIds.includes(p.id));
        
        // Find available services (not currently shown)
        const usedServiceIds = next.map(b => b.serviceId);
        const availServices = SERVICES.filter(s => !usedServiceIds.includes(s.id));
        
        // Add a new badge in an empty position with an unused service
        if (availPos.length > 0 && availServices.length > 0) {
           const newPos = availPos[Math.floor(Math.random() * availPos.length)];
           
           // Pick the next available service sequentially
           const nextService = availServices[0];
           
           next.push({
             posId: newPos.id,
             serviceId: nextService.id
           });
        }
        
        return next;
      });
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <AnimatePresence>
        {activeBadges.map(badge => {
          const service = SERVICES.find(s => s.id === badge.serviceId);
          const pos = POSITIONS.find(p => p.id === badge.posId);
          if (!service || !pos) return null;
          
          const Icon = service.icon;

          return (
            <motion.div
              key={`${badge.posId}-${badge.serviceId}`}
              className={`group ${pos.className} z-30 flex flex-col items-center justify-center w-[110px] h-[110px] sm:w-[120px] sm:h-[120px] bg-[#0a0f1c]/90 border border-blue-500/20 backdrop-blur-xl rounded-full shadow-[0_0_20px_rgba(59,130,246,0.1)]`}
              initial={{ opacity: 0, scale: 0.8, y: 15 }}
              animate={{ 
                opacity: 1, 
                scale: 1, 
                y: [0, -10, 0],
                boxShadow: [
                  "0px 0px 15px rgba(59,130,246,0.1)", 
                  "0px 0px 30px rgba(59,130,246,0.25)", 
                  "0px 0px 15px rgba(59,130,246,0.1)"
                ]
              }}
              exit={{ opacity: 0, scale: 0.8, y: -15 }}
              whileHover={{ scale: 1.1, boxShadow: "0px 0px 30px rgba(6,182,212,0.4)", borderColor: "rgba(6,182,212,0.6)" }}
              transition={{ 
                opacity: { duration: 1.5 },
                scale: { duration: 1.2, ease: "backOut" },
                y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                boxShadow: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                exit: { opacity: { duration: 1.5 }, scale: { duration: 1.5 } }
              }}
            >
              <Icon size={22} className="text-cyan-400 mb-2 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)] group-hover:animate-pulse" />
              <span className="text-[10px] sm:text-[11px] font-bold text-white tracking-wide text-center max-w-[80px] sm:max-w-[100px] leading-tight drop-shadow-md">
                {service.name}
              </span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </>
  );
}
