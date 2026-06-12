import React from "react";

export default function TrustedExcellence() {
  return (
    <section className="py-20 px-4 bg-white w-full border-y border-primary/5 my-8">
      <div className="max-w-7xl mx-auto text-center">
        <h3 className="text-xl md:text-2xl font-bold text-dark-brand mb-12 uppercase tracking-widest">
          Trusted Excellence
        </h3>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16 opacity-50 select-none">
          <div className="flex flex-col items-center gap-2">
            <span className="material-symbols-outlined text-4xl text-primary">assignment</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary/65">
              Personalized Care
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="material-symbols-outlined text-4xl text-primary">groups</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary/65">
              Experienced Team
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="material-symbols-outlined text-4xl text-primary">biotech</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary/65">
              Modern Equipment
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="material-symbols-outlined text-4xl text-primary">child_care</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary/65">
              Family-Friendly
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="material-symbols-outlined text-4xl text-primary">verified</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary/65">
              Ethical Dentistry
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="material-symbols-outlined text-4xl text-primary">spa</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary/65">
              Patient Comfort
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
