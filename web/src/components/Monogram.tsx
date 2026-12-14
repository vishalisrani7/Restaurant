interface MonogramProps {
  size?: number;
  variant?: 'default' | 'inverted';
  className?: string;
}

export function Monogram({ size = 28, variant = 'default', className = '' }: MonogramProps) {
  const strokeRect = variant === 'inverted' ? '#F2C078' : '#174A45';
  const strokeA = variant === 'inverted' ? '#FFFFFF' : '#302E2B';
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect x="1" y="1" width="30" height="30" rx="4" stroke={strokeRect} strokeWidth="1.25" />
      <path
        d="M10 23L16 9L22 23"
        stroke={strokeA}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M12.2 18.5H19.8" stroke="#E76F51" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
