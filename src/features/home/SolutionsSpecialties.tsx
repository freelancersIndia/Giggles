import React from "react";

export default function SolutionsSpecialties() {
  return (
    <section id="specialties" className="py-24 bg-surface-container-low w-full scroll-mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-margin-desktop">
        <div className="text-center mb-16">
          <span className="text-xs font-bold text-primary uppercase tracking-[0.3em] mb-4 block">
            SERVICES &amp; SPECIALTIES
          </span>
          <h2 className="font-bold text-4xl md:text-5xl text-dark-brand mb-4 tracking-tight">
            Our Core Dental Services
          </h2>
          <p className="text-primary/60 text-base md:text-lg max-w-2xl mx-auto font-semibold">
            Comprehensive family and specialized pediatric dentistry in Vijayawada.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          
          {/* Pediatrics Card */}
          <div className="service-card group hover:bg-primary border border-primary/5">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-white/20 transition-colors">
              <span className="material-symbols-outlined text-primary text-3xl group-hover:text-white">
                child_care
              </span>
            </div>
            <h3 className="font-bold text-2xl text-dark-brand mb-4 group-hover:text-white transition-colors">
              Pediatric Dentistry
            </h3>
            <p className="text-primary/60 text-sm group-hover:text-white/80 transition-colors mb-8 leading-relaxed font-semibold">
              Specialized, gentle dental care designed to make visits fun and safe for children, infants, and teens.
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
              Dental Implants
            </h3>
            <p className="text-primary/60 text-sm group-hover:text-white/80 transition-colors mb-8 leading-relaxed font-semibold">
              Premium, durable, and natural-looking tooth replacements designed to restore complete dental function and aesthetics.
            </p>
            <button className="mt-auto font-bold text-sm text-primary group-hover:text-white transition-colors flex items-center gap-2">
              Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>

          {/* Root Canal Card */}
          <div className="service-card group hover:bg-secondary border border-primary/5">
            <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mb-8 group-hover:bg-white/20 transition-colors">
              <span className="material-symbols-outlined text-secondary text-3xl text-dark-brand group-hover:text-white">
                medical_services
              </span>
            </div>
            <h3 className="font-bold text-2xl text-dark-brand mb-4 group-hover:text-white transition-colors">
              Root Canal Treatment
            </h3>
            <p className="text-primary/60 text-sm group-hover:text-white/80 transition-colors mb-8 leading-relaxed font-semibold">
              Comfortable, precise, and gentle root canal therapies to save damaged teeth and restore your bite comfort.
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
