// components/layout/Footer.tsx
import React from "react";
import { Link } from 'react-router'; // swap to your logo

import LOGO from "@/assets/images/logo.png";

type Item = { label: string; href: string; external?: boolean };
type Group = { title: string; items: Item[] };

const GROUPS: Group[] = [
  {
    title: "SURVEY",
    items: [
      { label: "Crypto Survey", href: "/surveys/crypto" },
      { label: "Memecoin Survey", href: "/surveys/memecoin" },
      { label: "AI Survey", href: "/surveys/ai" },
      { label: "DePIN Survey", href: "/surveys/depin" },
      { label: "Trading Survey", href: "/surveys/trading" },
    ],
  },
  {
    title: "QUIZ",
    items: [
      { label: "Crypto Quiz", href: "/quizzes/crypto" },
      { label: "Memecoin Quiz", href: "/quizzes/memecoin" },
      { label: "AI Quiz", href: "/quizzes/ai" },
      { label: "DePIN Quiz", href: "/quizzes/depin" },
      { label: "Trading Quiz", href: "/quizzes/trading" },
    ],
  },
  {
    title: "COMMUNITY",
    items: [
      { label: "Discord", href: "https://discord.gg/...", external: true },
      { label: "Youtube", href: "https://youtube.com/...", external: true },
      { label: "X (Twitter)", href: "https://x.com/...", external: true },
      { label: "Telegram", href: "https://t.me/...", external: true },
    ],
  },
  {
    title: "ABOUT",
    items: [
      { label: "$INS Token", href: "/token" },
      { label: "Documentation", href: "/docs" },
    ],
  },
];

function ExtLink({
                   href,
                   children,
                   className,
                 }: React.PropsWithChildren<{ href: string; className?: string }>) {
  const isExternal = /^https?:\/\//.test(href);
  return isExternal ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {children}
    </a>
  ) : (
    <Link to={href} className={className}>
      {children}
    </Link>
  );
}

export default function Footer() {
  return (
    <footer className="bg-zinc-950 text-zinc-300 z-10 absolute w-full border-t border-zinc-800">
      {/* top grid */}
      <div className="mx-auto w-full max-w-6xl px-4 py-12 md:p-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 ">
          {GROUPS.map((g) => (
            <nav key={g.title} aria-labelledby={`footer-${g.title}`} className="p-4">
              <h3
                id={`footer-${g.title}`}
                className="mb-3 font-acromono text-sm uppercase tracking-wide text-white"
              >
                {g.title}
              </h3>
              <ul className="space-y-3">
                {g.items.map((it) => (
                  <li key={it.label}>
                    <ExtLink
                      href={it.href}
                      className="text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
                    >
                      {it.label}
                    </ExtLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
      
      <div className="border-t border-white/5" />
      
      {/* bottom bar */}
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 md:flex-row md:px-6">
        <div className="flex items-center gap-3">
          <img src={LOGO} alt="Insightly" className="h-5 w-auto" />
          <span className="text-white">Insightly</span>
        </div>
        
        <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-400">
          <span>© {new Date().getFullYear()} Insightly</span>
          <span className="select-none text-zinc-600">•</span>
          <ExtLink href="/terms" className="hover:text-zinc-200">
            Terms of Use
          </ExtLink>
          <span className="select-none text-zinc-600">•</span>
          <ExtLink href="/privacy" className="hover:text-zinc-200">
            Privacy Policy
          </ExtLink>
        </div>
      </div>
    </footer>
  );
}
