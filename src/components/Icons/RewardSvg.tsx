export default function RewardSvg({ className }: { className?: string }) {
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
        d="M108.985 32.5742V95.4248L54.999 126.843L1.01367 95.4248V32.5742L54.999 1.15625L108.985 32.5742Z"
        fill="url(#paint0_radial_2416_7821)"
        stroke="#EFB100"
        strokeWidth="2"
      />
      <path
        d="M36.333 40.667H73.6663V51.0735L58.5851 64.0003L73.6663 76.9272V87.3337H36.333V76.9272L51.4143 64.0003L36.333 51.0735V40.667ZM65.0253 52.3337L68.9997 48.9272V45.3337H40.9997V48.9272L44.9739 52.3337H65.0253ZM54.9997 67.0736L40.9997 79.0734V82.667H43.333L54.9997 75.667L66.6663 82.667H68.9997V79.0734L54.9997 67.0736Z"
        fill="#EFB100"
      />
      <defs>
        <radialGradient
          id="paint0_radial_2416_7821"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(54.9996 64) rotate(90) scale(64)"
        >
          <stop stopColor="#432004" />
          <stop offset="1" stopColor="#09090B" />
        </radialGradient>
      </defs>
    </svg>
  );
}
