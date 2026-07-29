import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Search, Loader2 } from 'lucide-react';
import { blogPosts as fallback } from '../mock';
import { fetchBlogPosts, subscribeNewsletter } from '../api';
import { useToast } from '../hooks/use-toast';

const tags = ['All', 'Growth', 'Engineering', 'Marketing', 'Product'];

export default function Blog() {
  const { toast } = useToast();
  const [active, setActive] = useState('All');
  const [q, setQ] = useState('');
  const [posts, setPosts] = useState(fallback);
  const [email, setEmail] = useState('');
  const [subLoading, setSubLoading] = useState(false);

  useEffect(() => {
    fetchBlogPosts().then((d) => d?.length && setPosts(d)).catch(() => {});
  }, []);

  const filtered = posts.filter((p) => (active === 'All' || p.tag === active) && p.title.toLowerCase().includes(q.toLowerCase()));
  const featured = posts[0] || fallback[0];

  const onSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    setSubLoading(true);
    try {
      await subscribeNewsletter(email);
      toast({ title: 'Subscribed!', description: 'Every other Tuesday. Nothing else.' });
      setEmail('');
    } catch (err) {
      toast({ title: 'Hmm, that failed', description: err?.response?.data?.detail?.[0]?.msg || 'Try a valid email.', variant: 'destructive' });
    } finally {
      setSubLoading(false);
    }
  };

  return (
    <main>
      <section className="max-w-7xl mx-auto px-5 lg:px-8 pt-16 pb-8">
        <p className="font-mono text-[12px] uppercase tracking-widest text-black/60">Blog</p>
        <h1 className="font-display text-5xl md:text-7xl font-extrabold mt-2 leading-[0.95] max-w-4xl">
          Stuff we <span className="bg-[#C6FF3D] px-2">wish we knew</span> earlier.
        </h1>
        <p className="mt-5 font-body text-[17px] text-black/75 max-w-2xl">
          Short, honest posts about building app businesses. No fluff, no listicles, no “in 2025 you need…”.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-6">
        <article className="bg-white nb-border-thick nb-shadow-lg p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="inline-block px-2 py-1 bg-[#C6FF3D] nb-border font-mono text-[11px] uppercase">
              {featured.tag} · Featured
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-extrabold mt-4 leading-tight">{featured.title}</h2>
            <p className="mt-4 font-body text-[15px] text-black/75">
              We ran 14 paywall experiments last quarter. Here are the 5 things that actually moved the needle — and the 9 that didn't.
            </p>
            <div className="mt-6 flex items-center gap-4 font-mono text-[12px] text-black/60">
              <span>{featured.date}</span><span>·</span><span>{featured.mins} min read</span>
            </div>
            <button className="mt-6 inline-flex items-center gap-2 px-5 py-3 bg-black text-white nb-border nb-shadow-hover font-display font-bold">
              Read post <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
          <div className="bg-[#C6FF3D] nb-border-thick p-8 relative overflow-hidden aspect-[4/3] md:aspect-auto md:h-72">
            <div className="absolute inset-0 bg-grid opacity-40" />
            <div className="relative h-full flex items-center justify-center">
              <div className="font-display font-extrabold text-6xl md:text-7xl text-black rotate-[-4deg] text-center">READ<br />THIS<br />ONE</div>
            </div>
          </div>
        </article>
      </section>

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-8">
        <div className="flex flex-wrap items-center gap-3 justify-between">
          <div className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <button key={t} onClick={() => setActive(t)} className={`px-3 py-1.5 nb-border font-mono text-[12px] uppercase transition-colors ${active === t ? 'bg-black text-white' : 'bg-white hover:bg-[#C6FF3D]'}`}>
                {t}
              </button>
            ))}
          </div>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 opacity-60" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search posts" className="pl-9 pr-4 py-2 nb-border bg-white font-body text-[14px] w-64" />
          </div>
        </div>

        <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p, i) => {
            const bg = i % 4 === 0 ? 'bg-white' : i % 4 === 1 ? 'bg-[#8FD3FF]' : i % 4 === 2 ? 'bg-white' : 'bg-[#FF5B3A] text-white';
            return (
              <article key={p.title} className={`${bg} nb-border-thick nb-shadow-hover p-6 flex flex-col`}>
                <span className="inline-block self-start px-2 py-1 bg-black text-white font-mono text-[11px] uppercase">{p.tag}</span>
                <h3 className="font-display text-xl font-extrabold mt-4 leading-snug flex-1">{p.title}</h3>
                <div className="mt-6 pt-4 border-t-2 border-black/20 flex items-center justify-between font-mono text-[12px] opacity-80">
                  <span>{p.date}</span><span>{p.mins} min</span>
                </div>
              </article>
            );
          })}
          {filtered.length === 0 && (<p className="font-body text-black/60 col-span-full">No posts match — try another word.</p>)}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
        <div className="bg-[#C6FF3D] nb-border-thick nb-shadow-lg p-8 md:p-12 flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1">
            <h3 className="font-display text-3xl md:text-4xl font-extrabold">One email. Every other Tuesday.</h3>
            <p className="mt-2 font-body text-[15px]">The 3 things we learned about growing an app business. No spam. Unsubscribe with one click.</p>
          </div>
          <form onSubmit={onSubscribe} className="flex gap-2 w-full md:w-auto">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@app.com" className="flex-1 md:w-72 px-4 py-3 nb-border bg-white font-body text-[14px]" />
            <button type="submit" disabled={subLoading} className="px-5 py-3 bg-black text-white nb-border nb-shadow-hover font-display font-bold inline-flex items-center gap-2 disabled:opacity-70">
              {subLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              {subLoading ? 'Sending' : 'Subscribe'}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
