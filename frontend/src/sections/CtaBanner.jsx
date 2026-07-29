import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useLead } from '../components/LeadProvider';

export default function CtaBanner() {
  const { openLead } = useLead();
  return (
    <section className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
      <div className="relative bg-[#C6FF3D] nb-border-thick nb-shadow-lg p-8 md:p-16 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
        <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-[#FF5B3A] nb-border-thick rotate-12 hidden md:block" />
        <div className="absolute -top-4 right-24 w-16 h-16 rounded-full bg-white nb-border-thick hidden md:block" />

        <div className="relative max-w-3xl">
          <p className="font-mono text-[12px] uppercase tracking-widest">Ready?</p>
          <h2 className="font-display text-4xl md:text-6xl font-extrabold mt-2 leading-[1]">
            Ship a paywall by lunch.
          </h2>
          <p className="mt-4 font-body text-[17px] max-w-xl">
            Start free, we take 3%. Pay $4.99/mo when you're ready and we drop it to 1%. No credit card upfront.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => openLead({ source: 'cta-banner' })} className="group inline-flex items-center gap-2 px-6 py-3.5 bg-black text-white nb-border-thick nb-shadow-hover font-display font-bold text-[16px]">
              Start free
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button onClick={() => openLead({ source: 'cta-banner', variant: 'contact', title: 'Talk to a human' })} className="px-5 py-3.5 bg-white nb-border-thick nb-shadow-hover font-body font-semibold text-[15px]">
              Talk to a human
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
