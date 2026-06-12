import React from "react";
import HeroSection from "@/features/home/HeroSection";
import SocialProofBar from "@/features/home/SocialProofBar";
import DigitalDentistry from "@/features/home/DigitalDentistry";
import PainlessDentalTech from "@/features/home/PainlessDentalTech";
import BeforeAfter from "@/features/gallery/BeforeAfter";
import LeadDoctor from "@/features/doctors/LeadDoctor";
import SpecialtiesSlider from "@/features/services/SpecialtiesSlider";
import SolutionsSpecialties from "@/features/home/SolutionsSpecialties";
import CollageSection from "@/features/home/CollageSection";
import PathPerfection from "@/features/home/PathPerfection";
import TestimonialSection from "@/features/testimonials/TestimonialSection";
import TrustedExcellence from "@/features/home/TrustedExcellence";
import FAQSection from "@/features/faq/FAQSection";
import AppointmentCTA from "@/features/home/AppointmentCTA";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full pb-10">
      {/* Screen-fitting viewport for Navbar, Hero slider, and Trust Stats */}
      <div className="h-screen min-h-[660px] lg:max-h-[920px] flex flex-col justify-between pt-28 pb-4">
        <HeroSection />
        <SocialProofBar />
      </div>

      {/* Feature Bento Section */}
      <DigitalDentistry />
      
      {/* Painless Dental Tech (migrated bento grid) */}
      <PainlessDentalTech />
      
      {/* Smile Transformation Gallery */}
      <BeforeAfter />
      
      {/* Narrative Collage Block (Artistry & Science) */}
      <CollageSection />
      
      {/* Grid of Specialties (migrated cards) */}
      <SolutionsSpecialties />
      
      {/* Organic Slide Specialties */}
      <SpecialtiesSlider />
      
      {/* Lead Dentist Showcase */}
      <LeadDoctor />
      
      {/* Step by Step Roadmap */}
      <PathPerfection />
      
      {/* Testimonials */}
      <TestimonialSection />
      
      {/* Industry Certifications */}
      <TrustedExcellence />
      
      {/* Appointment Booking CTA (migrated widget) */}
      <AppointmentCTA />
      
      {/* Frequently Asked Questions */}
      <FAQSection />
    </div>
  );
}
