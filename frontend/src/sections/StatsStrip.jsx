import React from 'react';
import { stats } from '../mock';

export default function StatsStrip() {
  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((s, i) => {
          const bg = ['bg-[#C6FF3D]', 'bg-white', 'bg-[#FF5B3A] text-white', 'bg-[#8FD3FF]'][i % 4];
          return (
            <div key={s.label} className={`${bg} nb-border-thick nb-shadow p-6`}>
              <p className="font-display text-4xl md:text-5xl font-extrabold leading-none">{s.value}</p>
              <p className="mt-3 font-mono text-[12px] uppercase tracking-wider opacity-80">{s.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
