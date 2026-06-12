import React from "react";

export default function Logo() {
  return (
    <div className="flex items-center gap-2.5 select-none">
      <div className="w-9 h-9 bg-secondary rounded-xl flex items-center justify-center text-white shadow-[inset_0px_2px_4px_rgba(255,255,255,0.3)]">
        <svg 
          className="w-5 h-5" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2.5" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
        </svg>
      </div>
      <div className="text-left leading-tight">
        <span className="font-bold text-lg text-dark-brand block">Giggles Dental</span>
        <span className="text-primary/75 font-bold text-[10px] tracking-[0.2em] uppercase block">
          Care
        </span>
      </div>
    </div>
  );
}
