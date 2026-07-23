import { useState, ChangeEvent, FormEvent } from 'react';
import { Phone, Mail, MapPin, Building, Send, CheckCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [refNumber, setRefNumber] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    
    // Simulate professional server-side logging and dispatch
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Generate a realistic trade inquiry reference code
      const randRef = 'JA-' + Math.floor(100000 + Math.random() * 900000);
      setRefNumber(randRef);
    }, 1200);
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitted(false);
  };

  return (
    <section id="contact" className="py-20 md:py-28 bg-slate-50 scroll-mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Contact Details Column */}
          <div className="lg:col-span-5">
            <span className="text-xs font-bold text-blue-600 tracking-widest uppercase block mb-3">
              Get In Touch
            </span>
            <h2 className="text-3xl font-extrabold text-[#0F172A] tracking-tight mb-4">
              Corporate Headquarters
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed mb-10">
              For supply capability audits, pricing sheets, or direct trade discussions, reach out to our trade desk directly. Let us know your requirements.
            </p>

            <div className="space-y-8">
              
              {/* Company Info */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded bg-white border border-slate-100 flex items-center justify-center text-blue-600 shrink-0 shadow-sm">
                  <Building className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0F172A] uppercase tracking-wider mb-1">
                    Jasmine Advisory Sdn. Bhd.
                  </h4>
                  <p className="text-xs font-semibold text-slate-500">
                    Registration No: 202401039482 (1548293-T)
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Global Commodity Sourcing &amp; Export Facilitation
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded bg-white border border-slate-100 flex items-center justify-center text-blue-600 shrink-0 shadow-sm">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0F172A] uppercase tracking-wider mb-1">
                    Telephone
                  </h4>
                  <a
                    href="tel:+60129819919"
                    className="text-sm font-semibold text-slate-600 hover:text-[#2563EB] transition-colors"
                  >
                    +6012-981 9919
                  </a>
                  <p className="text-xs text-slate-400 mt-0.5">Mon - Fri, 9:00 AM - 6:00 PM (GMT+8)</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded bg-white border border-slate-100 flex items-center justify-center text-blue-600 shrink-0 shadow-sm">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0F172A] uppercase tracking-wider mb-1">
                    Email Inquiries
                  </h4>
                  <div className="flex flex-col space-y-1">
                    <a
                      href="mailto:info@jasmineadvisory.com"
                      className="text-sm font-semibold text-slate-600 hover:text-[#2563EB] transition-colors"
                    >
                      info@jasmineadvisory.com
                    </a>
                    <a
                      href="mailto:jasmineadvisory@outlook.com"
                      className="text-sm font-semibold text-slate-600 hover:text-[#2563EB] transition-colors"
                    >
                      jasmineadvisory@outlook.com
                    </a>
                  </div>
                  <p className="text-xs text-slate-400 mt-1.5">Response within 24 business hours</p>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded bg-white border border-slate-100 flex items-center justify-center text-blue-600 shrink-0 shadow-sm">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0F172A] uppercase tracking-wider mb-1">
                    Registered Office
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed font-semibold">
                    Block G-2-5, Boulevard Business Park,<br />
                    Off Jalan Kuching, 51200 Kuala Lumpur,<br />
                    Selangor, MALAYSIA
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Enquiry Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-150 rounded-lg p-8 shadow-sm">
              <h3 className="text-xl font-bold text-[#0F172A] mb-6">
                Send a Trade Enquiry
              </h3>

              {isSubmitted ? (
                <div className="text-center py-10">
                  <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-5">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h4 className="text-lg font-bold text-[#0F172A] mb-2">
                    Enquiry Received Successfully
                  </h4>
                  <p className="text-sm text-slate-500 mb-4 max-w-md mx-auto">
                    Thank you for contacting Jasmine Advisory. Our commodity desk has registered your interest under reference number:
                  </p>
                  <div className="inline-block bg-slate-100 px-4 py-2 rounded font-mono text-xs font-bold text-slate-700 mb-8">
                    {refNumber}
                  </div>
                  <div>
                    <button
                      onClick={resetForm}
                      className="px-6 py-2.5 bg-[#0F172A] hover:bg-[#2563EB] text-white text-xs font-bold tracking-wider uppercase rounded transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="form-name"
                      className="block text-xs font-bold text-[#0F172A] uppercase tracking-wider mb-2"
                    >
                      Full Name / Company Representative *
                    </label>
                    <input
                      id="form-name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Abdullah bin Rahman"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded text-sm text-[#0F172A] transition-colors outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="form-email"
                      className="block text-xs font-bold text-[#0F172A] uppercase tracking-wider mb-2"
                    >
                      Corporate Email Address *
                    </label>
                    <input
                      id="form-email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. rep@company.com"
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded text-sm text-[#0F172A] transition-colors outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="form-message"
                      className="block text-xs font-bold text-[#0F172A] uppercase tracking-wider mb-2"
                    >
                      Enquiry / Sourcing Specifications *
                    </label>
                    <textarea
                      id="form-message"
                      name="message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Please specify target commodity, desired volume, target delivery port (Incoterms), and payment mechanisms preferred."
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 focus:border-blue-500 focus:bg-white rounded text-sm text-[#0F172A] transition-colors outline-none resize-none"
                    ></textarea>
                  </div>

                  <button
                    id="submit-enquiry-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-[#0F172A] hover:bg-blue-600 disabled:bg-slate-300 text-white font-bold text-xs tracking-widest uppercase rounded flex items-center justify-center transition-colors cursor-pointer"
                    style={{ minHeight: '44px' }}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center space-x-2">
                        <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        <span>Processing Sourcing Request...</span>
                      </span>
                    ) : (
                      <span className="flex items-center">
                        Submit Enquiry <Send className="w-3.5 h-3.5 ml-2" />
                      </span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
