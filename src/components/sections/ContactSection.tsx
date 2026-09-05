'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  Building,
  ShieldCheck,
  MessageSquare,
} from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { COMPANY_INFO } from '@/data/company';

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'Fatehpur',
    propertyType: 'Residential',
    monthlyBill: '₹2,500 - ₹5,000',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-white text-slate-900 relative os-grid-pattern overflow-hidden border-t border-slate-200/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column: Contact Details (5 Cols) */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <SectionHeading
                eyebrow="TDS SOLAR OS • DIRECT ENGINEERING LIAISON"
                title="LET'S TALK SOLAR."
                description="Our technical engineering and subsidy advisory desk is based locally in Fatehpur, serving residential and enterprise clients across central Uttar Pradesh."
                theme="light"
                align="left"
                className="mb-0"
              />
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-3.5">
              {/* Location Card */}
              <div className="p-5 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-amber-100 border border-amber-300 text-amber-700 flex items-center justify-center shrink-0 shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-800">
                    Registered Office & Service Desk
                  </h4>
                  <p className="text-sm text-slate-700 font-medium mt-1 leading-relaxed">
                    {COMPANY_INFO.address.full}
                  </p>
                  <span className="text-[11px] font-mono text-slate-500 block mt-0.5">
                    {COMPANY_INFO.verifiedNote}
                  </span>
                </div>
              </div>

              {/* Phone Card */}
              <div className="p-5 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-amber-100 border border-amber-300 text-amber-700 flex items-center justify-center shrink-0 shadow-sm">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-amber-800">
                    Helpline & Direct Line
                  </h4>
                  <a
                    href={`tel:${COMPANY_INFO.phone}`}
                    className="text-base font-bold font-mono text-slate-950 hover:text-amber-600 transition-colors block mt-1"
                  >
                    {COMPANY_INFO.formattedPhone}
                  </a>
                  <span className="text-[11px] font-mono text-slate-500 block mt-0.5">
                    Call for instant site feasibility audit
                  </span>
                </div>
              </div>

              {/* WhatsApp Card */}
              <div className="p-5 rounded-3xl bg-slate-50 border border-slate-200 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-700 flex items-center justify-center shrink-0 shadow-sm">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-emerald-800">
                    Instant WhatsApp Support
                  </h4>
                  <a
                    href={COMPANY_INFO.whatsapp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-emerald-700 hover:text-emerald-900 transition-colors block mt-1 font-mono"
                  >
                    Click to Start WhatsApp Chat →
                  </a>
                  <span className="text-[11px] font-mono text-slate-500 block mt-0.5">
                    Quick quotation and rooftop estimate
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Lead Form (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-[0_15px_40px_rgba(0,0,0,0.05)]">
              <div className="mb-6 pb-4 border-b border-slate-100">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-800 bg-amber-100 border border-amber-300 px-2.5 py-1 rounded-md">
                  FREE SOLAR FEASIBILITY REPORT
                </span>
                <h3 className="text-2xl font-black font-display uppercase tracking-tight text-slate-950 mt-2">
                  Request a Free Consultation
                </h3>
              </div>

              {submitted ? (
                <div className="py-12 text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-700 flex items-center justify-center mb-4 shadow-sm">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-black text-slate-950 font-display uppercase">
                    Thank you, {form.name}!
                  </h4>
                  <p className="mt-2 text-slate-600 text-sm max-w-md">
                    Your solar assessment request has been queued. A TDS solar engineer will contact you at{' '}
                    <strong className="text-slate-950 font-bold">{form.phone}</strong> shortly.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 px-6 py-2 bg-amber-500 text-slate-950 text-xs font-mono uppercase font-bold tracking-wider rounded-xl hover:bg-amber-400 shadow-sm"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="e.g. Ramesh Kumar"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="e.g. 07800010016"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="name@example.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700 mb-1">
                        City / Town *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        placeholder="e.g. Fatehpur, Kanpur, UP"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Property Type
                      </label>
                      <select
                        value={form.propertyType}
                        onChange={(e) => setForm({ ...form, propertyType: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                      >
                        <option value="Residential">Residential House / Villa</option>
                        <option value="Commercial">Commercial / Shop / Office</option>
                        <option value="Industrial">Industrial Unit / Factory</option>
                        <option value="Agricultural">Agricultural / Agro-Cold Storage</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700 mb-1">
                        Monthly Electricity Bill
                      </label>
                      <select
                        value={form.monthlyBill}
                        onChange={(e) => setForm({ ...form, monthlyBill: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-amber-500"
                      >
                        <option value="Under ₹2,000">Under ₹2,000 / month</option>
                        <option value="₹2,500 - ₹5,000">₹2,500 – ₹5,000 / month</option>
                        <option value="₹5,000 - ₹10,000">₹5,000 – ₹10,000 / month</option>
                        <option value="₹10,000 - ₹25,000">₹10,000 – ₹25,000 / month</option>
                        <option value="Above ₹25,000">Above ₹25,000 (Commercial)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Message / Specific Inquiries (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="e.g. Inquiring for 3 kW rooftop setup under PM Surya Ghar."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:border-amber-500 resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold font-mono tracking-widest text-xs uppercase rounded-xl transition-all shadow-md flex items-center justify-center gap-2 group"
                    >
                      <span>Request a Free Consultation</span>
                      <Send className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                  <p className="text-[10px] font-mono text-slate-500 text-center pt-2">
                    Verified privacy: No spam. Your contact details are solely used for technical site analysis.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
