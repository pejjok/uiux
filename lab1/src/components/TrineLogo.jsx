import React from 'react';

/**
 * React SVG representation of the Trine app icon derived from 512.svg.
 * Three visual pillars:
 *  - Camera (#3cc4b5): Directing (Режисура)
 *  - Document (#ffc857): Screenplay (Сценарій)
 *  - Face/Mask (#ff6b57): Acting (Акторська гра)
 */
export function TrineLogo({ size = 96, animated = false, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Іконка застосунку Trine"
      className={`trine-logo ${animated ? 'trine-logo--animated' : ''} ${className}`.trim()}
    >
      <rect width="512" height="512" rx="112" fill="#14181c" />

      {/* Directing / Camera (#3cc4b5) */}
      <g
        transform="matrix(2.7275821,0,0,2.7202648,148.41155,38.065173)"
        fill="#3cc4b5"
        className="trine-logo__part trine-logo__part--directing"
      >
        <circle cx="24" cy="18" r="12" />
        <circle cx="50" cy="18" r="12" />
        <rect x="10" y="32" width="46" height="38" rx="8" />
        <path d="m 56,42 16,-8 c 2.2091,-1.1046 4.8,0.5018 4.8,2.9718 v 28.0564 c 0,2.47 -2.5909,4.0764 -4.8,2.9718 L 56,60 Z" />
        <g fill="#14181c">
          <circle cx="24" cy="18" r="4.5" />
          <circle cx="50" cy="18" r="4.5" />
        </g>
      </g>

      {/* Screenplay / Script (#ffc857) */}
      <g
        transform="matrix(2.3,0,0,2.3,76.6,250.18493)"
        className="trine-logo__part trine-logo__part--script"
      >
        <path
          fill="#ffc857"
          d="m 16,4 h 32 l 18,18 v 46 c 0,4.4183 -3.5817,8 -8,8 H 16 C 11.5817,76 8,72.4183 8,68 V 12 C 8,7.58172 11.5817,4 16,4 Z"
        />
        <path
          fill="#14181c"
          fillOpacity="0.3"
          d="m 48,4 v 14 c 0,2.2091 1.7909,4 4,4 h 14 z"
        />
        <g fill="#14181c">
          <rect x="20" y="34" width="24" height="5" rx="2.5" />
          <rect x="20" y="46" width="34" height="5" rx="2.5" />
          <rect x="20" y="58" width="28" height="5" rx="2.5" />
        </g>
      </g>

      {/* Acting / Performance (#ff6b57) */}
      <g
        transform="matrix(2.3,0,0,2.3,262,250.18493)"
        className="trine-logo__part trine-logo__part--acting"
      >
        <path
          fill="#ff6b57"
          d="M 10,14 C 10,8.47715 14.4772,4 20,4 h 40 c 5.5228,0 10,4.47715 10,10 V 40 C 70,59.8823 56.5685,76 40,76 23.4315,76 10,59.8823 10,40 Z"
        />
        <g
          fill="none"
          stroke="#14181c"
          strokeWidth="4.5"
          strokeLinecap="round"
        >
          <path d="m 23,30 c 2.5,-4.5 8.5,-4.5 11,0" />
          <path d="m 46,30 c 2.5,-4.5 8.5,-4.5 11,0" />
          <path d="m 26,48 c 4,8 24,8 28,0" />
        </g>
      </g>
    </svg>
  );
}
