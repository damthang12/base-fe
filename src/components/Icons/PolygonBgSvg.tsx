export default function PolygonBgSvg({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="110"
      height="128"
      viewBox="0 0 110 128"
      fill="none"
      className={className}
    >
      <path
        d="M109.485 32.2871V95.7119L54.999 127.421L0.513672 95.7109V32.2881L54.999 0.578125L109.485 32.2871Z"
        fill="url(#paint0_radial_2497_2170)"
        stroke="#27272A"
      />
      <defs>
        <radialGradient
          id="paint0_radial_2497_2170"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(54.9996 64) rotate(90) scale(64)"
        >
          <stop stopColor="#27272A" />
          <stop offset="1" stopColor="#09090B" />
        </radialGradient>
      </defs>
    </svg>
  );
}
