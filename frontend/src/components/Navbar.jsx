import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, Rocket } from 'lucide-react';
import { navLinks, brand } from '../mock';
import { useLead } from './LeadProvider';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { openLead } = useLead();

  return (
    <header className="sticky top-0 z-50 bg-[#F5F0E6]/85 backdrop-blur border-b-2 border-black">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="w-9 h-9 grid place-items-center bg-[#C6FF3D] nb-border rotate-[-4deg] group-hover:rotate-[3deg] transition-transform">
            <Rocket className="w-5 h-5" strokeWidth={2.5} />
          </span>
          <span className="font-display text-2xl font-extrabold tracking-tight">{brand.name}</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((l) => (
            <NavLink
              key={l.label}
              to={l.href}
              className={({ isActive }) =>
                `link-sweep font-body font-medium text-[15px] ${isActive ? 'text-black' : 'text-black/75 hover:text-black'}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <button className="px-4 py-2 font-body font-medium text-[14px] text-black/80 hover:text-black link-sweep">
            Sign in
          </button>
          <button onClick={() => openLead({ source: 'navbar', plan: 'unknown' })} className="px-4 py-2 font-body font-semibold text-[14px] bg-black text-white nb-border nb-shadow-hover">
            Start free
          </button>
        </div>

        <button className="md:hidden p-2 nb-border bg-white nb-shadow-sm" onClick={() => setOpen((s) => !s)} aria-label="Menu">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t-2 border-black bg-[#F5F0E6]">
          <div className="px-5 py-4 flex flex-col gap-3">
            {navLinks.map((l) => (
              <Link key={l.label} to={l.href} onClick={() => setOpen(false)} className="py-2 font-body font-medium">
                {l.label}
              </Link>
            ))}
            <div className="flex gap-3 pt-3">
              <button className="flex-1 px-4 py-2 nb-border bg-white nb-shadow-sm font-medium">Sign in</button>
              <button onClick={() => { setOpen(false); openLead({ source: 'navbar-mobile' }); }} className="flex-1 px-4 py-2 nb-border bg-black text-white nb-shadow-sm font-semibold">Start free</button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
