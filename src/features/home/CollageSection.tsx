"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function CollageSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  // Parallax Scroll Tracking
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  // Dual asymmetrical parallax translation mappings
  const yImage1 = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const yImage2 = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);

  return (
    <section ref={sectionRef} className="py-12 md:py-16 px-4 max-w-7xl mx-auto">
      <div className="bg-surface-container-low rounded-[3rem] md:rounded-[4rem] p-6 md:p-10 lg:p-12 relative overflow-hidden border border-primary/5 shadow-inner">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Heading & Large Smile Art Card */}
          <div className="lg:w-1/2 space-y-6 md:space-y-8 w-full">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-[1.1] heading-gradient tracking-tight">
              Creating the healthy smile you want through science and artistry.
            </h2>
            
            <div className="relative rounded-[2.5rem] overflow-hidden aspect-[16/10] group shadow-2xl border-4 md:border-6 border-white/50">
              <motion.img 
                alt="Smile Art illustration" 
                className="absolute inset-0 w-full h-[120%] object-cover group-hover:scale-105 transition-transform duration-700" 
                loading="lazy"
                style={{ y: yImage1, top: "-10%" }}
                src="/images/collage_lounge.png" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-brand/80 via-transparent to-transparent pointer-events-none z-10"></div>
              
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-white z-20">
                <p className="text-xl md:text-2xl font-bold mb-4">Caring for your<br />family's smiles!</p>
                <div className="w-12 h-12 rounded-full border-2 border-white/30 flex items-center justify-center bg-white/10 backdrop-blur-md cursor-pointer hover:bg-secondary hover:text-dark-brand hover:border-transparent transition-all shadow-md">
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                    <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Descriptions, Doctor widget & anesthetic info */}
          <div className="lg:w-1/2 space-y-8 w-full">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <p className="text-primary/70 text-base md:text-lg flex-1 leading-relaxed font-semibold">
                At Giggles Dental Care, we believe that dental visits should be something to smile about. By focusing on preventive care, patient comfort, and long-term oral health, we help you and your children maintain healthy smiles in a warm, welcoming space.
              </p>
              <div className="flex flex-col gap-3 w-full sm:w-auto">
                <button className="bg-dark-brand text-white px-8 py-3.5 rounded-3xl text-sm font-bold flex items-center justify-center gap-2 shadow-lg hover:bg-primary transition-all active:scale-95">
                  Book Appointment 
                  <svg className="w-4 h-4 rotate-45" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <path d="M5 10l7-7m0 0l7 7m-7-7v18" strokeLinecap="round" strokeLinejoin="round"></path>
                  </svg>
                </button>
                <button className="bg-white border-2 border-primary/10 text-dark-brand px-8 py-3.5 rounded-3xl text-sm font-bold shadow-sm hover:bg-surface transition-all active:scale-95">
                  Explore Services
                </button>
              </div>
            </div>

            {/* Dr. Hanisha Adusumilli & Modern Anesthetic Sub Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Dr. Hanisha Adusumilli profile */}
              <div className="bg-white p-6 rounded-[2rem] border border-primary/5 shadow-xl shadow-primary/5 group overflow-hidden flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-4 gap-4">
                    <div>
                      <h3 className="font-bold text-lg text-dark-brand leading-snug">Dr. Hanisha A.</h3>
                      <span className="text-[10px] text-primary font-black uppercase tracking-wider">MDS Pediatric Dentist</span>
                    </div>
                    <img 
                      alt="Dr. Hanisha Adusumilli portrait" 
                      className="w-14 h-14 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all duration-500 shadow-sm" 
                      loading="lazy"
                      src="/images/dr_sarah_portrait.png" 
                    />
                  </div>
                  <p className="text-xs text-primary/60 leading-relaxed font-semibold italic mb-4">
                    "Every child deserves a warm, positive start to their oral health journey. We make dental care gentle and stress-free."
                  </p>
                </div>
                
                <div className="bg-secondary p-3 rounded-xl flex items-center justify-between">
                  <div className="flex -space-x-2 select-none">
                    <span className="w-7 h-7 rounded-full bg-white/30 border border-white/50"></span>
                    <span className="w-7 h-7 rounded-full bg-white/30 border border-white/50"></span>
                    <span className="w-7 h-7 rounded-full bg-white/30 border border-white/50"></span>
                  </div>
                  <span className="text-[9px] text-dark-brand font-black uppercase tracking-wider">
                    Established Aug 2023
                  </span>
                </div>
              </div>

              {/* Modern Anesthetic */}
              <div className="bg-white p-6 rounded-[2rem] border border-primary/5 shadow-xl shadow-primary/5 flex flex-col justify-between">
                <div className="w-12 h-12 rounded-2xl bg-surface flex items-center justify-center mb-4 shadow-[inset_0px_2px_4px_rgba(67,20,7,0.03)] border border-primary/5">
                  <img 
                    alt="Anesthetic delivery equipment" 
                    className="w-8 h-8 object-contain" 
                    loading="lazy"
                    src="/images/collage_instruments.png" 
                  />
                </div>
                <div>
                  <h3 className="font-bold text-base text-dark-brand mb-1">Gentle Dental Care</h3>
                  <p className="text-xs text-primary/60 leading-relaxed font-semibold">
                    We use modern, family-friendly techniques to make treatments comfortable for kids and adults alike.
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Diagnostic Bay Image */}
            <div className="rounded-[2rem] overflow-hidden h-36 md:h-40 border-4 border-white/40 shadow-2xl relative">
              <motion.img 
                alt="Clinic diagnostic scanner bay" 
                className="absolute inset-0 w-full h-[120%] object-cover hover:scale-[1.01] transition-transform" 
                loading="lazy"
                style={{ y: yImage2, top: "-10%" }}
                src="/images/collage_lab.png" 
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
