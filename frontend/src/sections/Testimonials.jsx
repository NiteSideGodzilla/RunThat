import React, { useEffect, useState } from 'react';
import { Star, Quote } from 'lucide-react';
import { testimonials as fallback } from '../mock';
import { fetchTestimonials } from '../api';

const bgs = ['bg-[#C6FF3D]', 'bg-white', 'bg-[#8FD3FF]', 'bg-white', 'bg-[#FF5B3A] text-white', 'bg-white'];

export default function Testimonials() {
  const [items, setItems] = useState(fallback);

  useEffect(() => {
    fetchTestimonials().then((d) => { if (d?.length) setItems(d); }).catch(() => {});
  }, []);

  return (
    <section className="bg-[#F5F0E6] border-y-2 border-black">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-24">
        <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-widest text-black/60">People say nice things</p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-2">Loved by builders.</h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (<Star key={i} className="w-4 h-4 fill-black text-black" />))}
            </div>
            <p className="font-mono text-[13px]">4.8/5 on G2 · 4.7/5 on Capterra</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((t, i) => (
            <div key={t.name} className={`${bgs[i % bgs.length]} nb-border-thick nb-shadow p-6 relative`}>
              <Quote className="absolute top-4 right-4 w-8 h-8 opacity-30" />
              <p className="font-display text-[19px] font-semibold leading-snug">“{t.quote}”</p>
              <div className="mt-6 pt-4 border-t-2 border-black/20 flex items-center justify-between">
                <div>
                  <p className="font-body font-bold text-[14px]">{t.name}</p>
                  <p className="font-mono text-[11px] opacity-70">{t.role}</p>
                </div>
                <span className="font-display font-extrabold text-lg">{t.logo}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
