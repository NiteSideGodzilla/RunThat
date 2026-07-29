import React, { useEffect, useState } from 'react';
import { Check, Zap, ArrowRight, Loader2 } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { useLead } from '../components/LeadProvider';
import { fetchPricing, fetchFaqs } from '../api';

export default function Pricing() {
  const { openLead } = useLead();
  const [tiers, setTiers] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([fetchPricing(), fetchFaqs()])
      .then(([p, f]) => { setTiers(p); setFaqs(f); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const onTierClick = (t) => {
    const key = t.name.toLowerCase();
    const isEnterprise = key === 'enterprise';
    const isPro = key === 'pro';
    openLead({
      source: `pricing-${key}`,
      plan: key,
      variant: isEnterprise ? 'contact' : 'lead',
      title: isEnterprise ? "Let's chat" : isPro ? 'Subscribe to Pro' : `Start ${t.name}`,
      subtitle: isEnterprise
        ? 'Tell us about your app. We reply within a day.'
        : isPro
          ? "You'll be charged $4.99/mo. We'll drop your fee from 3% to 1%. Cancel anytime."
          : 'Drop your email and we\u2019ll set you up.',
    });
  };

  return (
    <main>
      <section className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-8">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-white nb-border nb-shadow-sm">
          <Zap className="w-4 h-4" />
          <span className="font-mono text-[12px] uppercase tracking-wider">Pricing so simple your accountant naps</span>
        </span>
        <h1 className="font-display text-5xl md:text-7xl font-extrabold mt-6 leading-[0.95] max-w-4xl">
          Pay only when <span className="bg-[#C6FF3D] px-2">you get paid</span>.
        </h1>
        <p className="mt-5 font-body text-[17px] text-black/75 max-w-2xl">
          Start free with a small 3% fee on revenue you actually collect. Upgrade to Pro for $4.99/mo and we drop that fee to 1%. Simple.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-8">
        {loading ? (
          <div className="flex justify-center py-16"><Loader2 className="w-8 h-8 animate-spin" /></div>
        ) : (
          <div className="grid md:grid-cols-3 gap-5">
            {tiers.map((t) => (
              <div key={t.name} className={`nb-border-thick nb-shadow-hover p-7 flex flex-col ${t.highlight ? 'bg-[#C6FF3D]' : 'bg-white'}`}>
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-extrabold">{t.name}</h3>
                  {t.highlight && (<span className="font-mono text-[11px] px-2 py-1 bg-black text-white uppercase">Most loved</span>)}
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-5xl font-extrabold">{t.price}</span>
                  <span className="font-mono text-[13px] opacity-70">{t.tag}</span>
                </div>
                <p className="mt-3 font-body text-[15px] opacity-85">{t.plain}</p>
                <ul className="mt-6 space-y-2.5">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 font-body text-[14px]">
                      <span className="w-5 h-5 mt-0.5 grid place-items-center bg-black text-[#C6FF3D] shrink-0">
                        <Check className="w-3 h-3" strokeWidth={4} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => onTierClick(t)}
                  className={`mt-8 group inline-flex items-center justify-center gap-2 px-5 py-3 nb-border-thick nb-shadow-hover font-display font-bold ${
                    t.highlight ? 'bg-black text-white' : 'bg-[#C6FF3D] text-black'
                  }`}
                >
                  {t.cta}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        )}
        <p className="mt-6 font-mono text-[12px] text-black/60">
          * MTR = Monthly Tracked Revenue. Only counts subscriptions you actually collect on. Pro subscription billed monthly, cancel anytime.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
        <h2 className="font-display text-3xl md:text-4xl font-extrabold mb-6">What's inside each plan?</h2>
        <div className="bg-white nb-border-thick nb-shadow overflow-x-auto">
          <table className="w-full min-w-[640px] font-body text-[14px]">
            <thead>
              <tr className="bg-[#0A0A0A] text-[#F5F0E6]">
                <th className="text-left p-4 font-display">Feature</th>
                <th className="p-4 font-display">Starter</th>
                <th className="p-4 font-display bg-[#C6FF3D] text-black">Pro</th>
                <th className="p-4 font-display">Enterprise</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Monthly fee', 'Free', '$4.99', 'Custom'],
                ['Fee on tracked revenue', '3%', '1%', 'Volume-based'],
                ['Core SDK + Webhooks', true, true, true],
                ['Paywalls (Templates)', true, true, true],
                ['A/B Experiments', false, true, true],
                ['80+ Integrations', 'Basic', 'All', 'All + Custom'],
                ['Team seats', '3', '10', 'Unlimited'],
                ['Support', 'Community', 'Email 12h', 'Slack + SLA'],
                ['SSO / SAML', false, false, true],
                ['99.99% SLA', false, false, true],
              ].map((row, i) => (
                <tr key={i} className={`${i % 2 ? 'bg-[#F5F0E6]' : 'bg-white'} border-t-2 border-black`}>
                  <td className="p-4 font-medium">{row[0]}</td>
                  {row.slice(1).map((c, j) => (
                    <td key={j} className="p-4 text-center">
                      {c === true ? (<Check className="w-4 h-4 inline" strokeWidth={3} />) : c === false ? (<span className="opacity-30">—</span>) : (<span className="font-mono text-[13px]">{c}</span>)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-5 lg:px-8 py-16">
        <h2 className="font-display text-3xl md:text-4xl font-extrabold mb-6">FAQ (the honest kind)</h2>
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="bg-white nb-border-thick nb-shadow-sm px-5">
              <AccordionTrigger className="font-display text-lg font-bold hover:no-underline text-left">{f.q}</AccordionTrigger>
              <AccordionContent className="font-body text-[15px] text-black/80 pb-4">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </main>
  );
}
