"use client";

import React, { useState, useEffect } from "react";

function useCountUp(end: number, duration: number = 2000, decimals: number = 0) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      // Easing out quadratic
      const easeProgress = percentage * (2 - percentage);
      
      const current = easeProgress * end;
      setCount(current);

      if (progress < duration) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [end, duration]);

  return decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toLocaleString();
}

export default function SocialProofBar() {
  const animatedRating = useCountUp(4.9, 1500, 1);
  const animatedPatients = useCountUp(3000, 2000, 0);

  return (
    <section className="py-4 px-4 w-full min-h-0">
      <div className="max-w-7xl mx-auto bg-white/60 rounded-[2rem] p-4 md:p-6 flex flex-wrap items-center justify-between gap-6 border border-primary/5 shadow-sm">
        
        {/* Rating Column */}
        <div className="flex items-center gap-4">
          <div className="flex text-secondary scale-90 origin-left">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
              </svg>
            ))}
          </div>
          <div>
            <p className="font-bold text-xl leading-none text-dark-brand">
              {animatedRating} <span className="text-primary/60 font-semibold text-sm">(300+ Reviews)</span>
            </p>
            <p className="text-[10px] text-primary/60 font-bold uppercase tracking-widest mt-1">Google Reviews</p>
          </div>
        </div>

        {/* Grayscale Affiliations */}
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 opacity-55 grayscale hover:grayscale-0 transition-all select-none scale-90">
          <span className="text-xl font-black tracking-tighter text-dark-brand">Personalized Care</span>
          <span className="text-xl font-black tracking-tighter text-dark-brand">Family-Friendly</span>
          <span className="text-xl font-black tracking-tighter italic text-dark-brand">Modern Tech</span>
          <span className="text-xl font-black tracking-tighter text-dark-brand">Gentle Dentistry</span>
        </div>

        {/* Milestones */}
        <div className="flex flex-col lg:items-end">
          <p className="text-2xl md:text-3xl font-black text-primary leading-none">{animatedPatients}+</p>
          <p className="text-[10px] text-primary/60 font-bold uppercase tracking-wider mt-1">Happy patients treated</p>
        </div>

      </div>
    </section>
  );
}
