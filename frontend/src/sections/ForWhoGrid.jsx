import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { forWho } from '../mock';

const bgs = ['bg-white', 'bg-[#C6FF3D]', 'bg-white', 'bg-[#8FD3FF]', 'bg-white', 'bg-[#FF5B3A] text-white'];

export default function ForWhoGrid() {
  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-8 py-20">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
        <div>
          <p className="font-mono text-[12px] uppercase tracking-widest text-black/60">Built for humans, not job titles</p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-2 max-w-2xl">
            Whatever you do, RunThat helps.
          </h2>
        </div>
        <p className="font-body text-black/70 max-w-md">
          Click your role → see the good stuff waiting for you. In words a 10-year-old could grok.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {forWho.map((f, i) => (
          <Link
            to={f.href}
            key={f.who}
            className={`${bgs[i % bgs.length]} nb-border-thick nb-shadow-hover p-6 group`}
          >
            <div className="flex items-start justify-between">
              <span className="font-mono text-[11px] uppercase tracking-widest opacity-70">
                For {f.who}
              </span>
              <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform" />
            </div>
            <h3 className="font-display text-2xl font-extrabold mt-3 leading-tight">{f.what}</h3>
            <p className="mt-3 font-body text-[15px] opacity-85">{f.plain}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
