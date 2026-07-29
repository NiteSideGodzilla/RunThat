import React from 'react';
import { logos } from '../mock';

export default function LogoMarquee() {
  const doubled = [...logos, ...logos];
  return (
    <section className="border-y-2 border-black bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-6 flex items-center gap-8">
        <p className="shrink-0 font-mono text-[12px] uppercase tracking-wider text-black/60 hidden md:block">
          Trusted by 140K+ apps
        </p>
        <div className="relative overflow-hidden flex-1">
          <div className="marquee-track flex items-center gap-12 whitespace-nowrap">
            {doubled.map((l, i) => (
              <span key={i} className="font-display text-2xl font-extrabold text-black/70 hover:text-black transition-colors">
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
