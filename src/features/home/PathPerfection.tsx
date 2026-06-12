import React from "react";

export default function PathPerfection() {
  const steps = [
    {
      title: "Schedule Appointment",
      desc: "Easily book your visit online or call us directly to select a convenient date and time.",
      icon: "calendar_month",
      bgColor: "bg-surface-container-low border border-primary/5",
      iconColor: "text-primary bg-primary/10",
      offset: false,
    },
    {
      title: "Consultation",
      desc: "Meet Dr. Hanisha for a gentle examination of your teeth, gums, and overall oral health.",
      icon: "stethoscope",
      bgColor: "bg-white border border-primary/5 shadow-md",
      iconColor: "text-secondary bg-secondary/15",
      offset: true,
    },
    {
      title: "Personalized Plan",
      desc: "Receive an honest, ethical, and clear treatment plan tailored to your specific needs and budget.",
      icon: "architecture",
      bgColor: "bg-surface-container-low border border-primary/5",
      iconColor: "text-primary bg-primary/10",
      offset: false,
    },
    {
      title: "Gentle Treatment",
      desc: "Relax in our modern clinic as we deliver precise treatments with your comfort in mind.",
      icon: "favorite",
      bgColor: "bg-white border border-primary/5 shadow-md",
      iconColor: "text-secondary bg-secondary/15",
      offset: true,
    },
    {
      title: "Smile Maintenance",
      desc: "Receive personalized care tips and schedule periodic checkups to protect your smile for life.",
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
            Your Patient Journey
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
