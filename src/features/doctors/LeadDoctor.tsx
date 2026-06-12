import React from "react";

export default function LeadDoctor() {
  return (
    <section id="lead-doctor" className="py-24 px-6 md:px-margin-desktop bg-surface relative overflow-hidden max-w-container-max mx-auto my-12">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20">
          
          {/* Image Column */}
          <div className="lg:w-1/2 relative w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-4 bg-primary/5 rounded-[4rem] rotate-3 pointer-events-none"></div>
            <div className="relative rounded-[3.5rem] overflow-hidden border-8 border-white shadow-2xl aspect-[4/5] lg:aspect-square">
              <img 
                alt="Dr. Hanisha Adusumilli portrait" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" 
                loading="lazy"
                src="/images/dr_sarah_portrait.png"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-brand/40 to-transparent"></div>
            </div>
            
            {/* Floating Badge */}
            <div className="absolute -bottom-6 -right-6 glass-card p-6 rounded-3xl shadow-2xl border-white/50 animate-soft-bounce z-20">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-white">
                  <span className="material-symbols-outlined text-xl text-dark-brand">workspace_premium</span>
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-widest text-primary">M.D.S. Specialty</p>
                  <p className="text-sm font-bold text-dark-brand">Pediatric Dentist</p>
                </div>
              </div>
            </div>
          </div>

          {/* Text Column */}
          <div className="lg:w-1/2">
            <span className="text-xs font-black text-primary uppercase tracking-[0.4em] mb-6 inline-block">
              Meet Our Lead Dentist
            </span>
            <h2 className="text-5xl lg:text-6xl font-bold text-dark-brand mb-4 leading-tight tracking-tight">
              Dr. Hanisha Adusumilli
            </h2>
            <p className="text-xl font-bold text-secondary mb-8">
              M.D.S. Pediatric Dentist &amp; Clinical Director
            </p>
            <div className="w-20 h-1.5 bg-primary/20 rounded-full mb-8"></div>
            <p className="text-primary/70 text-base md:text-lg leading-relaxed mb-12 max-w-xl font-medium">
              Dr. Hanisha Adusumilli is a dedicated Pediatric Dentist (M.D.S.) committed to providing gentle, compassionate, and ethical dental care for children and families. Established in August 2023, Giggles Dental Care in Vijayawada represents her vision of patient-centered, stress-free dentistry. She specializes in preventive care, behavior management, and pediatric treatments, ensuring that every child leaves with a healthy and happy smile.
            </p>
            
            <div className="flex flex-wrap items-center gap-8">
              <button className="bg-primary text-white px-10 py-5 rounded-[2.5rem] font-bold text-lg shadow-2xl shadow-primary/30 hover:scale-105 active:scale-95 transition-transform">
                Book a Consultation
              </button>
              <div className="flex flex-col select-none">
                <span className="font-serif italic text-3xl text-dark-brand/80 leading-none">Dr. Hanisha A.</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-primary/40 mt-2">
                  Official Signature
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
      
      {/* Decorative Background Shape */}
      <div className="absolute top-1/2 -right-20 w-96 h-96 bg-secondary/5 rounded-full blur-3xl -translate-y-1/2 pointer-events-none"></div>
    </section>
  );
}
