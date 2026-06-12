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
              Pioneering the future of digital dentistry with a blend of clinical precision and boutique hospitality. Your smile is our signature.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-dark-brand transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-sm">public</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-dark-brand transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-sm">share</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary hover:text-dark-brand transition-colors cursor-pointer">
                <span className="material-symbols-outlined text-sm">mail</span>
              </div>
            </div>
          </div>

          {/* Column 2: Links */}
          <div>
            <h4 className="font-bold text-lg mb-8 text-white">The Practice</h4>
            <ul className="space-y-4 text-white/60 text-sm">
              <li><a className="hover:text-secondary transition-colors" href="#lead-doctor">Meet the Doctors</a></li>
              <li><a className="hover:text-secondary transition-colors" href="#tech">Our Technologies</a></li>
              <li><a className="hover:text-secondary transition-colors" href="#research">Clinical Research</a></li>
              <li><a className="hover:text-secondary transition-colors" href="#affiliations">Affiliations</a></li>
              <li><a className="hover:text-secondary transition-colors" href="#careers">Careers</a></li>
            </ul>
          </div>

          {/* Column 3: Emergency Info */}
          <div>
            <h4 className="font-bold text-lg mb-8 text-white">Emergency Hub</h4>
            <ul className="space-y-6 text-white/60 text-sm">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary">call</span>
                <span>+1 (800) SMILE-NOW</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary">location_on</span>
                <span>72nd Clinical Ave, West Side</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary">schedule</span>
                <span>Mon-Fri: 8am - 8pm</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary">emergency</span>
                <span className="text-secondary font-bold">24/7 Urgent Care</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Digest Signup */}
          <div>
            <h4 className="font-bold text-lg mb-8 text-white">The Digest</h4>
            <p className="text-white/60 text-sm mb-6">Stay informed about the latest in bio-aesthetic dentistry.</p>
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
          <p>© 2024 Giggles Dental Care. All Rights Reserved.</p>
          <div className="flex gap-8">
            <a className="hover:text-white transition-colors" href="#privacy">Privacy Policy</a>
            <a className="hover:text-white transition-colors" href="#terms">Terms of Clinical Service</a>
            <a className="hover:text-white transition-colors" href="#rights">Patient Rights</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
