import React from "react";

export default function AppointmentCTA() {
  return (
    <section id="appointment" className="py-24 px-6 md:px-margin-desktop max-w-7xl mx-auto w-full scroll-mt-24">
      <div className="bg-dark-brand rounded-card overflow-hidden flex flex-col lg:flex-row items-center relative shadow-2xl border border-white/5">
        
        <div className="p-8 md:p-16 lg:p-20 lg:w-3/5 z-20">
          <h2 className="text-white font-bold text-4xl md:text-5xl mb-6 tracking-tight leading-tight">
            Take the First Step Toward a Healthy Smile.
          </h2>
          <p className="text-white/70 text-base md:text-lg mb-10 max-w-lg leading-relaxed font-semibold">
            Schedule a consultation with Dr. Hanisha Adusumilli to discuss your family's dental needs. We provide gentle, ethical treatments in Kamayyathopu, Vijayawada.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-primary hover:bg-primary-container text-white px-8 py-4 rounded-full font-bold text-sm hover:scale-105 active:scale-95 transition-all flex items-center gap-2 shadow-lg shadow-primary/20">
              Book a Consultation
              <span className="material-symbols-outlined text-lg">calendar_month</span>
            </button>
            <a href="tel:+918142648649" className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-full font-semibold text-sm transition-all active:scale-95 flex items-center justify-center">
              Call +91 8142648649
            </a>
          </div>
        </div>

        {/* Glassmorphic Appointment Preview */}
        <div className="lg:w-2/5 p-8 md:p-12 relative flex justify-center items-center w-full">
          <div className="absolute inset-0 z-0 select-none pointer-events-none">
            <div className="w-64 h-64 bg-primary/45 rounded-full blur-[100px] -top-10 -right-10 absolute"></div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-card shadow-2xl z-10 w-full max-w-xs hover:scale-[1.02] transition-transform">
            <div className="flex justify-between items-center mb-6">
              <span className="text-white font-bold text-sm">Check Availability</span>
              <span className="material-symbols-outlined text-white/50 cursor-pointer hover:text-white">more_horiz</span>
            </div>
            
            <div className="space-y-4">
              <div className="bg-white/5 rounded-xl p-3.5 flex items-center gap-4 border border-white/5">
                <img 
                  className="w-10 h-10 rounded-full object-cover border border-white/10" 
                  loading="lazy"
                  src="/images/dr_sarah_avatar.png" 
                  alt="Dr. Hanisha Adusumilli avatar" 
                />
                <div>
                  <p className="text-white/60 text-[10px] uppercase tracking-wider font-bold">Assigned Dr.</p>
                  <p className="text-white text-sm font-semibold mt-0.5">Dr. Hanisha A.</p>
                </div>
              </div>
              
              <div className="bg-white/10 rounded-xl p-3.5 border border-white/10">
                <p className="text-white/60 text-[10px] uppercase tracking-wider font-bold mb-1">Next Slot</p>
                <p className="text-white text-sm font-semibold">Tomorrow, 10:30 AM</p>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-white/10 text-center select-none">
              <span className="text-secondary text-xs font-bold uppercase tracking-widest active-dot-pulse inline-block">
                Rapid Check-in Available
              </span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
