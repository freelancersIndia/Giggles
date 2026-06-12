"use client";

import React, { useState } from "react";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeTab, setActiveTab] = useState("General");

  const faqs = [
    {
      q: "Which dental treatments do you offer?",
      a: "We offer a wide range of services including Pediatric Dentistry, Dental Implants, Root Canal Treatment, Crowns & Bridges, Smile Designing, Tooth Alignment, Teeth Whitening, Wisdom Tooth Removal, Invisalign Aligners, and Oral Surgical Procedures.",
      category: "Treatments",
    },
    {
      q: "Do you provide pediatric dental care?",
      a: "Yes! Dr. Hanisha Adusumilli is a specialized Pediatric Dentist (M.D.S). We provide child-friendly preventive and therapeutic treatments designed specifically to make children feel safe, comfortable, and positive about their dental health.",
      category: "Pediatric",
    },
    {
      q: "How often should I visit a dentist?",
      a: "We recommend visiting Giggles Dental Care every six months for a routine checkup and cleaning. Regular visits help us monitor your oral health, prevent cavities, and catch any potential concerns early.",
      category: "General",
    },
    {
      q: "Are dental treatments painful?",
      a: "At Giggles, we practice gentle dentistry. We use modern, comfortable treatment methods and gentle diagnostic tools to minimize discomfort. For pediatric patients, we use specialized behavior management to ensure a completely stress-free experience.",
      category: "General",
    },
    {
      q: "Do you offer Invisalign aligners?",
      a: "Yes, we offer Invisalign and clear aligner treatments in Vijayawada. They are clear, removable, and comfortable custom-made aligners that straighten your teeth discreetly.",
      category: "Treatments",
    },
    {
      q: "When should wisdom teeth be removed?",
      a: "Wisdom teeth are typically removed if they are impacted, cause pain, crowd neighboring teeth, or develop decay. We evaluate your jaw structure using digital radiography to determine if extraction is necessary.",
      category: "Treatments",
    },
    {
      q: "How do I book an appointment?",
      a: "You can easily book an appointment by calling us at +91 8142648649 or by emailing us at giggles.dentalhygiene@gmail.com. You can also visit our clinic at Kamayyathopu, Vijayawada.",
      category: "General",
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
            We believe in clear and honest communication. If you have any other questions, feel free to contact us.
          </p>
          
          {/* Tab Categories */}
          <div className="flex flex-wrap gap-3">
            {["General", "Treatments", "Pediatric"].map((tab) => (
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
