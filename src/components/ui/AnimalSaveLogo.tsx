import React from 'react';

interface AnimalSaveLogoProps {
  className?: string;
  size?: number;
}

export function AnimalSaveLogo({ className = '', size = 48 }: AnimalSaveLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      className={`${className} select-none`}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Red/Orange Circular Background */}
      <circle cx="100" cy="100" r="90" fill="#e24a25" stroke="#ba3412" strokeWidth="3" />
      <circle cx="100" cy="100" r="82" fill="#eb5735" />

      {/* --- DOG (Left) --- */}
      <g id="dog" transform="translate(10, 0)">
        {/* Dog Ears (Floppy) */}
        {/* Left Ear */}
        <path d="M 40 35 C 15 45, 10 90, 30 100 C 45 105, 55 80, 50 55 Z" fill="#804a37" />
        {/* Right Ear */}
        <path d="M 120 35 C 145 45, 150 90, 130 100 C 115 105, 105 80, 110 55 Z" fill="#804a37" />

        {/* Dog Head Base */}
        <ellipse cx="80" cy="75" rx="42" ry="38" fill="#ffffff" />
        <path d="M 38 75 C 38 40, 122 40, 122 75 C 122 105, 38 105, 38 75 Z" fill="#ffffff" />
        
        {/* Dog Brown Head Patch (over left ear & eye) */}
        <path d="M 38 75 C 38 43, 80 43, 80 75 C 80 95, 38 95, 38 75 Z" fill="#ab6d56" />
        <path d="M 38 52 Q 60 40 80 50 L 70 85 Q 40 85 38 52 Z" fill="#ab6d56" />

        {/* Dog Eyes */}
        <circle cx="62" cy="70" r="6" fill="#1c1917" />
        <circle cx="60" cy="68" r="2" fill="#ffffff" /> {/* Eye reflection */}
        
        <circle cx="98" cy="70" r="6" fill="#1c1917" />
        <circle cx="96" cy="68" r="2" fill="#ffffff" /> {/* Eye reflection */}

        {/* Dog Muzzle / Snout */}
        <ellipse cx="80" cy="90" rx="18" ry="14" fill="#fdf0dd" />
        
        {/* Dog Nose */}
        <path d="M 72 84 C 72 79, 88 79, 88 84 C 88 90, 72 90, 72 84 Z" fill="#1c1917" />
        <circle cx="76" cy="82" r="1.5" fill="#ffffff" />

        {/* Dog Mouth & Happy Tongue */}
        <path d="M 74 92 Q 80 97 86 92" stroke="#1c1917" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <path d="M 76 94 C 76 104, 84 104, 84 94 Z" fill="#e05368" />
        
        {/* Dog Cheeks (blush) */}
        <circle cx="50" cy="82" r="4" fill="#f8a5a5" opacity="0.6" />
        <circle cx="110" cy="82" r="4" fill="#f8a5a5" opacity="0.6" />
        
        {/* Dog Collar */}
        <path d="M 52 108 Q 80 120 108 108 L 102 116 Q 80 126 58 116 Z" fill="#2d6a4f" />
        {/* Golden tag */}
        <circle cx="80" cy="120" r="5" fill="#f4c430" />
      </g>

      {/* --- CAT (Right) --- */}
      <g id="cat" transform="translate(10, 0)">
        {/* Cat Ears */}
        {/* Left Ear */}
        <path d="M 98 62 L 102 30 L 122 56 Z" fill="#e69c5e" />
        <path d="M 103 57 L 106 38 L 118 53 Z" fill="#f4b5b5" /> {/* Inner Ear */}
        {/* Right Ear */}
        <path d="M 154 62 L 164 30 L 138 56 Z" fill="#e69c5e" />
        <path d="M 149 57 L 156 38 L 140 53 Z" fill="#f4b5b5" /> {/* Inner Ear */}

        {/* Cat Head Base */}
        <ellipse cx="128" cy="78" rx="30" ry="26" fill="#e69c5e" />
        <ellipse cx="128" cy="80" rx="27" ry="23" fill="#f3af77" />
        
        {/* Cream cheeks */}
        <ellipse cx="116" cy="86" rx="10" ry="8" fill="#fdf0dd" />
        <ellipse cx="140" cy="86" rx="10" ry="8" fill="#fdf0dd" />

        {/* Cat Stripes */}
        <path d="M 128 54 L 128 62 M 123 55 L 125 61 M 133 55 L 131 61" stroke="#bf7539" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 100 74 Q 108 76 105 82 M 156 74 Q 148 76 151 82" stroke="#bf7539" strokeWidth="2" strokeLinecap="round" />

        {/* Cat Eyes */}
        <circle cx="116" cy="74" r="4.5" fill="#1c1917" />
        <circle cx="114.5" cy="72.5" r="1.5" fill="#ffffff" />
        
        <circle cx="140" cy="74" r="4.5" fill="#1c1917" />
        <circle cx="138.5" cy="72.5" r="1.5" fill="#ffffff" />

        {/* Cat Whiskers */}
        <path d="M 102 82 L 90 80 M 102 85 L 88 85 M 102 88 L 90 91" stroke="#fdf0dd" strokeWidth="2" strokeLinecap="round" />
        <path d="M 154 82 L 166 80 M 154 85 L 168 85 M 154 88 L 166 91" stroke="#fdf0dd" strokeWidth="2" strokeLinecap="round" />

        {/* Cat Nose and Mouth */}
        <path d="M 126 81 L 130 81 L 128 83 Z" fill="#e05368" />
        <path d="M 124 85 Q 128 88 132 85" stroke="#1c1917" strokeWidth="2" fill="none" strokeLinecap="round" />
      </g>

      {/* --- Yellow Ribbon/Banner --- */}
      <g id="banner">
        {/* Banner shadow/border */}
        <path
          d="M 20 120 C 50 110, 150 110, 180 120 C 188 123, 188 153, 180 156 C 150 166, 50 166, 20 156 C 12 153, 12 123, 20 120 Z"
          fill="#d49b18"
        />
        {/* Main Banner */}
        <path
          d="M 23 121 C 51 112, 149 112, 177 121 C 183 123, 183 151, 177 153 C 149 162, 51 162, 23 153 C 17 151, 17 123, 23 121 Z"
          fill="#fce23a"
        />

        {/* Text "ANIMAL SAVE" inside the banner */}
        {/* Double-layered Text for thick black outline effect */}
        <text
          x="100"
          y="136"
          fontFamily="'Arial Black', 'Impact', 'Inter', sans-serif"
          fontWeight="900"
          fontSize="17"
          fill="#1c1917"
          letterSpacing="0.5"
          textAnchor="middle"
        >
          ANIMAL
        </text>
        <text
          x="100"
          y="151"
          fontFamily="'Arial Black', 'Impact', 'Inter', sans-serif"
          fontWeight="900"
          fontSize="17"
          fill="#1c1917"
          letterSpacing="0.5"
          textAnchor="middle"
        >
          SAVE
        </text>
      </g>
    </svg>
  );
}
