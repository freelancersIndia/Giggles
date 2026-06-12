import React from "react";
import Logo from "../ui/Logo";

export default function Footer() {
  return (
    <footer className="bg-dark-brand text-white pt-24 pb-12 px-6 md:px-margin-desktop mt-section-gap">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
          
          {/* Column 1: Brand */}
          <div className="space-y-8">
            <div className="bg-white/10 p-4 rounded-2xl w-fit">
              <Logo />
            </div>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              A modern, patient-focused, and family-friendly dental clinic in Vijayawada combining pediatric expertise, gentle dentistry, and personalized care.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-dark-brand transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-sm">public</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-dark-brand transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-sm">share</span>
              </div>
              <a href="mailto:giggles.dentalhygiene@gmail.com" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-dark-brand transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-sm">mail</span>
              </a>
            </div>
          </div>

          {/* Column 2: Links */}
          <div>
            <h4 className="font-bold text-lg mb-8 text-white">The Practice</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li><a className="hover:text-secondary transition-colors" href="#lead-doctor">Meet the Doctor</a></li>
              <li><a className="hover:text-secondary transition-colors" href="#tech">Our Tech</a></li>
              <li><a className="hover:text-secondary transition-colors" href="#specialties">Core Services</a></li>
              <li><a className="hover:text-secondary transition-colors" href="#faq">FAQs</a></li>
              <li><a className="hover:text-secondary transition-colors" href="#appointment">Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-8 text-white">Clinic Details</h4>
            <ul className="space-y-6 text-white/60 text-sm">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary">call</span>
                <a href="tel:+918142648649" className="hover:text-secondary">+91 8142648649</a>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary">location_on</span>
                <span>10-27/2, 2nd Floor, Sri Kumara Nilayam, Beside Varun Bajaj Showroom, Kamayyathopu, Padmaja Nagar Center, Vijayawada, AP – 520007</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary">schedule</span>
                <span>Mon-Sat: 10:00 AM - 8:00 PM</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary">verified_user</span>
                <span className="text-secondary font-bold">Pediatric &amp; Family Care</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Digest Signup */}
          <div>
            <h4 className="font-bold text-lg mb-8 text-white">Stay Connected</h4>
            <p className="text-white/60 text-sm mb-6">Get dental care tips and updates from our specialists.</p>
            <div className="relative">
              <input 
                className="w-full bg-white/10 border-none rounded-2xl py-4 px-6 text-sm text-white placeholder-white/40 focus:ring-2 focus:ring-secondary focus:outline-none" 
                placeholder="Email address" 
                type="email"
              />
              <button className="absolute right-2 top-2 bg-secondary text-dark-brand w-10 h-10 rounded-xl flex items-center justify-center hover:scale-105 transition-transform">
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] font-bold uppercase tracking-widest text-white/40">
          <p>© 2026 Giggles Dental Care. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a className="hover:text-white transition-colors" href="#privacy">Privacy Policy</a>
            <a className="hover:text-white transition-colors" href="#terms">Terms of Service</a>
            <a className="hover:text-white transition-colors" href="#rights">Patient Rights</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
