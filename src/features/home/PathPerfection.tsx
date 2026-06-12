import React from "react";

export default function PathPerfection() {
  const steps = [
    {
      title: "Schedule Consultation",
      desc: "Book your initial digital scan through our easy online portal.",
      icon: "calendar_month",
      bgColor: "bg-surface-container-low border border-primary/5",
      iconColor: "text-primary bg-primary/10",
      offset: false,
    },
    {
      title: "Meet Specialist",
      desc: "A face-to-face deep dive with Dr. Vance on your aesthetic goals.",
      icon: "stethoscope",
      bgColor: "bg-white border border-primary/5 shadow-md",
      iconColor: "text-secondary bg-secondary/15",
      offset: true,
    },
    {
      title: "Treatment Plan",
      desc: "A hyper-personalized 3D roadmap showing your future smile.",
      icon: "architecture",
      bgColor: "bg-surface-container-low border border-primary/5",
      iconColor: "text-primary bg-primary/10",
      offset: false,
    },
    {
      title: "Compassionate Care",
      desc: "Painless treatment using our laser and robotic-assisted systems.",
      icon: "favorite",
      bgColor: "bg-white border border-primary/5 shadow-md",
      iconColor: "text-secondary bg-secondary/15",
      offset: true,
    },
    {
      title: "Transformation",
      desc: "Walk out with the confident, healthy smile you've always wanted.",
      icon: "auto_awesome",
      bgColor: "bg-primary text-white shadow-xl",
      iconColor: "text-white bg-white/20",
      offset: false,
    },
  ];

  return (
    <section className="py-24 px-4 bg-white overflow-hidden w-full">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-xs font-bold text-primary uppercase tracking-[0.4em] mb-4 inline-block">
            The Experience
          </span>
          <h2 className="text-5xl md:text-6xl font-bold text-dark-brand mb-6 tracking-tight">
            Your Path to Perfection
          </h2>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connector Line (Desktop only) */}
          <div className="absolute top-1/2 left-0 w-full h-1 border-t-2 border-dashed border-primary/20 -translate-y-1/2 hidden lg:block select-none pointer-events-none"></div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((step, idx) => (
              <div 
                key={idx}
                className={`p-8 rounded-[3rem] text-center flex flex-col items-center hover:scale-105 transition-all duration-300 ${step.bgColor} ${
                  step.offset ? "lg:translate-y-12" : ""
                }`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-6 ${step.iconColor}`}>
                  <span className="material-symbols-outlined text-2xl">{step.icon}</span>
                </div>
                <h4 className={`font-bold text-lg mb-2 ${idx === 4 ? "text-white" : "text-dark-brand"}`}>
                  {step.title}
                </h4>
                <p className={`text-xs leading-relaxed ${idx === 4 ? "text-white/80" : "text-primary/60 font-semibold"}`}>
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
