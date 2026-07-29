import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { caseStudies as fbCS, testimonials as fbT, logos } from '../mock';
import { fetchCaseStudies, fetchTestimonials } from '../api';
import { useLead } from '../components/LeadProvider';

const colorMap = {
  lime: 'bg-[#C6FF3D]',
  coral: 'bg-[#FF5B3A] text-white',
  sky: 'bg-[#8FD3FF]',
};

export default function Customers() {
  const { openLead } = useLead();
  const [cases, setCases] = useState(fbCS);
  const [testis, setTestis] = useState(fbT);

  useEffect(() => {
    fetchCaseStudies().then((d) => d?.length && setCases(d)).catch(() => {});
    fetchTestimonials().then((d) => d?.length && setTestis(d)).catch(() => {});
  }, []);

  return (
    <main>
      <section className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-8">
        <p className="font-mono text-[12px] uppercase tracking-widest text-black/60">Customers</p>
        <h1 className="font-display text-5xl md:text-7xl font-extrabold mt-2 leading-[0.95] max-w-4xl">
          Apps that <span className="bg-[#C6FF3D] px-2">actually shipped</span>.
        </h1>
        <p className="mt-5 font-body text-[17px] text-black/75 max-w-2xl">
          Real teams. Real numbers. Real "holy-cow-we-launched" moments. Here's what happens when you stop babysitting receipts.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-8">
        <div className="grid md:grid-cols-2 gap-5">
          {cases.slice(0, 2).map((c) => (
            <article key={c.company} className={`${colorMap[c.color]} nb-border-thick nb-shadow-hover p-8 md:p-10`}>
              <span className="font-mono text-[11px] uppercase tracking-widest opacity-80">Featured story</span>
              <p className="font-display font-extrabold text-6xl md:text-8xl leading-none mt-6">{c.metric}</p>
              <p className="font-mono text-[12px] uppercase mt-2">{c.label}</p>
              <p className="mt-6 font-display text-2xl font-bold">{c.company}</p>
              <p className="mt-2 font-body text-[15px] opacity-90 max-w-md">{c.blurb}</p>
              <Link to="#" className="mt-6 inline-flex items-center gap-1 font-display font-bold">
                Read the story <ArrowUpRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
        <h2 className="font-display text-3xl md:text-4xl font-extrabold mb-6">More wins</h2>
        <div className="grid md:grid-cols-3 gap-5">
          {cases.slice(2).map((c) => (
            <article key={c.company} className="bg-white nb-border-thick nb-shadow-hover p-6">
              <span className="font-mono text-[11px] uppercase tracking-widest text-black/60">{c.company}</span>
              <div className={`mt-4 ${colorMap[c.color]} nb-border p-4 inline-block`}>
                <p className="font-display text-4xl font-extrabold leading-none">{c.metric}</p>
                <p className="font-mono text-[11px] uppercase mt-1">{c.label}</p>
              </div>
              <p className="mt-4 font-body text-[15px] text-black/80">{c.blurb}</p>
              <Link to="#" className="mt-5 inline-flex items-center gap-1 font-display font-bold link-sweep">
                Read more <ArrowUpRight className="w-4 h-4" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
        <p className="font-mono text-[12px] uppercase tracking-widest text-black/60 mb-6">A few of the 140K+ apps</p>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-0 nb-border-thick bg-white">
          {logos.map((l, i) => (
            <div key={l} className={`p-6 text-center font-display text-xl font-extrabold text-black/70 border-black ${(i + 1) % 3 !== 0 ? 'border-r-2' : ''} md:border-r-2 ${i < logos.length - 3 ? 'border-b-2' : ''}`}>
              {l}
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-5">
          {testis.slice(0, 4).map((t, i) => (
            <div key={t.name} className={`${i % 2 ? 'bg-[#C6FF3D]' : 'bg-white'} nb-border-thick nb-shadow p-8`}>
              <p className="font-display text-2xl font-bold leading-snug">“{t.quote}”</p>
              <div className="mt-6 pt-4 border-t-2 border-black/20 flex items-center justify-between">
                <div>
                  <p className="font-body font-bold text-[14px]">{t.name}</p>
                  <p className="font-mono text-[11px] opacity-70">{t.role}</p>
                </div>
                <span className="font-display font-extrabold text-xl">{t.logo}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
        <div className="bg-black text-white nb-border-thick nb-shadow-lg p-8 md:p-16">
          <h2 className="font-display text-4xl md:text-5xl font-extrabold max-w-3xl">
            Your app deserves a story like these.
          </h2>
          <div className="mt-8 flex gap-3">
            <button onClick={() => openLead({ source: 'customers-cta' })} className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C6FF3D] text-black nb-border-thick font-display font-bold">
              Start free <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
