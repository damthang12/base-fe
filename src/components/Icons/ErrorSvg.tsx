export default function ErrorSvg({ className }: { className?: string }) {
  return (
    <svg
      width="110"
      height="128"
      viewBox="0 0 110 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M108.972 32.5742V95.4248L54.9854 126.843L1 95.4248V32.5742L54.9854 1.15625L108.972 32.5742Z"
        fill="url(#paint0_radial_2416_7458)"
        stroke="#FF2056"
        strokeWidth="2"
      />
      <path
        d="M54.9996 60.7018L66.5492 49.1523L69.849 52.4522L58.2994 64.0016L69.849 75.5509L66.5492 78.8507L54.9996 67.3014L43.4502 78.8507L40.1504 75.5509L51.6998 64.0016L40.1504 52.4522L43.4502 49.1523L54.9996 60.7018Z"
        fill="#FF2056"
      />
      <defs>
        <radialGradient
          id="paint0_radial_2416_7458"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(54.9859 64) rotate(90) scale(64)"
        >
          <stop stopColor="#4D0218" />
          <stop offset="1" stopColor="#09090B" />
        </radialGradient>
      </defs>
    </svg>
  );
}
