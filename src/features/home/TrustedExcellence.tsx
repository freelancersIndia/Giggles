import React from "react";

export default function TrustedExcellence() {
  return (
    <section className="py-20 px-4 bg-white w-full border-y border-primary/5 my-8">
      <div className="max-w-7xl mx-auto text-center">
        <h3 className="text-xl md:text-2xl font-bold text-dark-brand mb-12 uppercase tracking-widest">
          Trusted Excellence
        </h3>
        <div className="flex flex-wrap justify-center items-center gap-12 md:gap-16 opacity-40 grayscale select-none">
          <div className="flex flex-col items-center gap-2">
            <span className="text-3xl font-black tracking-tighter text-dark-brand">ADA</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary/65">
              American Dental Assoc.
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="material-symbols-outlined text-4xl text-dark-brand">verified_user</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary/65">
              HIPAA Compliant
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-3xl font-black tracking-tighter text-dark-brand">ISO</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary/65">
              Medical Quality Cert.
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="material-symbols-outlined text-4xl text-dark-brand">star_rate</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary/65">
              5-Star Health Rating
            </span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="material-symbols-outlined text-4xl text-dark-brand">biotech</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-primary/65">
              Bio-Aesthetic Tech
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
