import React from 'react';
import * as Icons from 'lucide-react';
import { featureGrid } from '../mock';

export default function FeatureGrid() {
  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-8 py-24">
      <div className="mb-10">
        <p className="font-mono text-[12px] uppercase tracking-widest text-black/60">Everything in one box</p>
        <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-2 max-w-2xl">
          Small features, big grins.
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {featureGrid.map((f, i) => {
          const Icon = Icons[f.icon] || Icons.Sparkles;
          const accent = i % 4 === 0 ? 'bg-[#C6FF3D]' : i % 4 === 1 ? 'bg-white' : i % 4 === 2 ? 'bg-[#FF5B3A] text-white' : 'bg-[#8FD3FF]';
          return (
            <div key={f.title} className={`${accent} nb-border-thick nb-shadow-hover p-6`}>
              <div className="w-11 h-11 grid place-items-center bg-black text-[#C6FF3D] nb-border">
                <Icon className="w-5 h-5" strokeWidth={2.5} />
              </div>
              <h3 className="font-display text-xl font-extrabold mt-4">{f.title}</h3>
              <p className="mt-2 font-body text-[14px] opacity-85 leading-relaxed">{f.body}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
