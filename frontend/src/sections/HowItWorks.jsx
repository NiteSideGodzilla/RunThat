import React from 'react';

const steps = [
  { n: '01', title: 'Drop in the SDK', body: 'Paste 4 lines. iOS, Android, Web — same code. Grown-ups call this abstraction.', code: `import { RunThat } from '@runthat/sdk';
RunThat.configure({ apiKey: 'rt_live_...' });
RunThat.showPaywall('pro');` },
  { n: '02', title: 'Design your paywall', body: 'Drag a button. Change a color. Add a big number. Publish it. No app update needed.' },
  { n: '03', title: 'Watch the money', body: 'Live dashboard. Real MRR. Cohorts, churn, LTV — all sorted, no SQL.' },
];

export default function HowItWorks() {
  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
      <div className="mb-10">
        <p className="font-mono text-[12px] uppercase tracking-widest text-black/60">How this works</p>
        <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-2 max-w-2xl">
          Three steps. That's it.
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {steps.map((s, i) => (
          <div key={s.n} className="bg-white nb-border-thick nb-shadow-hover p-6 flex flex-col">
            <div className="flex items-center gap-3">
              <span className="font-display font-extrabold text-4xl">{s.n}</span>
              <span className="flex-1 h-1 bg-black" />
              <span className={`w-4 h-4 ${i === 0 ? 'bg-[#C6FF3D]' : i === 1 ? 'bg-[#FF5B3A]' : 'bg-[#8FD3FF]'} nb-border`} />
            </div>
            <h3 className="font-display text-2xl font-extrabold mt-4">{s.title}</h3>
            <p className="mt-3 font-body text-[15px] text-black/75 flex-1">{s.body}</p>
            {s.code && (
              <pre className="mt-5 bg-[#0A0A0A] text-[#C6FF3D] font-mono text-[12px] p-4 leading-relaxed overflow-auto nb-border">
{s.code}
              </pre>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
