"use client";

import React, { useEffect, useState } from "react";
import { motion, useAnimation, useInView } from "framer-motion";
import { usePortfolio } from "@/context/PortfolioContext";

const STATIC_STATS = [
  { label: "Years Experience", value: 4, suffix: "+" },
  { label: "Enterprise Projects", value: 8, suffix: "+" },
  { label: "Banking Solutions", value: 12, suffix: "+" },
  { label: "Lines of Code", value: 500, suffix: "K+" },
];

const Counter = ({ value, suffix }: { value: number, suffix: string }) => {
  const [count, setCount] = useState(0);
  const controls = useAnimation();
  const ref = React.useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (inView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      let startTime: number | null = null;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = timestamp - startTime;
        const current = Math.min(Math.floor((progress / duration) * end), end);
        setCount(current);
        if (progress < duration) {
          requestAnimationFrame(animate);
        }
      };
      requestAnimationFrame(animate);
    }
  }, [inView, value]);

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-black text-white font-heading">
      {count}
      <span className="text-cyan-500">{suffix}</span>
    </div>
  );
};

export default function StatisticsSection() {
  const { statistics } = usePortfolio();
  const displayStats = statistics && statistics.length > 0 ? statistics : STATIC_STATS;

  return (
    <section className="py-20 relative z-10 border-t border-cyan-500/10 bg-[#020817]/50 backdrop-blur-md">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {displayStats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="flex flex-col items-center justify-center p-6 bg-[#0a1020] border border-cyan-500/10 rounded-2xl shadow-[0_0_15px_rgba(6,182,212,0.05)] hover:border-cyan-500/30 transition-colors"
            >
              <Counter value={stat.value} suffix={stat.suffix} />
              <div className="mt-2 text-sm text-slate-400 font-medium tracking-wide uppercase text-center">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
