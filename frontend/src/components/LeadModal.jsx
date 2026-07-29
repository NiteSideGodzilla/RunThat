import React, { useState } from 'react';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { submitLead, submitContact } from '../api';
import { useToast } from '../hooks/use-toast';

// Reusable modal: variant='lead' (email only) or 'contact' (full form)
export default function LeadModal({ open, onClose, plan = 'unknown', source = 'unknown', variant = 'lead', title, subtitle }) {
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  if (!open) return null;

  const reset = () => {
    setEmail(''); setName(''); setCompany(''); setMessage(''); setDone(false); setLoading(false);
  };

  const close = () => { reset(); onClose(); };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (variant === 'contact') {
        await submitContact({ name, email, company: company || undefined, message: message || undefined });
      } else {
        await submitLead({ email, plan, source });
      }
      setDone(true);
      toast({ title: "You're in!", description: 'We got your details. See you soon.' });
    } catch (err) {
      toast({ title: 'Something broke', description: err?.response?.data?.detail?.[0]?.msg || 'Try again in a sec.', variant: 'destructive' });
    } finally {
      setLoading(false);
    }
  };

  const heading = title || (variant === 'contact' ? 'Talk to a human' : 'Start free');
  const sub = subtitle || (variant === 'contact' ? "Tell us about your app. We'll reach out within a day." : 'Drop your email. No card. No spam.');

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50" onClick={close}>
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md bg-[#F5F0E6] nb-border-thick nb-shadow-lg p-7"
      >
        <button onClick={close} className="absolute top-3 right-3 w-8 h-8 grid place-items-center nb-border bg-white hover:bg-[#C6FF3D]" aria-label="Close">
          <X className="w-4 h-4" />
        </button>

        {!done ? (
          <>
            <p className="font-mono text-[11px] uppercase tracking-widest text-black/60">RunThat</p>
            <h3 className="font-display text-3xl font-extrabold mt-1">{heading}</h3>
            <p className="mt-2 font-body text-[14px] text-black/75">{sub}</p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3">
              {variant === 'contact' && (
                <>
                  <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className="w-full px-4 py-3 nb-border bg-white font-body text-[14px]" />
                  <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="Company (optional)" className="w-full px-4 py-3 nb-border bg-white font-body text-[14px]" />
                </>
              )}
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@yourapp.com" className="w-full px-4 py-3 nb-border bg-white font-body text-[14px]" />
              {variant === 'contact' && (
                <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="What are you building? (optional)" rows={3} className="w-full px-4 py-3 nb-border bg-white font-body text-[14px] resize-none" />
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#C6FF3D] nb-border-thick nb-shadow-hover font-display font-bold disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? 'Sending…' : (variant === 'contact' ? 'Send' : 'Get started')}
                {!loading && <ArrowRight className="w-4 h-4" />}
              </button>

              <p className="font-mono text-[11px] text-black/50 text-center">
                By continuing you agree to our terms. We don’t sell your data.
              </p>
            </form>
          </>
        ) : (
          <div className="text-center py-4">
            <div className="mx-auto w-14 h-14 grid place-items-center bg-[#C6FF3D] nb-border-thick">
              <CheckCircle2 className="w-7 h-7" strokeWidth={2.5} />
            </div>
            <h3 className="font-display text-2xl font-extrabold mt-4">You’re in!</h3>
            <p className="mt-2 font-body text-[14px] text-black/75">
              We saved your info. Watch your inbox in the next 24 hours.
            </p>
            <button onClick={close} className="mt-6 px-5 py-2.5 bg-black text-white nb-border font-display font-bold">
              Nice, thanks
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
