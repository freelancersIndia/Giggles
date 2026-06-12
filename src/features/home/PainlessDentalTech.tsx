import React from "react";

export default function PainlessDentalTech() {
  return (
    <section id="tech" className="py-16 px-6 md:px-margin-desktop max-w-7xl mx-auto w-full scroll-mt-24">
      <div className="mb-16">
        <span className="text-xs font-bold text-primary uppercase tracking-[0.3em] mb-4 block">
          OUR INSTRUMENTS
        </span>
        <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl text-dark-brand mb-4 tracking-tight">
          Painless Dental Tech
        </h2>
        <p className="text-primary/60 text-sm md:text-base max-w-xl font-semibold">
          Experience dentistry without the traditional discomfort through our suite of advanced, digital-first tools.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Large Feature Card: Guided Biofilm Therapy */}
        <div className="md:col-span-8 bg-white rounded-card overflow-hidden shadow-[0px_10px_30px_rgba(67,20,7,0.02)] hover:shadow-xl transition-all duration-500 relative group border border-primary/5 h-[400px]">
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent z-10"></div>
          <img 
            alt="Guided Biofilm Therapy procedure room" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            loading="lazy"
            src="/images/guided_biofilm.png"
          />
          <div className="absolute bottom-0 left-0 p-8 z-20">
            <h3 className="text-white font-bold text-2xl md:text-3xl mb-2">Guided Biofilm Therapy</h3>
            <p className="text-white/80 text-sm md:text-base max-w-md leading-relaxed font-semibold">
              Precision plaque removal that is completely non-invasive and temperature-controlled for your comfort.
            </p>
          </div>
        </div>

        {/* Small Detail Card: 3D Imaging */}
        <div className="md:col-span-4 bg-white rounded-card p-8 shadow-[0px_10px_30px_rgba(67,20,7,0.02)] hover:shadow-lg transition-all duration-300 flex flex-col justify-between border border-primary/5">
          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-8">
            <span className="material-symbols-outlined text-primary text-2xl">visibility</span>
          </div>
          <div>
            <h3 className="font-bold text-2xl text-dark-brand mb-2">3D Imaging</h3>
            <p className="text-primary/60 text-sm leading-relaxed font-semibold">
              Low-radiation digital scans that provide a comprehensive view of your oral health in seconds.
            </p>
          </div>
        </div>

        {/* Small Detail Card: Laser Dentistry */}
        <div className="md:col-span-4 bg-white rounded-card p-8 shadow-[0px_10px_30px_rgba(67,20,7,0.02)] hover:shadow-lg transition-all duration-300 flex flex-col justify-between border border-primary/5">
          <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mb-8">
            <span className="material-symbols-outlined text-secondary text-2xl text-dark-brand">flare</span>
          </div>
          <div>
            <h3 className="font-bold text-2xl text-dark-brand mb-2">Laser Dentistry</h3>
            <p className="text-primary/60 text-sm leading-relaxed font-semibold">
              Gentle soft-tissue treatments with minimal recovery time and no need for traditional sutures.
            </p>
          </div>
        </div>

        {/* Medium Feature Card: Precision Robotics */}
        <div className="md:col-span-8 bg-white rounded-card overflow-hidden shadow-[0px_10px_30px_rgba(67,20,7,0.02)] hover:shadow-xl transition-all duration-500 relative group border border-primary/5 h-[300px]">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/15 to-transparent z-10"></div>
          <img 
            alt="Precision Dental Tools" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
            loading="lazy"
            src="/images/precision_robotics.png"
          />
          <div className="absolute inset-0 p-8 flex flex-col justify-end z-20 pointer-events-none">
            <div className="bg-white/95 backdrop-blur-md p-6 rounded-2xl max-w-sm border border-primary/10 shadow-md pointer-events-auto">
              <h3 className="font-bold text-xl text-dark-brand mb-1">Precision Robotics</h3>
              <p className="text-primary/60 text-xs leading-relaxed font-semibold">
                Assisting our experts in ensuring every implant is placed with micron-level accuracy.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
