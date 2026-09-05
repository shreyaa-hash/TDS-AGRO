'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Phone, Mail, MapPin, Send } from 'lucide-react';
import { COMPANY_INFO } from '@/data/company';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultCapacity?: string;
}

export const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
  defaultCapacity,
}) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'Fatehpur',
    propertyType: 'Residential',
    monthlyBill: '₹2,500 - ₹5,000',
    capacity: defaultCapacity || '3 kW (Recommended)',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      // Keep state clear after celebration
    }, 4000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-forest-950/80 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-2xl bg-solar-cream rounded-lg shadow-2xl border border-forest-800/20 overflow-hidden z-10 my-8"
          >
            {/* Header banner */}
            <div className="bg-forest-900 text-solar-cream px-6 py-5 flex items-center justify-between border-b border-forest-700/50">
              <div>
                <span className="text-[10px] uppercase tracking-[0.25em] text-solar-gold font-semibold">
                  TDS Solar Energy • Direct Consultation
                </span>
                <h3 className="text-xl sm:text-2xl font-bold font-display uppercase tracking-tight text-white mt-0.5">
                  Request Solar Proposal
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full text-charcoal-400 hover:text-white hover:bg-forest-800 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
              {isSubmitted ? (
                <div className="py-12 text-center flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h4 className="text-2xl font-bold text-forest-950 font-display uppercase">
                    Consultation Request Received
                  </h4>
                  <p className="mt-3 text-charcoal-600 max-w-md text-sm leading-relaxed">
                    Thank you, <span className="font-semibold">{formData.name}</span>. Our technical engineer will review your power requirements and connect with you at{' '}
                    <span className="font-semibold text-forest-900">{formData.phone}</span>.
                  </p>

                  <div className="mt-6 p-4 rounded bg-forest-900/5 border border-forest-900/10 text-xs text-charcoal-600 text-left w-full max-w-md">
                    <div className="font-semibold text-forest-950 mb-1">Direct Help Desk:</div>
                    <div>Phone: {COMPANY_INFO.formattedPhone}</div>
                    <div>Office: {COMPANY_INFO.address.full}</div>
                  </div>

                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      onClose();
                    }}
                    className="mt-6 px-6 py-2.5 bg-forest-900 text-solar-cream text-xs uppercase tracking-wider font-semibold rounded hover:bg-forest-800 transition-colors"
                  >
                    Done
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <p className="text-xs text-charcoal-600 mb-4">
                    Share your property details for an accurate system sizing, PM Surya Ghar subsidy estimate, and site feasibility report.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-semibold tracking-wider text-charcoal-700 uppercase mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Rajesh Sharma"
                        className="w-full px-3.5 py-2.5 rounded bg-white border border-charcoal-300 text-sm text-forest-950 focus:outline-none focus:ring-2 focus:ring-forest-700"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold tracking-wider text-charcoal-700 uppercase mb-1">
                        Contact Number *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. 9876543210"
                        className="w-full px-3.5 py-2.5 rounded bg-white border border-charcoal-300 text-sm text-forest-950 focus:outline-none focus:ring-2 focus:ring-forest-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-semibold tracking-wider text-charcoal-700 uppercase mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@domain.com"
                        className="w-full px-3.5 py-2.5 rounded bg-white border border-charcoal-300 text-sm text-forest-950 focus:outline-none focus:ring-2 focus:ring-forest-700"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold tracking-wider text-charcoal-700 uppercase mb-1">
                        City / District *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        placeholder="e.g. Fatehpur, Kanpur, Prayagraj"
                        className="w-full px-3.5 py-2.5 rounded bg-white border border-charcoal-300 text-sm text-forest-950 focus:outline-none focus:ring-2 focus:ring-forest-700"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-semibold tracking-wider text-charcoal-700 uppercase mb-1">
                        Property Type
                      </label>
                      <select
                        value={formData.propertyType}
                        onChange={(e) => setFormData({ ...formData, propertyType: e.target.value as any })}
                        className="w-full px-3.5 py-2.5 rounded bg-white border border-charcoal-300 text-sm text-forest-950 focus:outline-none focus:ring-2 focus:ring-forest-700"
                      >
                        <option value="Residential">Residential House / Villa</option>
                        <option value="Commercial">Commercial / Retail Outlet</option>
                        <option value="Industrial">Industrial Plant / Cold Storage</option>
                        <option value="Agricultural">Agricultural / Farm Setup</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold tracking-wider text-charcoal-700 uppercase mb-1">
                        Approx Monthly Bill
                      </label>
                      <select
                        value={formData.monthlyBill}
                        onChange={(e) => setFormData({ ...formData, monthlyBill: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded bg-white border border-charcoal-300 text-sm text-forest-950 focus:outline-none focus:ring-2 focus:ring-forest-700"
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
                    <label className="block text-[11px] font-semibold tracking-wider text-charcoal-700 uppercase mb-1">
                      Target Capacity / Special Requirement
                    </label>
                    <input
                      type="text"
                      value={formData.capacity}
                      onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                      placeholder="e.g. 3 kW On-Grid or 5 kW Hybrid"
                      className="w-full px-3.5 py-2.5 rounded bg-white border border-charcoal-300 text-sm text-forest-950 focus:outline-none focus:ring-2 focus:ring-forest-700"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold tracking-wider text-charcoal-700 uppercase mb-1">
                      Message / Roof Details (Optional)
                    </label>
                    <textarea
                      rows={3}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="e.g. Flat RCC roof with open sunlight, looking to claim PM Surya Ghar subsidy."
                      className="w-full px-3.5 py-2.5 rounded bg-white border border-charcoal-300 text-sm text-forest-950 focus:outline-none focus:ring-2 focus:ring-forest-700 resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-3.5 bg-forest-900 hover:bg-forest-800 text-solar-cream font-semibold tracking-widest text-xs uppercase rounded transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                    >
                      <span>Submit Consultation Request</span>
                      <Send className="w-4 h-4 text-solar-gold" />
                    </button>
                  </div>

                  <p className="text-[11px] text-charcoal-500 text-center mt-3">
                    Verified Privacy: Your information is strictly used for engineering evaluation by TDS Solar Energy.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
