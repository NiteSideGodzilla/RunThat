import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Zap, Globe2, ShieldCheck, LineChart, Wand2, PlugZap, RefreshCcw, Users } from 'lucide-react';
import BigFeatures from '../sections/BigFeatures';
import FeatureGrid from '../sections/FeatureGrid';
import CtaBanner from '../sections/CtaBanner';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '../components/ui/tabs';
import { useLead } from '../components/LeadProvider';

const platforms = [
  { name: 'iOS', code: `import RunThat\n\nRunThat.configure(apiKey: "rt_live_...")\nRunThat.showPaywall(id: "pro")` },
  { name: 'Android', code: `RunThat.configure(this, "rt_live_...")\nRunThat.showPaywall("pro")` },
  { name: 'React Native', code: `import { RunThat } from '@runthat/react-native';\nRunThat.configure({ apiKey: 'rt_live_...' });\nRunThat.showPaywall('pro');` },
  { name: 'Flutter', code: `await RunThat.configure(apiKey: 'rt_live_...');\nawait RunThat.showPaywall('pro');` },
  { name: 'Web', code: `import { RunThat } from '@runthat/web';\nRunThat.configure({ apiKey: 'rt_live_...' });\nRunThat.showPaywall('pro');` },
];

export default function Product() {
  const { openLead } = useLead();
  return (
    <main>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-8 relative">
        <p className="font-mono text-[12px] uppercase tracking-widest text-black/60">Product</p>
        <h1 className="font-display text-5xl md:text-7xl font-extrabold mt-2 leading-[0.95] max-w-4xl">
          One SDK. Every store. <span className="bg-[#C6FF3D] px-2">Zero headache</span>.
        </h1>
        <p className="mt-5 font-body text-[17px] text-black/75 max-w-2xl">
          RunThat is your subscription backend, paywall builder, and analytics tool — all in one. Wire it up once, ship anywhere.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={() => openLead({ source: 'product-hero' })} className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#C6FF3D] nb-border-thick nb-shadow-hover font-display font-bold">
            Start free <ArrowRight className="w-4 h-4" />
          </button>
          <Link to="/pricing" className="px-5 py-3.5 bg-white nb-border-thick nb-shadow-hover font-display font-semibold">
            See pricing
          </Link>
        </div>
      </section>

      {/* Platform tabs with code */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-12">
        <div className="bg-white nb-border-thick nb-shadow-lg p-6 md:p-10">
          <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
            <div>
              <p className="font-mono text-[12px] uppercase tracking-widest text-black/60">Try it</p>
              <h2 className="font-display text-3xl md:text-4xl font-extrabold mt-1">4 lines to a paywall.</h2>
            </div>
            <span className="font-mono text-[12px] px-2 py-1 bg-[#C6FF3D] nb-border">Copy · paste · done</span>
          </div>

          <Tabs defaultValue="iOS" className="w-full">
            <TabsList className="bg-transparent p-0 border-b-2 border-black rounded-none h-auto flex flex-wrap gap-0 justify-start">
              {platforms.map((p) => (
                <TabsTrigger
                  key={p.name}
                  value={p.name}
                  className="rounded-none nb-border border-b-0 -mb-[2px] data-[state=active]:bg-black data-[state=active]:text-white bg-[#F5F0E6] px-4 py-2 font-mono text-[13px]"
                >
                  {p.name}
                </TabsTrigger>
              ))}
            </TabsList>
            {platforms.map((p) => (
              <TabsContent key={p.name} value={p.name} className="mt-4">
                <pre className="bg-[#0A0A0A] text-[#C6FF3D] font-mono text-[13px] p-6 leading-relaxed overflow-auto nb-border">
{p.code}
                </pre>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </section>

      <BigFeatures />

      {/* Paywall showcase */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-widest text-black/60">Paywalls</p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-2 leading-tight">
              A paywall that <span className="bg-[#C6FF3D] px-1">converts</span>.<br />Without shipping an update.
            </h2>
            <p className="mt-4 font-body text-[16px] text-black/75">
              Pick a template. Tweak the words. Change the color. Publish. Your paywall updates on every phone in the world in about 30 seconds.
            </p>
            <ul className="mt-6 space-y-2">
              {['15+ pre-made templates', 'Visual editor — no code', 'Target by country, cohort, plan', 'Instant rollback if things break'].map((f) => (
                <li key={f} className="flex items-center gap-2 font-body text-[15px]">
                  <span className="w-5 h-5 grid place-items-center bg-black text-[#C6FF3D]"><Check className="w-3 h-3" strokeWidth={4} /></span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Phone mock */}
          <div className="relative flex justify-center">
            <div className="w-[280px] bg-[#0A0A0A] nb-border-thick nb-shadow-lg rounded-[42px] p-3">
              <div className="bg-[#F5F0E6] rounded-[32px] p-6 h-[540px] flex flex-col">
                <div className="w-16 h-1.5 bg-black/40 mx-auto rounded-full mb-6" />
                <p className="font-mono text-[11px] uppercase tracking-widest">Runna Pro</p>
                <h4 className="font-display text-3xl font-extrabold mt-2 leading-tight">Run further.<br />Pay less.</h4>
                <div className="mt-6 space-y-3">
                  <div className="bg-[#C6FF3D] nb-border p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-mono text-[10px] uppercase">Annual — Save 40%</p>
                        <p className="font-display font-extrabold text-xl">$59.99/yr</p>
                      </div>
                      <span className="w-6 h-6 bg-black rounded-full grid place-items-center">
                        <Check className="w-3 h-3 text-[#C6FF3D]" strokeWidth={4} />
                      </span>
                    </div>
                  </div>
                  <div className="bg-white nb-border p-3">
                    <p className="font-mono text-[10px] uppercase">Monthly</p>
                    <p className="font-display font-bold text-xl">$9.99/mo</p>
                  </div>
                </div>
                <div className="mt-auto">
                  <button className="w-full py-3 bg-black text-white font-display font-bold nb-border">Start free trial</button>
                  <p className="mt-2 text-center font-mono text-[10px] opacity-60">7 days free • cancel anytime</p>
                </div>
              </div>
            </div>
            <div className="absolute -right-2 top-8 bg-[#FF5B3A] text-white nb-border-thick nb-shadow px-3 py-2 rotate-6 hidden md:block">
              <p className="font-mono text-[11px] uppercase">Live edit</p>
              <p className="font-display font-extrabold text-lg leading-none">Ship in 30s</p>
            </div>
          </div>
        </div>
      </section>

      <FeatureGrid />

      {/* Integrations wall */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
        <div className="flex items-end justify-between flex-wrap gap-3 mb-6">
          <div>
            <p className="font-mono text-[12px] uppercase tracking-widest text-black/60">Integrations</p>
            <h2 className="font-display text-4xl md:text-5xl font-extrabold mt-2">Plugs into everything.</h2>
          </div>
          <p className="font-mono text-[13px] text-black/60">80+ tools · zero glue code</p>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-0 nb-border-thick bg-white overflow-hidden">
          {['Braze', 'Segment', 'Amplitude', 'Mixpanel', 'Slack', 'HubSpot',
            'Snowflake', 'BigQuery', 'Zapier', 'Airtable', 'Iterable', 'AppsFlyer'].map((n, i) => (
            <div key={n} className={`p-6 text-center font-display text-lg font-extrabold text-black/75 border-black ${i % 6 !== 5 ? 'border-r-2' : ''} ${i < 6 ? 'border-b-2' : ''} hover:bg-[#C6FF3D] transition-colors`}>
              {n}
            </div>
          ))}
        </div>
      </section>

      <CtaBanner />
    </main>
  );
}
