export default  function LightSvg({className}: {className?: string}) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="136" height="126" viewBox="0 0 136 126" fill="none" className={className}>
      <g filter="url(#filter0_f_2197_29209)">
        <path d="M11 126H106L78.1667 30H38.8333L11 126Z" fill="url(#paint0_linear_2197_29209)"/>
      </g>
      <defs>
        <filter id="filter0_f_2197_29209" x="-19" y="0" width="155" height="156" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
          <feFlood flood-opacity="0" result="BackgroundImageFix"/>
          <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
          <feGaussianBlur stdDeviation="0.5" result="effect1_foregroundBlur_2197_29209"/>
        </filter>
        <linearGradient id="paint0_linear_2197_29209" x1="58.5" y1="126" x2="58.5" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00D492" stop-opacity="0"/>
          <stop offset="1" stopColor="#00D492" stop-opacity="0.4"/>
        </linearGradient>
      </defs>
    </svg>
  );
  
}