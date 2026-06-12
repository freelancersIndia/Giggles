import React from "react";

export default function DigitalDentistry() {
  return (
    <section id="about" className="py-24 px-4 bg-surface max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
        
        {/* Left Content */}
        <div className="space-y-8">
          <div className="bg-primary/5 border border-primary/10 w-fit px-4 py-1.5 rounded-full">
            <span className="text-[10px] font-black text-primary uppercase tracking-widest">
              ABOUT GIGGLES DENTAL CARE
            </span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-dark-brand leading-tight tracking-tight">
            Gentle &amp; Ethical<br />Dental Care.
          </h2>
          <p className="text-primary/60 text-lg md:text-xl font-semibold leading-relaxed max-w-xl">
            Established in August 2023, Giggles Dental Care is dedicated to providing high-quality, patient-focused, and family-friendly dentistry in Vijayawada. Led by pediatric specialist Dr. Hanisha Adusumilli (M.D.S), we combine gentle dental care with modern diagnostics and ethical treatment planning.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button className="bg-primary text-white px-8 md:px-10 py-4 md:py-5 rounded-full font-bold text-base md:text-lg shadow-xl hover:shadow-primary/20 transition-all active:scale-95">
              Book Appointment
            </button>
            <button className="bg-white border-2 border-primary/10 text-primary px-8 md:px-10 py-4 md:py-5 rounded-full font-bold text-base md:text-lg hover:bg-surface-container-low transition-all active:scale-95">
              Explore Services
            </button>
          </div>
        </div>

        {/* Right Grid - 2x2 Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Card 1 */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-primary/5 flex flex-col gap-5 hover:scale-[1.02] transition-transform">
            <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-2xl">biotech</span>
            </div>
            <div>
              <h4 className="font-bold text-xl text-dark-brand mb-2">Personalized Care</h4>
              <p className="text-sm text-primary/60 leading-relaxed">
                Custom treatment plans tailored to your specific needs and long-term health.
              </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-primary/5 flex flex-col gap-5 hover:scale-[1.02] transition-transform">
            <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined text-2xl">child_care</span>
            </div>
            <div>
              <h4 className="font-bold text-xl text-dark-brand mb-2">Pediatric Expertise</h4>
              <p className="text-sm text-primary/60 leading-relaxed">
                Specialized dental care for children, making visits fun, safe, and comfortable.
              </p>
            </div>
          </div>

          {/* Card 3 (Accent Card - bg-primary, text-white) */}
          <div className="bg-primary p-8 rounded-[2.5rem] shadow-xl flex flex-col gap-5 text-white hover:scale-[1.02] transition-transform">
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
              <span className="material-symbols-outlined text-2xl text-white">verified</span>
            </div>
            <div>
              <h4 className="font-bold text-xl mb-2 text-white">Advanced Tech</h4>
              <p className="text-sm text-white/80 leading-relaxed">
                Modern diagnostics and clinical equipment for precise dental diagnostics.
              </p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-primary/5 flex flex-col gap-5 hover:scale-[1.02] transition-transform">
            <div className="w-12 h-12 bg-primary/5 rounded-2xl flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-2xl">spa</span>
            </div>
            <div>
              <h4 className="font-bold text-xl text-dark-brand mb-2">Gentle Dentistry</h4>
              <p className="text-sm text-primary/60 leading-relaxed">
                Anxiety-free treatments and a warm clinical environment for stress-free visits.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
