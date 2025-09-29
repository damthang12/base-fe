export default function BorderGradientSvg({className}: {className?: string}) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="480" height="144" viewBox="0 0 480 144" fill="none" className={className}>
      <mask id="path-1-inside-1_2397_648" fill="white">
        <path d="M480 144H0V8.4707L12 0H480V144Z"/>
      </mask>
      <path d="M480 144H0V8.4707L12 0H480V144Z" fill="#09090B"/>
      <path d="M480 144V145H481V144H480ZM0 144H-1V145H0V144ZM0 8.4707L-0.576688 7.65374L-1 7.95255V8.4707H0ZM12 0V-1H11.6826L11.4233 -0.816964L12 0ZM480 0H481V-1H480V0ZM480 144V143H0V144V145H480V144ZM0 144H1V8.4707H0H-1V144H0ZM0 8.4707L0.576688 9.28767L12.5767 0.816964L12 0L11.4233 -0.816964L-0.576688 7.65374L0 8.4707ZM12 0V1H480V0V-1H12V0ZM480 0H479V144H480H481V0H480Z" fill="url(#paint0_linear_2397_648)" mask="url(#path-1-inside-1_2397_648)"/>
      <defs>
        <linearGradient id="paint0_linear_2397_648" x1="480" y1="58.2353" x2="0" y2="58.2353" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF6900"/>
          <stop offset="0.514423" stopColor="#CEFAFE"/>
          <stop offset="1" stopColor="#8E51FF"/>
        </linearGradient>
      </defs>
    </svg>
  );
}
