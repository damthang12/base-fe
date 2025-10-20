import React from "react";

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
    <div className="relative flex min-h-screen w-full justify-center bg-white">
      <div className="flex min-h-screen w-full max-w-[1200px] flex-col items-center">
        <section className="relative z-10 flex w-full items-center px-4 py-12">
          <div className="text-black">
            <h1 className="mb-4 text-4xl font-bold">{title}</h1>
            <p className="text-lg">{description}</p>
          </div>
        </section>

        <section
          className={`z-10 h-full w-full border-t border-r border-l border-zinc-800 bg-white ${className}`}
        >
          {children}
        </section>
      </div>
    </div>
  );
}
