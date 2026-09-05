'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowRight, Phone, MessageSquare, Activity, ShieldCheck } from 'lucide-react';
import { NAV_ITEMS, DESKTOP_NAV_ITEMS, COMPANY_INFO } from '@/data/company';
import { Button } from '@/components/ui/Button';
import { TdsLogo } from '@/components/ui/TdsLogo';

interface NavbarProps {
  onOpenConsultation: (capacity?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenConsultation }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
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
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-sm border-b border-slate-200/80 py-2.5 sm:py-3'
            : 'bg-transparent py-3 sm:py-4'
        }`}
      >
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between flex-nowrap gap-4 ${!isScrolled ? 'rounded-full border border-white/20 bg-white/10 py-2 backdrop-blur-md' : ''}`}>
          {/* Official TDS AGRO Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#hero"
              onClick={(e) => handleNavClick(e, '#hero')}
              className="flex items-center gap-2 group select-none"
              aria-label="TDS AGRO Home"
            >
              <TdsLogo
                size="md"
                variant={isScrolled ? 'dark' : 'light'}
                className="cursor-pointer"
              />
            </a>

            <div className="hidden xl:flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[10px] font-mono text-emerald-800 font-bold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span>UP GRID ONLINE</span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-7 text-xs font-bold tracking-wider uppercase flex-nowrap">
            {DESKTOP_NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`whitespace-nowrap transition-colors duration-200 hover:text-amber-300 relative py-1 group ${isScrolled ? 'text-slate-700' : 'text-white/90'}`}
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-amber-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Desktop Right CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Button
              variant="primary"
              size="sm"
              onClick={() => onOpenConsultation()}
              icon={<ArrowRight className="w-3.5 h-3.5" />}
              className="whitespace-nowrap font-bold shadow-sm"
            >
              Get Free Quote
            </Button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex items-center gap-2 lg:hidden shrink-0">
            <Button
              variant="primary"
              size="sm"
              onClick={() => onOpenConsultation()}
              className="text-[11px] px-3 py-1.5 font-bold whitespace-nowrap"
            >
              Quote
            </Button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-amber-500 ${isScrolled ? 'bg-slate-100 text-slate-800 hover:bg-slate-200' : 'bg-slate-950/35 text-white hover:bg-slate-950/55'}`}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Out Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="fixed inset-0 z-50 bg-white text-slate-900 flex flex-col justify-between p-6 lg:hidden overflow-y-auto"
          >
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-6 border-b border-slate-200">
                <TdsLogo size="sm" variant="dark" />

                <button
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 rounded-lg text-slate-600 hover:text-slate-900 bg-slate-100 transition-colors"
                  aria-label="Close menu"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Drawer Links */}
              <nav className="flex flex-col space-y-3 pt-6">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04 }}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="text-base font-display font-bold uppercase tracking-wider text-slate-800 hover:text-amber-600 transition-colors py-2 flex items-center justify-between border-b border-slate-100"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="w-4 h-4 text-slate-400" />
                  </motion.a>
                ))}
              </nav>
            </div>

            {/* Drawer Bottom Actions */}
            <div className="pt-6 space-y-4 border-t border-slate-200 mt-6">
              <Button
                variant="primary"
                size="lg"
                className="w-full shadow-md"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenConsultation();
                }}
                icon={<ArrowRight className="w-4 h-4" />}
              >
                Get a Free Consultation
              </Button>

              <div className="flex flex-col gap-2 text-xs text-slate-600">
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="flex items-center gap-2 py-1.5 text-slate-900 hover:text-amber-600 transition-colors font-mono font-bold"
                >
                  <Phone className="w-4 h-4 text-amber-600" />
                  <span>Call: {COMPANY_INFO.formattedPhone}</span>
                </a>
                <a
                  href={COMPANY_INFO.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 py-1.5 text-slate-900 hover:text-emerald-700 transition-colors font-mono font-bold"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-600" />
                  <span>WhatsApp: {COMPANY_INFO.formattedPhone}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
