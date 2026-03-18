import React from 'react'

const CrossLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" className={className}>
    <g filter="url(#crossGlow)">
      <path d="M12 2v20 M7 7h10" stroke="url(#crossGradient)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </g>
    <defs>
      <linearGradient id="crossGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#818cf8"/>
        <stop offset="100%" stopColor="#c084fc"/>
      </linearGradient>
      <filter id="crossGlow">
        <feGaussianBlur stdDeviation="1" result="coloredBlur"/>
        <feMerge>
          <feMergeNode in="coloredBlur"/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
  </svg>
)

export default CrossLogo
