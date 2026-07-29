import React from 'react';
import { Check } from 'lucide-react';
import { bigFeatures } from '../mock';

export default function BigFeatures() {
  return (
    <section className="bg-[#0A0A0A] text-[#F5F0E6] border-y-2 border-black">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-24">
        <div className="max-w-3xl">
          <p className="font-mono text-[12px] uppercase tracking-widest text-[#C6FF3D]">The good stuff</p>
          <h2 className="font-display text-4xl md:text-6xl font-extrabold mt-2 leading-[1]">
            Four superpowers.<br />Zero yak-shaving.
          </h2>
        </div>

        <div className="mt-14 grid md:grid-cols-2 gap-6">
          {bigFeatures.map((f, i) => (
            <div key={f.title} className="bg-[#F5F0E6] text-black nb-border-thick p-7 nb-shadow-hover">
              <div className="flex items-center justify-between">
                <span className="inline-block px-2 py-1 bg-[#C6FF3D] nb-border font-mono text-[11px] uppercase">
                  {f.kicker}
                </span>
                <span className="font-mono text-[12px] opacity-50">0{i + 1} / 04</span>
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-extrabold mt-4 leading-tight">{f.title}</h3>
              <p className="mt-3 font-body text-[15px] text-black/75">{f.body}</p>
              <ul className="mt-5 space-y-2">
                {f.bullets.map((b) => (
                  <li key={b} className="flex items-center gap-2 font-body text-[14px]">
                    <span className="w-5 h-5 grid place-items-center bg-black text-[#C6FF3D]">
                      <Check className="w-3 h-3" strokeWidth={4} />
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
