import React from 'react';
import { Check, Zap, ArrowRight } from 'lucide-react';
import { pricingTiers, faqs } from '../mock';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { useToast } from '../hooks/use-toast';

export default function Pricing() {
  const { toast } = useToast();

  return (
    <main>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-8">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-white nb-border nb-shadow-sm">
          <Zap className="w-4 h-4" />
          <span className="font-mono text-[12px] uppercase tracking-wider">Pricing so simple your accountant naps</span>
        </span>
        <h1 className="font-display text-5xl md:text-7xl font-extrabold mt-6 leading-[0.95] max-w-4xl">
          You only pay when <span className="bg-[#C6FF3D] px-2">you get paid</span>.
        </h1>
        <p className="mt-5 font-body text-[17px] text-black/75 max-w-2xl">
          Free until you make $2,500/month. Then a tiny slice of the revenue. That's it. No seats. No SDK fees. No weird gotchas.
        </p>
      </section>

      {/* Tiers */}
      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-8">
        <div className="grid md:grid-cols-3 gap-5">
          {pricingTiers.map((t) => (
            <div
              key={t.name}
              className={`nb-border-thick nb-shadow-hover p-7 flex flex-col ${
                t.highlight ? 'bg-[#C6FF3D]' : 'bg-white'
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-2xl font-extrabold">{t.name}</h3>
                {t.highlight && (
                  <span className="font-mono text-[11px] px-2 py-1 bg-black text-white uppercase">Most loved</span>
                )}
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
                onClick={() => toast({ title: `${t.cta} — mocked!`, description: 'This is a frontend-only demo.' })}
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

        <p className="mt-6 font-mono text-[12px] text-black/60">
          * MTR = Monthly Tracked Revenue. Only counts subscriptions you actually collect on.
        </p>
      </section>

      {/* Compare table */}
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
                      {c === true ? (
                        <Check className="w-4 h-4 inline" strokeWidth={3} />
                      ) : c === false ? (
                        <span className="opacity-30">—</span>
                      ) : (
                        <span className="font-mono text-[13px]">{c}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-4xl mx-auto px-5 lg:px-8 py-16">
        <h2 className="font-display text-3xl md:text-4xl font-extrabold mb-6">FAQ (the honest kind)</h2>
        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="bg-white nb-border-thick nb-shadow-sm px-5">
              <AccordionTrigger className="font-display text-lg font-bold hover:no-underline text-left">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="font-body text-[15px] text-black/80 pb-4">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>
    </main>
  );
}
