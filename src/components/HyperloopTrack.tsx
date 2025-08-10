import React from "react";

export function HyperloopTrack({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      className={`absolute left-0 top-1/2 -translate-y-1/2 w-full h-6 pointer-events-none ${className}`}
      viewBox="0 0 1000 24"
      preserveAspectRatio="none"
      aria-hidden
      style={{ filter: "drop-shadow(0 0 8px rgba(111,181,232,0.35))" }}
    >
      <defs>
        {/* gradient from your brand blues -> copper */}
        <linearGradient id="railGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6FB5E8" />
          <stop offset="100%" stopColor="#B66A3D" />
        </linearGradient>
        {/* faint inner glow */}
        <filter id="soft" x="-10%" y="-200%" width="120%" height="500%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.9" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* tube outline (ultra thin rounded capsule) */}
      <rect
        x="36"
        y="10"
        width="928"
        height="4"
        rx="2"
        fill="rgba(255,255,255,0.04)"
        stroke="url(#railGrad)"
        strokeWidth="0.75"
        filter="url(#soft)"
      />

      {/* inner rails (two hairlines) */}
      <line
        x1="40"
        x2="964"
        y1="11.25"
        y2="11.25"
        stroke="url(#railGrad)"
        strokeWidth="0.6"
        opacity="0.7"
      />
      <line
        x1="40"
        x2="964"
        y1="12.75"
        y2="12.75"
        stroke="url(#railGrad)"
        strokeWidth="0.6"
        opacity="0.35"
      />

      {/* gentle shimmer (optional, super subtle) */}
      <line
        x1="40"
        x2="964"
        y1="12"
        y2="12"
        stroke="url(#railGrad)"
        strokeWidth="0.8"
        strokeDasharray="60 940"
        opacity="0.5"
      >
        <animate
          attributeName="stroke-dashoffset"
          from="0"
          to="-1000"
          dur="12s"
          repeatCount="indefinite"
        />
      </line>
    </svg>
  );
}
