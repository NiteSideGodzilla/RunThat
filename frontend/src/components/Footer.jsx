import React from 'react';
import { Link } from 'react-router-dom';
import { Rocket, Github, Twitter, Linkedin, Youtube } from 'lucide-react';
import { brand } from '../mock';

const columns = [
  { title: 'Product', links: ['Overview', 'Paywalls', 'Experiments', 'Analytics', 'Integrations'] },
  { title: 'For teams', links: ['Engineering', 'Marketing', 'Product', 'Support', 'Data', 'Leadership'] },
  { title: 'Company', links: ['About', 'Careers', 'Press', 'Contact', 'Brand'] },
  { title: 'Resources', links: ['Docs', 'API Reference', 'Changelog', 'Status', 'Community'] },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t-2 border-black bg-[#0A0A0A] text-[#F5F0E6]">
      <div className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
          <div className="col-span-2">
            <div className="flex items-center gap-2">
              <span className="w-9 h-9 grid place-items-center bg-[#C6FF3D] border-2 border-[#F5F0E6] rotate-[-4deg]">
                <Rocket className="w-5 h-5 text-black" strokeWidth={2.5} />
              </span>
              <span className="font-display text-2xl font-extrabold">{brand.name}</span>
            </div>
            <p className="mt-4 font-body text-[15px] text-white/70 max-w-xs">
              Money stuff for your app. Made stupid simple.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Twitter, Github, Linkedin, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 grid place-items-center border-2 border-white/80 hover:bg-[#C6FF3D] hover:text-black transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-bold text-[15px] mb-4 uppercase tracking-wide text-[#C6FF3D]">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l}>
                    <Link to="#" className="font-body text-[14px] text-white/75 hover:text-white link-sweep">
                      {l}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-6 border-t border-white/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <p className="font-body text-[13px] text-white/60">
            © {new Date().getFullYear()} RunThat, Inc. Not affiliated with anyone. Just here to help you sell stuff.
          </p>
          <div className="flex items-center gap-6">
            <Link to="#" className="font-body text-[13px] text-white/60 hover:text-white">Privacy</Link>
            <Link to="#" className="font-body text-[13px] text-white/60 hover:text-white">Terms</Link>
            <Link to="#" className="font-body text-[13px] text-white/60 hover:text-white">Security</Link>
            <span className="font-mono text-[12px] px-2 py-1 bg-[#C6FF3D] text-black border-2 border-white">SOC 2 · GDPR</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
