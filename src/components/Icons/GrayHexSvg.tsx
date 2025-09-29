
export default function GrayHexSvg({className}: {className?: string}) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="56" viewBox="0 0 56 64" fill="none" className={className}>
      <path d="M54.9933 16.2881V47.7109L27.9992 63.4209L1.00702 47.7109V16.2881L27.9992 0.578125L54.9933 16.2881Z" fill="url(#paint0_radial_2197_27038)" stroke="#27272A"/>
      <circle cx="27.9997" cy="31.9997" r="15.9137" fill="#27272A"/>
      <path d="M35.8577 29.2618L33.3711 26.6094L27.1549 33.2402L23.4251 29.2618L20.9385 31.9141L27.1549 38.5447L35.8577 29.2618Z" fill="#71717B"/>
      <defs>
        <radialGradient id="paint0_radial_2197_27038" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(28 32) rotate(90) scale(32)">
          <stop stopColor="#27272A"/>
          <stop offset="1" stopColor="#09090B"/>
        </radialGradient>
      </defs>
    </svg>
  );
}