import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { caseStudies as fallback } from '../mock';
import { fetchCaseStudies } from '../api';

const colorMap = {
  lime: 'bg-[#C6FF3D]',
  coral: 'bg-[#FF5B3A] text-white',
  sky: 'bg-[#8FD3FF]',
};

export default function CaseStudyGrid() {
  const [items, setItems] = useState(fallback);

  useEffect(() => {
    fetchCaseStudies().then((d) => { if (d?.length) setItems(d); }).catch(() => {});
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-8 py-24">
      <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
        <div>
          <p className="font-mono text-[12px] uppercase tracking-widest text-black/60">Real apps, real numbers</p>
          <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-2">Wins that shipped.</h2>
        </div>
        <Link to="/customers" className="font-display font-bold link-sweep inline-flex items-center gap-1">
          See all stories <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {items.map((c) => (
          <article key={c.company} className="bg-white nb-border-thick nb-shadow-hover p-6 flex flex-col">
            <span className="font-mono text-[11px] uppercase tracking-widest text-black/60">{c.company}</span>
            <div className={`mt-4 ${colorMap[c.color] || 'bg-[#C6FF3D]'} nb-border p-4 inline-block self-start`}>
              <p className="font-display text-4xl font-extrabold leading-none">{c.metric}</p>
              <p className="font-mono text-[11px] uppercase mt-1">{c.label}</p>
            </div>
            <p className="mt-4 font-body text-[15px] text-black/80">{c.blurb}</p>
            <Link to="/customers" className="mt-5 inline-flex items-center gap-1 font-display font-bold link-sweep">
              Read the story <ArrowUpRight className="w-4 h-4" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
