import { motion } from 'framer-motion';

export default function ColoredHexSvg({className}: {className?: string}) {
  return (

  
  <svg xmlns="http://www.w3.org/2000/svg" width="48" height="56" viewBox="0 0 49 56" fill="none"
  className={className}>
    <path d="M47.7614 14.251V41.748L24.1422 55.4932L0.524048 41.748V14.251L24.1422 0.505859L47.7614 14.251Z" fill="url(#paint0_radial_2197_26825)" stroke="#009966" strokeWidth="0.875"/>
    <circle cx="24.1427" cy="27.9997" r="13.9245" fill="#009966"/>
    <motion.path
      d="M31.0184 25.6041L28.8427 23.2832L23.4035 29.0852L20.1399 25.6041L17.9642 27.9248L23.4035 33.7266L31.0184 25.6041Z" fill="white"
      initial={{ scale: 0, opacity: 0, rotate: -20, transformOrigin: "28px 32px" }}
      animate={{ scale: 1, opacity: 1, rotate: 0 }}
      transition={{ type: "spring", stiffness: 500, damping: 25 }}
    />
    <defs>
      <radialGradient id="paint0_radial_2197_26825" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(24.1429 28) rotate(90) scale(28 24.0563)">
        <stop stopColor="#09090B"/>
        <stop offset="1" stopColor="#002C22"/>
      </radialGradient>
    </defs>
  </svg>
  );
}
