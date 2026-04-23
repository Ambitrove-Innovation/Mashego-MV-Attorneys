import React from "react";

export function Logo({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Outer elegant ring */}
      <circle cx="50" cy="50" r="48" stroke="currentColor" strokeWidth="2" strokeOpacity="0.2"/>
      <circle cx="50" cy="50" r="42" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.8"/>
      
      {/* Interlocking M & V */}
      {/* M Part */}
      <path 
        d="M25 65 L25 35 L50 50 L75 35 L75 65" 
        stroke="currentColor" 
        strokeWidth="6" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
      {/* V Part (creates a stylized drop/scales illusion) */}
      <path 
        d="M38 45 L50 65 L62 45" 
        stroke="#D4AF37" 
        strokeWidth="6" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </svg>
  );
}
