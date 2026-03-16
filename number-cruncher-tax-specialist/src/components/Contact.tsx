import { useState } from "react";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";

const inquiryTypes = [
  "Tax Consulting",
  "Accounting Services",
  "Financial Advisory",
  "CIPC/COIDA Services",
];

export default function Contact() {
  const left = useScrollAnimation(0.1);
  const right = useScrollAnimation(0.1);
  const map = useScrollAnimation(0.1);

  const [form, setForm] = useState({ name: "", email: "", inquiryType: "Tax Consulting", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="bg-[#0d1b2a] py-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Left */}
          <div
            ref={left.ref}
            className="transition-all duration-700"
            style={{
              opacity: left.isVisible ? 1 : 0,
              transform: left.isVisible ? "translateX(0)" : "translateX(-30px)",
            }}
          >
            <p className="text-[#c9a227] text-[10px] font-bold tracking-[0.4em] uppercase mb-4">Connect With Us</p>
            <h2 className="text-4xl sm:text-5xl font-black text-white leading-tight mb-6">
              Start Your<br />
              Strategic<br />
              <em className="text-[#c9a227] not-italic font-black">Consultation</em>.
            </h2>
            <p className="text-gray-400 text-sm leading-relaxed mb-10 max-w-md">
              Number Cruncher Tax Specialist is ready to assist you with your professional accounting and taxation needs. Reach out to our team today.
            </p>

            <div className="space-y-4">
              {/* Phone */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#1a2a3a] border border-[#1a3a6c] flex items-center justify-center text-[#c9a227] flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.69 5 2 2 0 0 1 3.66 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.6a16 16 0 0 0 6 6l1.27-.73a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] text-[#c9a227] font-bold tracking-[0.2em] uppercase mb-0.5">Phone Number</p>
                  <a href="tel:0648945327" className="text-white font-black text-xl hover:text-[#c9a227] transition-colors">064 894 5327</a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#1a2a3a] border border-[#1a3a6c] flex items-center justify-center text-[#c9a227] flex-shrink-0">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] text-[#c9a227] font-bold tracking-[0.2em] uppercase mb-0.5">Email Address</p>
                  <a href="mailto:siwapostfast@gmail.com" className="text-white font-bold hover:text-[#c9a227] transition-colors">siwapostfast@gmail.com</a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-[#1a2a3a] border border-[#1a3a6c] flex items-center justify-center text-[#c9a227] flex-shrink-0 mt-1">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <p className="text-[10px] text-[#c9a227] font-bold tracking-[0.2em] uppercase mb-0.5">Office Location</p>
                  <p className="text-white font-bold text-sm leading-relaxed">71 Hawthorne Street,<br />Kokstad, 4700, South Africa</p>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/27648945327"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-[#c9a227] hover:bg-[#b8911f] text-black font-bold text-[11px] tracking-[0.2em] uppercase px-6 py-4 transition-colors duration-200 mt-4"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.132.558 4.13 1.528 5.862L0 24l6.336-1.508A11.934 11.934 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.782 9.782 0 0 1-4.993-1.366l-.358-.212-3.761.895.923-3.65-.232-.374A9.779 9.779 0 0 1 2.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
                </svg>
                CONTACT ON WHATSAPP
              </a>
            </div>
          </div>

          {/* Right: Form */}
          <div
            ref={right.ref}
            className="transition-all duration-700 delay-150"
            style={{
              opacity: right.isVisible ? 1 : 0,
              transform: right.isVisible ? "translateX(0)" : "translateX(30px)",
              transitionDelay: "150ms",
            }}
          >
            <div className="bg-white p-8 sm:p-10">
              <h3 className="text-2xl font-black text-gray-900 mb-8 uppercase tracking-tight leading-tight">
                Send An<br />Institutional<br />Inquiry
              </h3>

              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-[#c9a227] flex items-center justify-center mx-auto mb-4">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                      <path d="m9 12 2 2 4-4" />
                      <circle cx="12" cy="12" r="10" />
                    </svg>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">Inquiry Submitted!</h4>
                  <p className="text-gray-500 text-sm">We'll get back to you within 24 hours.</p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", inquiryType: "Tax Consulting", message: "" }); }}
                    className="mt-6 text-sm text-[#c9a227] hover:underline"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] font-bold tracking-[0.25em] uppercase text-gray-500 mb-2">Full Name</label>
                      <input
                        type="text"
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        required
                        className="w-full border-0 border-b-2 border-gray-200 focus:border-[#c9a227] outline-none py-2.5 text-sm text-gray-900 placeholder:text-gray-300 bg-transparent transition-colors duration-200"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold tracking-[0.25em] uppercase text-gray-500 mb-2">Email Address</label>
                      <input
                        type="email"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                        className="w-full border-0 border-b-2 border-gray-200 focus:border-[#c9a227] outline-none py-2.5 text-sm text-gray-900 placeholder:text-gray-300 bg-transparent transition-colors duration-200"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold tracking-[0.25em] uppercase text-gray-500 mb-2">Inquiry Type</label>
                    <select
                      value={form.inquiryType}
                      onChange={(e) => setForm({ ...form, inquiryType: e.target.value })}
                      className="w-full border-0 border-b-2 border-gray-200 focus:border-[#c9a227] outline-none py-2.5 text-sm text-gray-900 bg-transparent transition-colors duration-200 cursor-pointer"
                    >
                      {inquiryTypes.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold tracking-[0.25em] uppercase text-gray-500 mb-2">Message</label>
                    <textarea
                      placeholder="How can we assist your business?"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      rows={4}
                      required
                      className="w-full border-0 border-b-2 border-gray-200 focus:border-[#c9a227] outline-none py-2.5 text-sm text-gray-900 placeholder:text-gray-300 bg-transparent transition-colors duration-200 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#0d1b2a] hover:bg-[#0d2244] disabled:opacity-60 text-white font-bold text-[11px] tracking-[0.25em] uppercase py-4 flex items-center justify-center gap-3 transition-colors duration-200"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        SENDING...
                      </>
                    ) : (
                      <>
                        SUBMIT INQUIRY
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <line x1="22" y1="2" x2="11" y2="13" />
                          <polygon points="22 2 15 22 11 13 2 9 22 2" />
                        </svg>
                      </>
                    )}
                  </button>

                  <p className="text-center text-[10px] text-gray-400 tracking-[0.15em] uppercase">
                    Security: All financial communications are strictly confidential.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Google Maps */}
        <div
          ref={map.ref}
          className="transition-all duration-700"
          style={{
            opacity: map.isVisible ? 1 : 0,
            transform: map.isVisible ? "translateY(0)" : "translateY(24px)",
          }}
        >
          <div className="relative overflow-hidden">
            <iframe
              title="Office Location - 71 Hawthorne Street Kokstad"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3443.529!2d29.425!3d-30.5516!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDMzJzA2LjEiUyAyOcKwMjUnMzAuMCJF!5e0!3m2!1sen!2sza!4v1"
              width="100%"
              height="380"
              style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) saturate(0.7)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2">
              <a
                href="https://maps.google.com/?q=71+Hawthorne+Street+Kokstad+South+Africa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-white/95 text-gray-900 font-bold text-sm px-6 py-3 shadow-xl hover:bg-[#c9a227] hover:text-black transition-colors duration-200"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="2" className="group-hover:stroke-black">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                Visit our Office in Kokstad
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
