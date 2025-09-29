import PolygonBgSvg from '../Icons/PolygonBgSvg';

import BG from '@/assets/images/bg-loading.png';
import LogoSvg from '@/components/Icons/LogoSvg';

export default function Loading() {
  return (
    <div className="relative flex min-h-svh w-full items-center justify-center overflow-hidden bg-zinc-950 text-white">
      <img
        src={BG}
        alt="background"
        className="pointer-events-none absolute inset-0 top-[35%] h-full max-h-[203px] w-full object-cover select-none md:top-[20%] md:max-h-[576px] lg:top-[30%] xl:top-[0%] xl:max-h-full"
      />

      <div className="z-10 flex flex-col items-center gap-3">
        <div className="relative flex items-center justify-center">
          <PolygonBgSvg className="h-[96px] w-[82px] lg:h-[128px] lg:w-[110px]" />
          <LogoSvg className="absolute h-10 w-10 lg:h-[64px] lg:w-[64px]" />
        </div>
        <div className="text-sm text-zinc-300">Loading</div>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(transparent,_transparent_40%,_rgba(0,0,0,0.6))]" />
    </div>
  );
}
