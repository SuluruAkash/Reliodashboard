export default function PaavamLogo({
  size = 32,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      width={size}
      height={size}
      className={className}
      aria-label="Paavam AI logo"
    >
      {/* Outer circle */}
      <circle cx="100" cy="100" r="72" fill="none" stroke="#f4671e" strokeWidth="10"/>

      {/* North arrow — bold orange */}
      <polygon points="100,28 116,97 100,80 84,97" fill="#f4671e"/>
      {/* South arrow — soft cream */}
      <polygon points="100,172 84,103 100,120 116,103" fill="#f4d0bb"/>
      {/* West arrow — soft cream */}
      <polygon points="28,100 97,84 80,100 97,116" fill="#f4d0bb"/>
      {/* East arrow — bold orange */}
      <polygon points="172,100 103,116 120,100 103,84" fill="#f4671e"/>

      {/* Center dot */}
      <circle cx="100" cy="100" r="8" fill="#f4671e"/>
      <circle cx="100" cy="100" r="4" fill="white"/>
    </svg>
  );
}
