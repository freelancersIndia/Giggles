"use client";

import React from "react";

export default function BeforeAfter() {
  return (
    <section className="lg:h-[calc(100vh-6rem)] lg:min-h-[580px] lg:max-h-[760px] flex flex-col justify-between py-6 px-4 bg-surface-container-lowest min-h-0">
      <div className="max-w-7xl mx-auto w-full flex-grow flex flex-col justify-between min-h-0">
        
        {/* Header */}
        <div className="mb-4 lg:mb-6">
          <span className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-1 block">
            SMILE GALLERY
          </span>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-primary leading-tight tracking-tight">
            Real Smile Transformations
          </h2>
        </div>

        {/* Grid Structure */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1 min-h-0">
          
          {/* Left Column: Main Reconstruction Card & Sub-grid */}
          <div className="lg:col-span-8 flex flex-col gap-5 min-h-0">
            
            {/* Main reconstruction card */}
            <div className="relative rounded-[2rem] overflow-hidden flex-1 min-h-[180px] shadow-xl group border border-primary/5">
              <img 
                alt="Personalized Smile Transformation Journey" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                loading="lazy"
                src="/images/before_teeth.png"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"></div>
              
              <div className="absolute bottom-5 left-5 right-5 md:left-8 md:right-8 text-white">
                <span className="text-[9px] font-bold uppercase tracking-widest mb-1 block text-secondary">
                  PATIENT JOURNEY
                </span>
                <h3 className="text-lg md:text-2xl font-bold mb-2 max-w-xl leading-snug">
                  "We help patients restore their oral health and smile with natural confidence."
                </h3>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-secondary active-dot-pulse"></span>
                  <span className="text-[9px] font-medium tracking-wide">Personalized Care Plan</span>
                </div>
              </div>
              
              <div className="absolute top-5 left-5">
                <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[8px] font-bold text-white uppercase tracking-widest border border-white/10">
                  Smile Designing in Vijayawada
                </span>
              </div>
            </div>

            {/* Bottom Sub-grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 h-24 md:h-28 lg:h-24 shrink-0">
              
              {/* Satisfaction Card */}
              <div className="bg-primary p-4 md:p-6 rounded-[2rem] text-white flex flex-col justify-center relative overflow-hidden shadow-lg border border-primary/20">
                <div className="z-10">
                  <span className="text-3xl md:text-4xl font-black block leading-none mb-0.5 tracking-tight">99%</span>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-white/80">
                    PATIENT SATISFACTION
                  </span>
                </div>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 select-none pointer-events-none opacity-20">
                  <span className="material-symbols-outlined text-5xl text-white">verified</span>
                </div>
              </div>
              
              {/* Portrait Card */}
              <div className="rounded-[2rem] overflow-hidden h-full shadow-md border border-surface-container hover:scale-[1.02] transition-transform duration-300">
                <img 
                  alt="Patient Smile Portrait" 
                  className="w-full h-full object-cover" 
                  loading="lazy"
                  src="/images/after_teeth.png"
                />
              </div>
            </div>

          </div>

          {/* Right Column: Before & After Panel */}
          <div className="lg:col-span-4 min-h-0">
            <div className="bg-white p-5 md:p-6 rounded-[2.5rem] shadow-xl border border-surface-container h-full flex flex-col justify-between min-h-0">
              <div className="flex-1 flex flex-col min-h-0">
                <h4 className="text-lg font-bold text-dark-brand mb-0.5">Before &amp; After</h4>
                <p className="text-[11px] text-primary/60 mb-3 leading-relaxed">
                  Real results from our personalized dental treatments.
                </p>
                <div className="relative rounded-[1.5rem] overflow-hidden flex-1 min-h-[140px] max-h-[200px] shadow-inner border border-surface-container mb-3 group">
                  <img 
                    alt="Before and After Treatment Smile" 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                    loading="lazy"
                    src="/images/happy_smile.png"
                  />
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 w-[85%] text-center">
                    <span className="bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-[8px] font-black text-primary uppercase tracking-widest shadow-lg block">
                      Healthy Gums &amp; Teeth
                    </span>
                  </div>
                </div>
                
                {/* Clinical Quote filling the gap */}
                <div className="my-2.5 border-l-2 border-secondary pl-3.5 py-1 italic text-[11px] text-primary/80 leading-relaxed font-medium">
                  "A healthy smile starts with strong teeth and healthy gums. Our goal is to achieve lasting dental health and a natural, confident look."
                  <span className="block mt-1 text-[9px] font-bold uppercase tracking-wider text-dark-brand not-italic">
                    — Dr. Hanisha Adusumilli, MDS
                  </span>
                </div>
              </div>
              <button className="w-full py-2.5 border-2 border-primary/20 hover:border-primary rounded-full text-xs font-bold text-primary hover:bg-primary/5 transition-all active:scale-95 shadow-sm shrink-0">
                Book a Consultation
              </button>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
