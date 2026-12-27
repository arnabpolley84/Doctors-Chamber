interface BrandMarkProps {
  className?: string;
  inverted?: boolean;
}

export function BrandMark({ className = 'w-8 h-8', inverted = false }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="4"
        fill={inverted ? 'rgba(255,255,255,0.1)' : '#0073E6'}
        stroke={inverted ? 'rgba(255,255,255,0.35)' : '#0073E6'}
        strokeWidth="1.25"
      />
      <path
        d="M18 9.5V26.5M9.5 18H26.5"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="square"
      />
      <circle
        cx="18"
        cy="18"
        r="11.5"
        stroke={inverted ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.28)'}
        strokeWidth="0.9"
      />
    </svg>
  );
}
