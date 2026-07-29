import React from 'react';
import { ArrowRight, Sparkles, PlayCircle } from 'lucide-react';
import { brand } from '../mock';
import { useLead } from '../components/LeadProvider';

export default function Hero() {
  const { openLead } = useLead();
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-70 pointer-events-none" />
      {/* decorative shapes */}
      <div className="absolute -top-10 right-10 w-28 h-28 bg-[#C6FF3D] nb-border nb-shadow rotate-12 hidden md:block" />
      <div className="absolute top-40 -right-6 w-16 h-16 rounded-full bg-[#FF5B3A] nb-border nb-shadow-sm float-y hidden md:block" />
      <div className="absolute bottom-10 left-6 w-20 h-20 bg-[#8FD3FF] nb-border nb-shadow-sm rotate-[-8deg] hidden md:block" />

      <div className="relative max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white nb-border nb-shadow-sm mb-6">
          <Sparkles className="w-4 h-4" />
          <span className="font-mono text-[12px] uppercase tracking-wider">New · Web paywalls are live</span>
        </div>

        <h1 className="font-display text-[44px] sm:text-6xl lg:text-7xl xl:text-[88px] font-extrabold leading-[0.95] max-w-5xl">
          Money stuff for your app.
          <br />
          <span className="inline-block relative">
            <span className="relative z-10">Made stupid simple.</span>
            <span className="absolute -bottom-1 left-0 h-3 md:h-5 w-full bg-[#C6FF3D] -z-0" />
          </span>
        </h1>

        <p className="mt-6 max-w-2xl font-body text-[17px] md:text-[19px] text-black/75 leading-relaxed">
          {brand.subtag}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button onClick={() => openLead({ source: 'hero', plan: 'starter' })} className="group inline-flex items-center gap-2 px-6 py-3.5 bg-[#C6FF3D] nb-border-thick nb-shadow-hover font-display font-bold text-[16px]">
            Start free
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="inline-flex items-center gap-2 px-5 py-3.5 bg-white nb-border nb-shadow-hover font-body font-semibold text-[15px]">
            <PlayCircle className="w-5 h-5" />
            Watch the 90-sec demo
          </button>
          <span className="font-mono text-[12px] text-black/60">Free plan. Or $4.99/mo to drop fees to 1%.</span>
        </div>

        {/* dashboard mock */}
        <div className="mt-14 md:mt-20 relative">
          <div className="bg-white nb-border-thick nb-shadow-lg">
            <div className="flex items-center gap-2 px-4 py-3 border-b-2 border-black bg-[#F5F0E6]">
              <span className="w-3 h-3 rounded-full bg-[#FF5B3A] border border-black" />
              <span className="w-3 h-3 rounded-full bg-[#FFD23A] border border-black" />
              <span className="w-3 h-3 rounded-full bg-[#C6FF3D] border border-black" />
              <span className="ml-3 font-mono text-[12px]">app.runthat.dev / dashboard</span>
            </div>
            <div className="grid md:grid-cols-3 gap-0">
              {/* Column 1 */}
              <div className="p-6 border-b-2 md:border-b-0 md:border-r-2 border-black">
                <p className="font-mono text-[11px] uppercase text-black/60">MRR this month</p>
                <p className="font-display text-4xl font-extrabold mt-1">$184,203</p>
                <div className="inline-flex items-center gap-1 mt-2 px-2 py-0.5 bg-[#C6FF3D] nb-border text-[12px] font-mono">
                  ▲ +12.4%
                </div>
                <div className="mt-6 h-24 flex items-end gap-1.5">
                  {[30, 45, 38, 60, 55, 72, 68, 84, 76, 90, 88, 100].map((h, i) => (
                    <div key={i} className="flex-1 bg-black" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
              {/* Column 2 */}
              <div className="p-6 border-b-2 md:border-b-0 md:border-r-2 border-black">
                <p className="font-mono text-[11px] uppercase text-black/60">Active subscribers</p>
                <p className="font-display text-4xl font-extrabold mt-1">28,411</p>
                <p className="font-mono text-[12px] mt-2 text-black/70">+842 this week</p>
                <div className="mt-6 space-y-2">
                  {[
                    { name: 'Annual Pro', pct: 62, color: '#C6FF3D' },
                    { name: 'Monthly Pro', pct: 28, color: '#FF5B3A' },
                    { name: 'Family', pct: 10, color: '#8FD3FF' },
                  ].map((r) => (
                    <div key={r.name}>
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span>{r.name}</span><span>{r.pct}%</span>
                      </div>
                      <div className="h-2.5 border border-black bg-[#F5F0E6] mt-1">
                        <div className="h-full" style={{ width: `${r.pct}%`, background: r.color }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Column 3 */}
              <div className="p-6">
                <p className="font-mono text-[11px] uppercase text-black/60">Live paywall test</p>
                <p className="font-display text-xl font-bold mt-1">Q3 pricing experiment</p>
                <div className="mt-4 space-y-3">
                  {[
                    { name: 'Variant A — $9.99', conv: '4.2%', win: false },
                    { name: 'Variant B — $12.99', conv: '5.1%', win: true },
                    { name: 'Variant C — $14.99', conv: '3.8%', win: false },
                  ].map((v) => (
                    <div key={v.name} className={`flex items-center justify-between px-3 py-2 nb-border ${v.win ? 'bg-[#C6FF3D]' : 'bg-[#F5F0E6]'}`}>
                      <span className="font-mono text-[12px]">{v.name}</span>
                      <span className="font-mono text-[12px] font-bold">{v.conv} {v.win && '★'}</span>
                    </div>
                  ))}
                </div>
                <button className="mt-4 w-full px-3 py-2 bg-black text-white font-body text-[13px] font-semibold nb-border">
                  Ship variant B →
                </button>
              </div>
            </div>
          </div>
          {/* floating badge */}
          <div className="hidden md:flex absolute -right-4 -bottom-6 bg-[#FF5B3A] text-white nb-border-thick nb-shadow px-4 py-3 rotate-3">
            <p className="font-display font-extrabold text-lg leading-none">Live in prod</p>
          </div>
        </div>
      </div>
    </section>
  );
}
