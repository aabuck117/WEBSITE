import React from 'react';

// Polished 3D-styled SVG representation of the A&M Detailing logo
export function Logo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 500 120" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} style={{ filter: 'drop-shadow(0px 10px 15px rgba(0,0,0,0.5))' }}>
      <defs>
        {/* Metallic Gradient for Text */}
        <linearGradient id="metal-text" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e0e0e0" />
          <stop offset="40%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#737373" />
          <stop offset="70%" stopColor="#262626" />
          <stop offset="100%" stopColor="#0a0a0a" />
        </linearGradient>

        {/* Custom Gradient to color only the bottom left of the '&' red, matching the original logo */}
        <linearGradient id="amp-metal" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#e60000" />
          <stop offset="25%" stopColor="#cc0000" />
          <stop offset="35%" stopColor="#990000" />
          <stop offset="35.5%" stopColor="#b3b3b3" />
          <stop offset="60%" stopColor="#ffffff" />
          <stop offset="80%" stopColor="#404040" />
          <stop offset="100%" stopColor="#1a1a1a" />
        </linearGradient>

        {/* Metallic Gradient for Car Shape */}
        <linearGradient id="car-metal" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1a1a1a" />
          <stop offset="20%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#8c8c8c" />
          <stop offset="80%" stopColor="#262626" />
          <stop offset="100%" stopColor="#0a0a0a" />
        </linearGradient>

        {/* Red Anodized Gradient for Tail */}
        <linearGradient id="red-metal" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ff4d4d" />
          <stop offset="50%" stopColor="#e60000" />
          <stop offset="100%" stopColor="#660000" />
        </linearGradient>

        {/* 3D Bevel/Emboss Filter for that eye-catching metallic look */}
        <filter id="bevel" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="3" dy="5" stdDeviation="4" floodColor="#000000" floodOpacity="0.8" result="shadow"/>
          <feGaussianBlur in="SourceAlpha" stdDeviation="1.5" result="blur"/>
          <feOffset dx="-1" dy="1.5" result="offsetBlur"/>
          <feSpecularLighting in="blur" surfaceScale="2.5" specularConstant="1.2" specularExponent="30" lightingColor="#ffffff" result="specOut">
            <fePointLight x="-5000" y="-10000" z="20000"/>
          </feSpecularLighting>
          <feComposite in="specOut" in2="SourceAlpha" operator="in" result="specOut"/>
          <feComposite in="SourceGraphic" in2="specOut" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="litPaint"/>
          <feMerge>
            <feMergeNode in="shadow"/>
            <feMergeNode in="litPaint"/>
          </feMerge>
        </filter>
        
        {/* Soft Bevel for Subtitle */}
        <filter id="soft-bevel">
          <feDropShadow dx="1" dy="2" stdDeviation="1" floodColor="#000000" floodOpacity="0.7"/>
        </filter>
      </defs>

      <g filter="url(#bevel)">
        {/* Car Silhouette Main Top Arc */}
        <path 
          d="M 20 48 Q 120 15 240 15 Q 360 15 460 38 Q 410 29 360 26 Q 240 18 140 28 Q 70 34 20 48 Z" 
          fill="url(#car-metal)" 
        />
        
        {/* Car Silhouette Bottom Window Arc */}
        <path 
          d="M 130 31 Q 230 20 340 25 Q 320 28 280 27 Q 200 24 130 31 Z" 
          fill="url(#car-metal)" 
        />

        {/* Red Accent on the Right Tail */}
        <path 
          d="M 360 26 Q 410 29 460 38 C 450 40 430 38 360 30 Z" 
          fill="url(#red-metal)" 
        />

        {/* Primary Brand Name */}
        {/* "A" */}
        <text x="35" y="85" fontFamily="'Space Grotesk', sans-serif" fontStyle="italic" fontSize="50" fontWeight="900" fill="url(#metal-text)">A</text>
        
        {/* "&" with specific bottom-left red gradient */}
        <text x="75" y="85" fontFamily="'Space Grotesk', sans-serif" fontStyle="italic" fontSize="50" fontWeight="900" fill="url(#amp-metal)">&amp;</text>
        
        {/* "M" */}
        <text x="120" y="85" fontFamily="'Space Grotesk', sans-serif" fontStyle="italic" fontSize="50" fontWeight="900" fill="url(#metal-text)">M</text>
        
        {/* "DETAILING" */}
        <text x="185" y="85" fontFamily="'Space Grotesk', sans-serif" fontStyle="italic" fontSize="50" fontWeight="900" fill="url(#metal-text)" letterSpacing="1.5">DETAILING</text>
      </g>
      
      {/* Subtext */}
      <text x="35" y="112" fontFamily="'Space Grotesk', sans-serif" fontSize="15" fontWeight="700" fill="url(#metal-text)" filter="url(#soft-bevel)" letterSpacing="6">CERTIFIED CERAMIC COATINGS</text>
    </svg>
  );
}
