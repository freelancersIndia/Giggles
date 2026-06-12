"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Theme = "giggles" | "aurora" | "serene";

const themes: { id: Theme; name: string; icon: React.ReactNode; desc: string; colors: string[] }[] = [
  {
    id: "giggles",
    name: "Warm Giggles",
    desc: "Earthy, warm sand base with terracotta accents",
    colors: ["#fdfcf0", "#c2410c", "#eab308"],
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 9h-1m14.071-4.071l-.707.707M6.343 17.657l-.707.707m2.828-9.9a5 5 0 117.072 0l-.707.707a3.5 3.5 0 10-4.95 0l-.707-.707z" />
      </svg>
    ),
  },
  {
    id: "aurora",
    name: "Vibrant Aurora",
    desc: "Atmospheric navy dark mode with turquoise glow",
    colors: ["#0b1326", "#57f1db", "#4edea3"],
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
      </svg>
    ),
  },
  {
    id: "serene",
    name: "Serene Smile",
    desc: "Airy, clean light mode with deep purple accents",
    colors: ["#f7f9fb", "#6d3bd7", "#b10e6b"],
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
  },
];

export default function ThemeSwitcher() {
  const [activeTheme, setActiveTheme] = useState<Theme>("giggles");
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const theme = (document.documentElement.getAttribute("data-theme") as Theme) || "giggles";
    setActiveTheme(theme);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleThemeChange = (theme: Theme) => {
    setActiveTheme(theme);
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("giggles-theme", theme);
    setIsOpen(false);
  };

  const currentThemeObj = themes.find((t) => t.id === activeTheme) || themes[0];

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-surface-container-low border border-primary/10 hover:border-primary/20 text-on-surface hover:bg-surface-container-high transition-all select-none shadow-sm hover:shadow-md cursor-pointer"
        aria-label="Switch Theme"
      >
        <span className="text-primary flex items-center justify-center">
          {currentThemeObj.icon}
        </span>
        <span className="text-sm font-semibold hidden sm:inline">
          {currentThemeObj.name}
        </span>
        <svg
          className={`w-4 h-4 text-on-surface/60 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -8 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="absolute right-0 mt-3 w-72 sm:w-80 origin-top-right rounded-2xl glass-card shadow-xl z-50 overflow-hidden border border-primary/10"
          >
            <div className="p-2.5 flex flex-col gap-1.5">
              <div className="px-3 py-2 text-[10px] font-bold tracking-widest text-on-surface/40 uppercase">
                Select Visual Theme
              </div>
              {themes.map((theme) => {
                const isActive = theme.id === activeTheme;
                return (
                  <button
                    key={theme.id}
                    onClick={() => handleThemeChange(theme.id)}
                    className={`flex items-start gap-3.5 p-3 rounded-xl text-left transition-all cursor-pointer ${
                      isActive
                        ? "bg-primary/10 text-primary font-semibold"
                        : "hover:bg-surface-container-high text-on-surface/80 hover:text-on-surface"
                    }`}
                  >
                    <div className={`mt-0.5 p-1.5 rounded-lg flex items-center justify-center ${
                      isActive ? "bg-primary text-white" : "bg-surface-container-high text-on-surface/60"
                    }`}>
                      {theme.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold block">{theme.name}</span>
                        <div className="flex gap-1">
                          {theme.colors.map((c, i) => (
                            <span
                              key={i}
                              className="w-2.5 h-2.5 rounded-full border border-black/5"
                              style={{ backgroundColor: c }}
                            />
                          ))}
                        </div>
                      </div>
                      <span className="text-[11px] text-on-surface/50 mt-0.5 block leading-normal">
                        {theme.desc}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
