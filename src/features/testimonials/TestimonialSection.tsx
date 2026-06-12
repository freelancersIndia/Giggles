import React from "react";

export default function TestimonialSection() {
  return (
    <section id="testimonials" className="py-24 px-6 md:px-margin-desktop bg-surface-container-low rounded-[3rem] border border-primary/5 max-w-7xl mx-auto my-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          
          {/* Left Side: Master Testimonial */}
          <div className="space-y-8">
            <div>
              <span className="text-xs font-bold text-primary uppercase tracking-[0.4em] mb-4 block">
                Patient Testimonials
              </span>
              <h2 className="font-bold text-4xl md:text-5xl lg:text-6xl text-dark-brand leading-tight tracking-tight">
                Real Reviews from Happy Families
              </h2>
            </div>
            
            {/* Catherine J. Card */}
            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-2xl border border-primary/5 relative group hover:scale-[1.01] transition-all duration-300">
              <span 
                className="material-symbols-outlined text-6xl text-primary/10 absolute top-8 right-8 select-none pointer-events-none"
                style={{ fontVariationSettings: '"FILL" 1' }}
              >
                format_quote
              </span>
              <p className="text-dark-brand text-lg md:text-xl font-medium leading-relaxed mb-8 pr-12">
                "Every patient review tells a story of care and trust. This space is reserved for genuine experiences from our patients at Giggles Dental Care."
              </p>
              <div className="flex items-center gap-4">
                <img 
                  className="w-14 h-14 rounded-full object-cover shadow-sm" 
                  src="/images/patient_reviewer.png" 
                  alt="Patient Reviewer placeholder" 
                />
                <div>
                  <p className="font-bold text-dark-brand">Patient Story</p>
                  <p className="text-xs text-primary/60 font-semibold">Verified Feedback</p>
                </div>
              </div>
            </div>
            
            <button className="bg-primary text-white px-8 py-4 rounded-full font-bold shadow-lg hover:bg-primary/95 transition-all hover:-translate-y-0.5 active:scale-95">
              Read Google Reviews
            </button>
          </div>

          {/* Right Side: Additional Testimonials */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 lg:pt-0">
            {/* Mark R. Card */}
            <div className="bg-white p-8 rounded-[2rem] shadow-lg border border-primary/5 flex flex-col justify-between h-fit hover:scale-105 transition-all">
              <div>
                <div className="flex text-secondary mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
                  ))}
                </div>
                <p className="text-primary/70 text-sm md:text-base italic mb-6 leading-relaxed font-semibold">
                  "Genuine Google Review placeholder. Real testimonials from our patients in Vijayawada will be displayed here."
                </p>
              </div>
              <p className="font-bold text-xs uppercase tracking-widest text-dark-brand">Google Review</p>
            </div>

            {/* Sarah M. Card (Vertical Offset) */}
            <div className="bg-white p-8 rounded-[2rem] shadow-lg border border-primary/5 flex flex-col justify-between h-fit sm:translate-y-8 hover:scale-105 transition-all">
              <div>
                <div className="flex text-secondary mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: '"FILL" 1' }}>star</span>
                  ))}
                </div>
                <p className="text-primary/70 text-sm md:text-base italic mb-6 leading-relaxed font-semibold">
                  "Patient experience placeholder. Real feedback regarding our pediatric and family dental care will be shown here."
                </p>
              </div>
              <p className="font-bold text-xs uppercase tracking-widest text-dark-brand">Patient Feedback</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
