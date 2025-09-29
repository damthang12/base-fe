import React from 'react';

import BG_IMG from '@/assets/images/bg-hero.png';

interface PageLayoutProps {
  title: string;
  description: string;
  children: React.ReactNode;
  className?: string;
}

export default function PageLayout({
  title,
  description,
  children,
  className,
}: Readonly<PageLayoutProps>) {
  return (
    <div className="relative flex min-h-screen w-full justify-center bg-zinc-950">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-0 z-0 mt-10 h-[60svh]"
      >
        {/* <video
          src="/videos/home-page-bg-video.mp4"
          className="h-full w-full object-cover"
          autoPlay
          loop
          muted
          playsInline
        /> */}
        <img src={BG_IMG} alt="bg" className="h-full w-full object-cover" />
        <div className="bg-gradient-3 absolute inset-0" />
      </div>
      <div className="flex min-h-screen w-full max-w-[1200px] flex-col items-center">
        <section className="relative z-10 flex w-full items-center px-4 py-12">
          <div className="text-white">
            <h1 className="mb-4 text-4xl font-bold">{title}</h1>
            <p className="text-lg">{description}</p>
          </div>
        </section>

        <section
          className={`z-10 h-full w-full border-t border-r border-l border-zinc-800 bg-zinc-950 ${className}`}
        >
          {children}
        </section>
      </div>
    </div>
  );
}
