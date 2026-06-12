"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const HERO_IMAGES = [
  "/images/hero_office.png",
  "/images/hero_consultation.png",
  "/images/hero_scanning.png"
];

export default function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // Parallax Scroll Tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  // Maps scroll progress to vertical background movement
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section ref={containerRef} className="flex-grow w-full flex flex-col min-h-0 px-4">
      <div className="max-w-7xl mx-auto w-full flex-grow relative overflow-hidden rounded-[3rem] hero-curve shadow-2xl border border-primary/10 flex flex-col justify-center min-h-0">
        
        {/* Parallax Container for Carousel Background Images */}
        <div className="absolute inset-0 overflow-hidden rounded-[3rem] hero-curve z-0">
          {HERO_IMAGES.map((src, index) => (
            <motion.div 
              key={src}
              className={`absolute inset-0 bg-cover bg-center select-none transition-opacity duration-1000 ${
                index === currentImageIndex ? "opacity-100" : "opacity-0"
              }`}
              style={{ 
                backgroundImage: `url('${src}')`,
                y: yBg
              }}
              aria-label={`Happy family and professional dental care slide ${index + 1}`}
            />
          ))}
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/45 pointer-events-none z-10"></div>

        {/* Hero Content - Center Aligned */}
        <div className="relative z-20 px-6 md:px-12 py-10 md:py-14 flex flex-col items-center text-center my-auto max-w-4xl mx-auto">
          
          {/* Active Status Badge */}
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-lg border border-white/30 w-fit px-4 py-1.5 rounded-2xl mb-6">
            <span className="w-2 h-2 rounded-full bg-secondary active-dot-pulse"></span>
            <span className="text-[10px] font-bold text-white uppercase tracking-widest">
              Pediatric &amp; Family Dentistry in Vijayawada
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.12] mb-6 drop-shadow-md max-w-3xl tracking-tight">
            Gentle &amp; Personalized Dental Care<br className="hidden md:inline" /> for Your Entire Family
          </h1>

          {/* CTA Buttons */}
          <div className="flex justify-center gap-4 mb-8">
            <button className="bg-primary text-white flex items-center gap-3 px-8 py-3.5 rounded-2xl font-bold text-sm hover:bg-primary-container transition-all shadow-xl hover:shadow-primary/20 active:scale-95">
              <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"></path>
              </svg>
              Schedule an appointment
            </button>
          </div>

          {/* Mini Profile Widget */}
          <div className="glass-card p-3 rounded-2xl flex items-center gap-3.5 w-fit shadow-2xl border-white/50 hover:scale-105 transition-all">
            <div className="flex -space-x-3 select-none">
              <img 
                alt="Doctor avatar" 
                className="w-8 h-8 rounded-full border-2 border-surface shadow-sm object-cover" 
                src="/images/dr_sarah_avatar.png" 
              />
              <img 
                alt="Doctor avatar" 
                className="w-8 h-8 rounded-full border-2 border-surface shadow-sm object-cover" 
                src="/images/patient_reviewer.png" 
              />
              <img 
                alt="Doctor avatar" 
                className="w-8 h-8 rounded-full border-2 border-surface shadow-sm object-cover" 
                src="/images/dr_sarah_avatar.png" 
              />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-dark-brand">Pediatric Specialist</p>
              <p className="text-[9px] text-primary/75 font-bold uppercase tracking-wider leading-none mt-0.5">
                Dr. Hanisha Adusumilli, MDS
              </p>
            </div>
            <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary ml-1 group hover:bg-primary hover:text-white transition-all cursor-pointer">
              <span className="material-symbols-outlined text-[15px]">arrow_forward</span>
            </div>
          </div>
        </div>

        {/* Insights Widget - Float Side centered vertically */}
        <div className="absolute top-1/2 -translate-y-1/2 right-12 hidden xl:block z-20">
          <div className="glass-card p-5 rounded-[2rem] w-72 shadow-2xl animate-soft-bounce border-white/50">
            <div className="flex justify-between items-center mb-4">
              <span className="text-[10px] font-black uppercase tracking-widest text-primary/50">Patient Care</span>
              <span className="text-[10px] text-green-600 font-bold bg-green-100 px-3 py-1 rounded-xl">Top Rated</span>
            </div>
            <div className="flex items-center gap-4 mb-4">
              <img 
                alt="Giggles Care" 
                className="w-10 h-10 rounded-xl object-cover shadow-sm" 
                src="/images/patient_reviewer.png" 
              />
              <div>
                <p className="text-sm font-bold text-dark-brand">Ethical Dentistry</p>
                <p className="text-xs text-primary/60 font-semibold">Kamayyathopu, Vijayawada</p>
              </div>
            </div>
            <p className="text-[9px] text-primary/40 font-bold uppercase mb-1">Patient Trust</p>
            <div className="flex items-baseline gap-1 mb-3">
              <span className="text-3xl font-bold text-primary">99</span>
              <span className="text-xs text-primary/50 font-bold">%</span>
            </div>
            <div className="h-12 w-full flex items-end gap-1.5 px-1">
              <div className="bg-secondary/30 w-full h-[50%] rounded-lg"></div>
              <div className="bg-secondary/30 w-full h-[75%] rounded-lg"></div>
              <div className="bg-primary w-full h-full rounded-lg"></div>
              <div className="bg-secondary/30 w-full h-[65%] rounded-lg"></div>
              <div className="bg-secondary/30 w-full h-[50%] rounded-lg"></div>
            </div>
          </div>
        </div>

        {/* Bottom Carousel Dot Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center z-20">
          <p className="text-white/95 text-xs font-bold tracking-wide flex items-center justify-center gap-3 select-none">
            Your comfort is our priority at Giggles Dental Care.
            <span className="flex gap-2">
              {HERO_IMAGES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    idx === currentImageIndex ? "bg-white w-5" : "bg-white/40 hover:bg-white/70"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </span>
          </p>
        </div>

      </div>
    </section>
  );
}
