'use client';

import React from 'react';
import { Phone, Mail, MapPin, ShieldCheck, Zap } from 'lucide-react';
import { COMPANY_INFO, NAV_ITEMS } from '@/data/company';
import { SOLUTIONS } from '@/data/solutions';
import { TdsLogo } from '@/components/ui/TdsLogo';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const topOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <footer className="bg-obsidian-950 text-solar-cream pt-20 pb-28 sm:pb-16 border-t border-white/10 relative overflow-hidden os-grid-pattern">
      {/* Background Subtle Gradient */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-solar-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <TdsLogo size="lg" variant="light" className="drop-shadow-[0_0_15px_rgba(229,169,60,0.3)]" />

            <p className="text-sm text-charcoal-300 max-w-md leading-relaxed font-normal">
              {COMPANY_INFO.tagline}
            </p>

            <p className="text-xs text-charcoal-400 max-w-md leading-relaxed font-mono">
              Providing engineered rooftop, residential, and commercial solar energy installations with end-to-end DISCOM net-metering approvals and lifecycle maintenance across Uttar Pradesh.
            </p>

            <div className="pt-2 flex flex-wrap gap-2 text-[11px] font-mono text-charcoal-400">
              {COMPANY_INFO.trustPillars.map((pillar) => (
                <span
                  key={pillar}
                  className="px-2.5 py-1 rounded-md bg-black/40 border border-white/5 text-solar-cream/80"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </div>

          {/* Solutions Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-solar-gold">
              Solar Solutions
            </h4>
            <ul className="space-y-2.5 text-sm font-mono text-charcoal-400">
              {SOLUTIONS.slice(0, 5).map((sol) => (
                <li key={sol.id}>
                  <a
                    href="#solutions"
                    onClick={(e) => handleNavClick(e, '#solutions')}
                    className="hover:text-solar-gold transition-colors flex items-center gap-1 group text-xs"
                  >
                    <span>{sol.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Navigation Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-solar-gold">
              Company & Links
            </h4>
            <ul className="space-y-2.5 text-sm font-mono text-charcoal-400">
              {NAV_ITEMS.slice(0, 6).map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="hover:text-solar-gold transition-colors text-xs"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-solar-gold">
              Regional Office
            </h4>
            <div className="space-y-3 text-sm text-charcoal-400 font-mono">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-solar-gold shrink-0 mt-1" />
                <span className="text-xs leading-relaxed text-charcoal-300">
                  {COMPANY_INFO.address.full}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-solar-gold shrink-0" />
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="text-xs text-charcoal-300 hover:text-solar-gold transition-colors"
                >
                  {COMPANY_INFO.formattedPhone}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-solar-gold shrink-0" />
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-xs text-charcoal-300 hover:text-solar-gold transition-colors"
                >
                  {COMPANY_INFO.email}
                </a>
              </div>

              <div className="pt-2">
                <div className="inline-flex items-center gap-1.5 text-[11px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-md">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>PM Surya Ghar Registered Partner</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-charcoal-500">
          <div>
            © {currentYear} {COMPANY_INFO.fullName}. All rights reserved.
          </div>
          <div className="flex items-center space-x-6 text-charcoal-400">
            <a href="#privacy" className="hover:text-solar-gold transition-colors">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-solar-gold transition-colors">
              Terms of Service
            </a>
            <a href="#disclaimer" className="hover:text-solar-gold transition-colors">
              Subsidy Disclaimer
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
