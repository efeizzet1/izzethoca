interface IzzetHocaLogoProps {
  className?: string;
  svgClassName?: string;
}

export function IzzetHocaLogo({ className = '', svgClassName = 'h-9 sm:h-10' }: IzzetHocaLogoProps) {
  return (
    <span className={`inline-flex items-center select-none ${className}`} aria-label="İzzet Hoca">
      <svg
        viewBox="0 0 156 42"
        className={`${svgClassName} w-auto overflow-visible`}
        role="img"
        aria-label="İzzet Hoca logo"
      >
        <defs>
          <linearGradient id="ihTextGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#144A56" />
            <stop offset="100%" stopColor="#235F6C" />
          </linearGradient>
        </defs>

        <text
          x="2"
          y="30"
          fontFamily="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
          fontSize="26"
          fontWeight="800"
          letterSpacing="-0.5"
          fill="url(#ihTextGrad)"
        >
          İzzet
          <tspan dx="6" fontWeight="600" fill="#46707A">
            Hoca
          </tspan>
        </text>
      </svg>
    </span>
  );
}
