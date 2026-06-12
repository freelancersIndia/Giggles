"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "../ui/Logo";
import ThemeSwitcher from "../ui/ThemeSwitcher";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-6 left-0 right-0 z-50 px-4">
      <nav 
        className={`max-w-6xl mx-auto flex items-center justify-between warm-nav px-6 md:px-8 py-3.5 rounded-3xl border border-primary/10 transition-all duration-300 ${
          isScrolled 
            ? "shadow-lg bg-surface/95 backdrop-blur-md" 
            : "shadow-md bg-surface/90 backdrop-blur-sm"
        }`}
      >
        {/* Left Side Links */}
        <div className="hidden lg:flex items-center gap-6">
          <Link href="/">
            <span className={`px-5 py-2.5 rounded-2xl text-sm font-semibold transition-all cursor-pointer ${
              pathname === "/" 
                ? "bg-primary text-white shadow-sm" 
                : "text-primary/70 hover:text-primary"
            }`}>
              Home
            </span>
          </Link>
          <Link href="#contribution">
            <span className="text-sm font-semibold text-primary/70 hover:text-primary transition-colors cursor-pointer">
              Contribution
            </span>
          </Link>
          <Link href="#mission">
            <span className="text-sm font-semibold text-primary/70 hover:text-primary transition-colors cursor-pointer">
              Our Mission
            </span>
          </Link>
        </div>

        {/* Center Logo */}
        <div className="flex-1 lg:flex-none flex justify-start lg:justify-center">
          <Link href="/">
            <Logo />
          </Link>
        </div>

        {/* Right Side Links & CTA */}
        <div className="hidden lg:flex items-center gap-6">
          <Link href="/#tech">
            <span className="text-sm font-semibold text-primary/70 hover:text-primary transition-colors cursor-pointer">
              Solutions
            </span>
          </Link>
          <Link href="#projects">
            <span className="text-sm font-semibold text-primary/70 hover:text-primary transition-colors cursor-pointer">
              Projects
            </span>
          </Link>
          <ThemeSwitcher />
          <Link href="#appointment">
            <span className="bg-secondary text-white px-7 py-3 rounded-2xl text-sm font-bold shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all active:translate-y-0 select-none cursor-pointer">
              Contact Us
            </span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="lg:hidden flex items-center gap-4">
          <ThemeSwitcher />
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center text-primary hover:bg-surface-container-high transition-all"
            aria-label="Toggle Navigation Menu"
          >
            <span className="material-symbols-outlined">
              {isMobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      <div 
        className={`absolute inset-x-4 top-20 z-40 lg:hidden p-6 rounded-card bg-surface/95 backdrop-blur-xl border border-primary/10 shadow-2xl transition-all duration-300 origin-top ${
          isMobileMenuOpen ? "scale-y-100 opacity-100" : "scale-y-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col gap-4">
          <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
            <div className={`p-4 rounded-2xl font-semibold text-center transition-all ${
              pathname === "/" ? "bg-primary text-white" : "bg-surface-container-low text-primary hover:bg-surface-container-high"
            }`}>
              Home
            </div>
          </Link>
          <Link href="#contribution" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="p-4 rounded-2xl bg-surface-container-low font-semibold text-center text-primary hover:bg-surface-container-high transition-all">
              Contribution
            </div>
          </Link>
          <Link href="#mission" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="p-4 rounded-2xl bg-surface-container-low font-semibold text-center text-primary hover:bg-surface-container-high transition-all">
              Our Mission
            </div>
          </Link>
          <Link href="/#tech" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="p-4 rounded-2xl bg-surface-container-low font-semibold text-center text-primary hover:bg-surface-container-high transition-all">
              Solutions
            </div>
          </Link>
          <Link href="#projects" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="p-4 rounded-2xl bg-surface-container-low font-semibold text-center text-primary hover:bg-surface-container-high transition-all">
              Projects
            </div>
          </Link>
          <Link href="#appointment" onClick={() => setIsMobileMenuOpen(false)}>
            <div className="p-4 rounded-2xl bg-secondary text-white font-bold text-center hover:scale-[1.02] active:scale-95 transition-all shadow-md">
              Contact Us
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
