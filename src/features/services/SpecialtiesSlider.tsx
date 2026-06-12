import React from "react";

export default function SpecialtiesSlider() {
  const row1 = [
    {
      title: "Smile Designing",
      desc: "Tailored aesthetic treatments.",
      icon: "auto_fix_high",
      shape: "shape-1",
      bgColor: "bg-primary text-white",
      iconColor: "text-white",
    },
    {
      title: "Tooth Alignment",
      desc: "Braces and aligner solutions.",
      icon: "grid_on",
      shape: "shape-2",
      bgColor: "bg-surface-container-low border border-primary/10 text-dark-brand shadow-sm",
      iconColor: "text-secondary",
    },
    {
      title: "Teeth Whitening",
      desc: "Safe and effective brightening.",
      icon: "flare",
      shape: "shape-3",
      bgColor: "bg-primary text-white",
      iconColor: "text-white",
    },
    {
      title: "Wisdom Tooth Removal",
      desc: "Gentle, comfortable extractions.",
      icon: "medical_services",
      shape: "shape-4",
      bgColor: "bg-surface-container-low border border-primary/10 text-dark-brand shadow-sm",
      iconColor: "text-secondary",
    },
  ];

  const row2 = [
    {
      title: "Invisalign Aligners",
      desc: "Clear, removable teeth straighteners.",
      icon: "check_circle",
      shape: "shape-4",
      bgColor: "bg-surface-container-low border border-primary/10 text-dark-brand shadow-sm",
      iconColor: "text-secondary",
    },
    {
      title: "Crowns & Bridges",
      desc: "Natural-looking tooth restorations.",
      icon: "shield",
      shape: "shape-3",
      bgColor: "bg-primary text-white",
      iconColor: "text-white",
    },
    {
      title: "Oral Surgery",
      desc: "Sterile surgical procedures.",
      icon: "health_and_safety",
      shape: "shape-2",
      bgColor: "bg-surface-container-low border border-primary/10 text-dark-brand shadow-sm",
      iconColor: "text-secondary",
    },
    {
      title: "Preventive Care",
      desc: "Cleanings and cavity prevention.",
      icon: "spa",
      shape: "shape-1",
      bgColor: "bg-primary text-white",
      iconColor: "text-white",
    },
  ];

  // Duplicate the arrays to make infinite loop smooth
  const row1Items = [...row1, ...row1, ...row1];
  const row2Items = [...row2, ...row2, ...row2];

  return (
    <section id="mission" className="py-12 px-6 md:px-margin-desktop bg-surface max-w-container-max mx-auto rounded-[2.5rem] border border-primary/5 my-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-8 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-dark-brand mb-2 tracking-tight leading-none">
              Additional Dental Solutions
            </h2>
            <p className="text-primary/60 text-xs md:text-sm font-semibold max-w-xl">
              From alignment to surgical care, we provide specialized dental care in Vijayawada.
            </p>
          </div>
          <a href="#tech">
            <button className="bg-secondary text-white px-6 py-2.5 rounded-full font-semibold text-xs flex items-center gap-2.5 hover:bg-secondary/90 transition-all shadow-md active:scale-95">
              Explore Our Tech
              <span className="material-symbols-outlined text-xs">arrow_forward</span>
            </button>
          </a>
        </div>

        {/* Sliding Rows */}
        <div className="flex flex-col gap-4 select-none py-2">
          
          {/* Row 1: Leftward slider */}
          <div className="relative w-full overflow-hidden">
            <div className="slider-row-1">
              {row1Items.map((item, idx) => (
                <div 
                  key={idx}
                  className={`organic-card ${item.shape} ${item.bgColor} shadow-md hover:scale-105 active:scale-98 cursor-pointer`}
                >
                  <span className={`material-symbols-outlined mb-2 text-3xl ${item.iconColor}`}>
                    {item.icon}
                  </span>
                  <h4 className="font-bold text-xs mb-1">{item.title}</h4>
                  <p className="text-[9px] leading-snug max-w-[130px] opacity-90">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Row 2: Rightward slider */}
          <div className="relative w-full overflow-hidden">
            <div className="slider-row-2">
              {row2Items.map((item, idx) => (
                <div 
                  key={idx}
                  className={`organic-card ${item.shape} ${item.bgColor} shadow-md hover:scale-105 active:scale-98 cursor-pointer`}
                >
                  <span className={`material-symbols-outlined mb-2 text-3xl ${item.iconColor}`}>
                    {item.icon}
                  </span>
                  <h4 className="font-bold text-xs mb-1">{item.title}</h4>
                  <p className="text-[9px] leading-snug max-w-[130px] opacity-90">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
