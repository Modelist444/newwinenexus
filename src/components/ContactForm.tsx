import React, { useState } from 'react';
import { Send, CheckCircle2, Mail, Phone, MapPin, Sparkles } from 'lucide-react';
import { CONTACTS } from '../data/churchData';

// Builds a tel: link from a displayed number. Local Nigerian numbers
// ("0815 …") become international (+234 815 …) so they dial from abroad too.
const toTelHref = (displayNumber: string) => {
  const digits = displayNumber.replace(/[^\d+]/g, '');
  return `tel:${digits.startsWith('0') ? `+234${digits.slice(1)}` : digits}`;
};

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'Prayer Request',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Store in localStorage as transient local storage for prayer logs
    const existingLogs = JSON.parse(localStorage.getItem('prayer_requests_logs') || '[]');
    existingLogs.push({ ...formData, date: new Date().toISOString() });
    localStorage.setItem('prayer_requests_logs', JSON.stringify(existingLogs));

    setSubmitted(true);
    setFormData({
      name: '',
      email: '',
      phone: '',
      category: 'Prayer Request',
      message: ''
    });

    setTimeout(() => {
      setSubmitted(false);
    }, 8000);
  };

  return (
    <div id="contact-form-component" className="w-full grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 text-left">
      {/* Informational Column (Left 5 Columns) */}
      <div className="lg:col-span-5 flex flex-col justify-between space-y-12">
        <div>
          <span className="text-[9px] font-sans tracking-[0.2em] text-[#F2B8C0] uppercase bg-[#F2B8C0]/5 px-3.5 py-1.5 rounded-full border border-[#F2B8C0]/20 block w-max mb-6">
            Get in touch
          </span>
          <h3 className="font-heading font-medium text-white text-4xl sm:text-5xl leading-none tracking-tight mb-6">
            Connect with our Intercessory Team
          </h3>
          <p className="text-sm sm:text-base text-white/50 font-body font-light leading-relaxed max-w-md">
            Whether you are located in Jos, Abuja, or anywhere else on the planet, our team stands prepared to stand with you in bold, corporate intercession.
          </p>
        </div>

        {/* Contact info list with luxury minimalist look */}
        <div className="space-y-8">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
              <Mail className="w-4 h-4 text-[#F2B8C0]" />
            </div>
            <div>
              <p className="text-white/30 text-[9px] tracking-widest font-sans uppercase mb-1">OFFICIAL COMMUNICATION</p>
              <a href={`mailto:${CONTACTS.emails.primary}`} className="text-white hover:text-[#F2B8C0] transition-colors font-medium block text-sm">
                {CONTACTS.emails.primary}
              </a>
              <a href={`mailto:${CONTACTS.emails.alternative}`} className="text-white/60 hover:text-[#F2B8C0] transition-colors block text-xs mt-0.5">
                {CONTACTS.emails.alternative}
              </a>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
              <Phone className="w-4 h-4 text-[#F2B8C0]" />
            </div>
            <div>
              <p className="text-white/30 text-[9px] tracking-widest font-sans uppercase mb-2">HOTLINES & DIRECT LINES</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-xs text-white/70">
                {[
                  ['General', CONTACTS.phones.enquiries],
                  ['Intl', CONTACTS.phones.outsideJos],
                  ['Abuja', CONTACTS.phones.abujaOffice],
                  ['Abuja Alt', CONTACTS.phones.abujaAlt],
                  ['Hotline', CONTACTS.phones.generalHotline],
                ].map(([label, number]) => (
                  <p key={label}>
                    <span className="text-white/40">{label}:</span>{' '}
                    <a href={toTelHref(number)} className="hover:text-[#F2B8C0] transition-colors">
                      {number}
                    </a>
                  </p>
                ))}
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
              <MapPin className="w-4 h-4 text-[#F2B8C0]" />
            </div>
            <div>
              <p className="text-white/30 text-[9px] tracking-widest font-sans uppercase mb-1">MEETING SANCTUARY</p>
              <p className="text-white/80 leading-relaxed text-xs max-w-sm">{CONTACTS.locations.venue}</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-xs text-white/30 font-sans tracking-wide">
          New Wine School of the Spirit © Jos, Plateau State, Nigeria
        </div>
      </div>

      {/* Form Column (Right 7 Columns) */}
      <div className="lg:col-span-7">
        <div className="liquid-glass rounded-3xl p-8 sm:p-12 border border-white/5 relative overflow-hidden bg-zinc-950/20">
          {submitted ? (
            <div className="flex flex-col items-center justify-center text-center h-full py-16" id="contact-success-screen">
              <div className="w-16 h-16 rounded-full bg-[#F2B8C0]/10 border border-[#F2B8C0]/20 flex items-center justify-center mb-6">
                <CheckCircle2 className="w-8 h-8 text-[#F2B8C0]" />
              </div>
              <h4 className="font-heading font-medium text-white text-3xl mb-3 tracking-tight">
                Transmission Received
              </h4>
              <p className="text-sm text-white/50 font-body font-light max-w-sm leading-relaxed mb-8">
                Your petition has been logged. Apostle Babs Adewunmi and our intercessors will align with you in faith.
              </p>
              <div className="p-6 rounded-2xl bg-[#F2B8C0]/5 border border-[#F2B8C0]/20 text-xs italic text-[#F2B8C0] font-serif leading-relaxed max-w-md">
                "Again I say unto you, That if two of you shall agree on earth as touching any thing that they shall ask, it shall be done for them of my Father which is in heaven." — Matthew 18:19
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-8" id="prayer-contact-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[9px] font-sans tracking-widest text-white/40 uppercase mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Brother Emmanuel"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-white/20 outline-none focus:border-[#F2B8C0]/50 text-sm font-body transition-colors"
                    id="contact-name-input"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-sans tracking-widest text-white/40 uppercase mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-white/20 outline-none focus:border-[#F2B8C0]/50 text-sm font-body transition-colors"
                    id="contact-email-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[9px] font-sans tracking-widest text-white/40 uppercase mb-2">
                    Phone Number (WhatsApp)
                  </label>
                  <input
                    type="tel"
                    placeholder="e.g. +234..."
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-3.5 text-white placeholder-white/20 outline-none focus:border-[#F2B8C0]/50 text-sm font-body transition-colors"
                    id="contact-phone-input"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-sans tracking-widest text-white/40 uppercase mb-2">
                    Select Purpose / Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-zinc-950 border border-white/10 rounded-xl px-5 py-3.5 text-white outline-none focus:border-[#F2B8C0]/50 text-sm font-body cursor-pointer transition-colors"
                    id="contact-category-select"
                  >
                    <option value="Prayer Request" className="bg-zinc-950 text-white">Prayer Request & Intercession</option>
                    <option value="Prophetic School Enquiry" className="bg-zinc-950 text-white">School of the Spirit Registration</option>
                    <option value="Partner Request" className="bg-zinc-950 text-white">Ministry Partnership / Giver</option>
                    <option value="General Consultation" className="bg-zinc-950 text-white">General Enquiries</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-sans tracking-widest text-white/40 uppercase mb-2">
                  Your Message or Petition
                  <span className="text-[#F2B8C0] ml-1">*</span>
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your request, dream, query, or testimony in detail..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/20 outline-none focus:border-[#F2B8C0]/50 text-sm font-body transition-colors resize-none"
                  id="contact-message-textarea"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-white text-black text-xs uppercase tracking-[0.12em] whitespace-nowrap font-bold rounded-xl py-4 flex items-center justify-center gap-2 hover:bg-[#F2B8C0] cursor-pointer hover:shadow-lg active:scale-[0.98] transition-all duration-300"
                id="contact-submit-button"
              >
                Send Message
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

