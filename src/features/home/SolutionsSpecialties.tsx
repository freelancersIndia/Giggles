import React from "react";

export default function SolutionsSpecialties() {
  return (
    <section id="specialties" className="py-24 bg-surface-container-low w-full scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-margin-desktop">
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-primary uppercase tracking-[0.3em] mb-4 block">
            OUR PATHWAY
          </span>
          <h2 className="font-bold text-4xl md:text-5xl text-dark-brand mb-4 tracking-tight">
            Our Specialties
          </h2>
          <p className="text-primary/60 text-base md:text-lg max-w-2xl mx-auto font-semibold">
            Focused expertise tailored to your life stage and health goals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          
          {/* Whitening Card */}
          <div className="service-card group hover:bg-primary border border-primary/5">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-white/20 transition-colors">
              <span className="material-symbols-outlined text-primary text-3xl group-hover:text-white">
                auto_fix_high
              </span>
            </div>
            <h3 className="font-bold text-2xl text-dark-brand mb-4 group-hover:text-white transition-colors">
              Smart Whitening
            </h3>
            <p className="text-primary/60 text-sm group-hover:text-white/80 transition-colors mb-8 leading-relaxed font-semibold">
              Professional-grade brightening that eliminates deep stains without causing sensitivity.
            </p>
            <button className="mt-auto font-bold text-sm text-primary group-hover:text-white transition-colors flex items-center gap-2">
              Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>

          {/* Implants Card */}
          <div className="service-card group hover:bg-dark-brand border border-primary/5">
            <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mb-8 group-hover:bg-white/20 transition-colors">
              <span className="material-symbols-outlined text-secondary text-3xl text-dark-brand group-hover:text-white">
                orthopedics
              </span>
            </div>
            <h3 className="font-bold text-2xl text-dark-brand mb-4 group-hover:text-white transition-colors">
              Bio-Implants
            </h3>
            <p className="text-primary/60 text-sm group-hover:text-white/80 transition-colors mb-8 leading-relaxed font-semibold">
              Permanent tooth replacement solutions designed to mimic natural bone structure and function.
            </p>
            <button className="mt-auto font-bold text-sm text-primary group-hover:text-white transition-colors flex items-center gap-2">
              Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>

          {/* Pediatrics Card */}
          <div className="service-card group hover:bg-secondary border border-primary/5">
            <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mb-8 group-hover:bg-white/20 transition-colors">
              <span className="material-symbols-outlined text-secondary text-3xl text-dark-brand group-hover:text-white">
                child_care
              </span>
            </div>
            <h3 className="font-bold text-2xl text-dark-brand mb-4 group-hover:text-white transition-colors">
              Pediatric Care
            </h3>
            <p className="text-primary/60 text-sm group-hover:text-white/80 transition-colors mb-8 leading-relaxed font-semibold">
              Creating positive dental memories for children with our 'Giggle-First' approach and specialized tech.
            </p>
            <button className="mt-auto font-bold text-sm text-primary group-hover:text-white transition-colors flex items-center gap-2">
              Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
