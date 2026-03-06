"use client";

export default function ContourPattern({
  className = "",
  opacity = 0.15,
}: {
  className?: string;
  opacity?: number;
}) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <svg
        className="absolute inset-0 w-full h-full contour-pattern"
        xmlns="http://www.w3.org/2000/svg"
        style={{ opacity }}
      >
        <defs>
          <pattern
            id="contour-lines"
            x="0"
            y="0"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            {/* Concentric ellipses to simulate topographic contour lines */}
            <ellipse cx="60" cy="60" rx="55" ry="40" fill="none" stroke="white" strokeWidth="0.6"/>
            <ellipse cx="60" cy="60" rx="45" ry="32" fill="none" stroke="white" strokeWidth="0.6"/>
            <ellipse cx="60" cy="60" rx="35" ry="24" fill="none" stroke="white" strokeWidth="0.6"/>
            <ellipse cx="60" cy="60" rx="25" ry="17" fill="none" stroke="white" strokeWidth="0.6"/>
            <ellipse cx="60" cy="60" rx="16" ry="10" fill="none" stroke="white" strokeWidth="0.6"/>
            <ellipse cx="60" cy="60" rx="8"  ry="5"  fill="none" stroke="white" strokeWidth="0.6"/>
          </pattern>
          <pattern
            id="contour-lines-offset"
            x="60"
            y="60"
            width="120"
            height="120"
            patternUnits="userSpaceOnUse"
          >
            <ellipse cx="60" cy="60" rx="55" ry="38" fill="none" stroke="white" strokeWidth="0.4"/>
            <ellipse cx="60" cy="60" rx="42" ry="28" fill="none" stroke="white" strokeWidth="0.4"/>
            <ellipse cx="60" cy="60" rx="30" ry="20" fill="none" stroke="white" strokeWidth="0.4"/>
            <ellipse cx="60" cy="60" rx="18" ry="12" fill="none" stroke="white" strokeWidth="0.4"/>
          </pattern>
        </defs>
        <rect width="200%" height="200%" fill="url(#contour-lines)" />
        <rect width="200%" height="200%" fill="url(#contour-lines-offset)" />
      </svg>
    </div>
  );
}
