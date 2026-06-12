"use client";

import React, { useState } from "react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState("General");

  const faqs = [
    {
      q: "Does laser dentistry really not use needles?",
      a: "For many procedures like cavity prep, our Solea laser system allows us to work without anesthesia or injections. This means zero needles and zero post-treatment numbness.",
      category: "General",
    },
    {
      q: "Do you accept out-of-network insurance?",
      a: "Yes, we process claims for most major PPO providers and offer flexible financing options for cosmetic procedures that may not be covered by standard insurance.",
      category: "Billing",
    },
    {
      q: "How long does a smile transformation take?",
      a: "Depending on the complexity, a smile transformation can range from 1 session (for smart whitening) to 12 weeks (for full bio-aesthetic reconstruction and implants).",
      category: "General",
    },
    {
      q: "Is the robotic implant procedure safe?",
      a: "Absolutely. Our robotic-assisted implant systems work under the direct supervision and absolute control of our surgical specialists, ensuring sub-millimeter precision.",
      category: "Emergency",
    },
  ];

  const filteredFaqs = faqs.filter(faq => faq.category === activeTab || activeTab === "General");

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 px-6 md:px-margin-desktop bg-surface-container-low max-w-7xl mx-auto rounded-[3rem] border border-primary/5 my-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16 lg:gap-20">
        
        {/* Left Info Column */}
        <div className="lg:col-span-1">
          <span className="text-xs font-bold text-primary uppercase tracking-[0.4em] mb-4 block">
            Curiosity
          </span>
          <h2 className="font-bold text-4xl md:text-5xl text-dark-brand mb-8 tracking-tight">
            Commonly Asked
          </h2>
          <p className="text-primary/60 text-base md:text-lg mb-10 leading-relaxed font-semibold">
            We believe in radical transparency. If you don't find your answer here, our clinical concierge is ready to chat.
          </p>
          
          {/* Tab Categories */}
          <div className="flex flex-wrap gap-3">
            {["General", "Billing", "Emergency"].map((tab) => (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setOpenIndex(null);
                }}
                className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all border ${
                  activeTab === tab
                    ? "bg-primary text-white border-primary shadow-sm"
                    : "bg-white text-primary border-primary/10 hover:border-primary/50"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Right Accordion Column */}
        <div className="lg:col-span-2 space-y-4">
          {filteredFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-primary/5 hover:shadow-md transition-all cursor-pointer"
                onClick={() => toggleFAQ(idx)}
              >
                <div className="flex justify-between items-center gap-4">
                  <h4 className="font-bold text-base md:text-lg text-dark-brand">
                    {faq.q}
                  </h4>
                  <span className={`material-symbols-outlined text-primary/45 transition-transform duration-300 ${isOpen ? "rotate-45 text-primary" : ""}`}>
                    add_circle
                  </span>
                </div>
                
                {/* Collapsible Answer */}
                <div className={`grid transition-all duration-300 ${isOpen ? "grid-rows-[1fr] opacity-100 mt-4" : "grid-rows-[0fr] opacity-0 overflow-hidden"}`}>
                  <p className="text-sm md:text-base text-primary/70 leading-relaxed overflow-hidden font-medium">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
