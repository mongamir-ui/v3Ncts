import { useScrollAnimation } from "@/hooks/use-scroll-animation";

export default function Footer() {
  const footer = useScrollAnimation(0.1);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const navLinks = [
    { label: "About", id: "about" },
    { label: "Services", id: "services" },
    { label: "Compliance", id: "compliance" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <footer className="bg-[#070f1a] border-t border-[#1a3a6c]/40">
      <div
        ref={footer.ref}
        className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-16 transition-all duration-700"
        style={{
          opacity: footer.isVisible ? 1 : 0,
          transform: footer.isVisible ? "translateY(0)" : "translateY(20px)",
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 bg-[#c9a227] flex items-center justify-center flex-shrink-0">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5">
                  <rect x="3" y="3" width="18" height="14" rx="1" />
                  <path d="M7 7h2v2H7zM11 7h2v2h-2zM15 7h2v2h-2zM7 11h2v2H7zM11 11h2v2h-2z" />
                </svg>
              </div>
              <div>
                <div className="text-[13px] font-black tracking-widest">
                  <span className="text-white">NUMBER </span>
                  <span className="text-[#c9a227]">CRUNCHER</span>
                </div>
                <div className="text-[9px] text-gray-500 tracking-[0.3em] uppercase">Tax Specialist</div>
              </div>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Professional accounting, taxation, and compliance solutions for individuals and businesses in South Africa.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[10px] font-bold text-[#c9a227] tracking-[0.3em] uppercase mb-5">Navigation</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollTo(link.id)}
                    className="flex items-center gap-2.5 text-[12px] text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    <span className="w-1.5 h-1.5 rounded-full border border-[#c9a227]/50" />
                    {link.label.toUpperCase()}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Global Presence */}
          <div>
            <h4 className="text-[10px] font-bold text-[#c9a227] tracking-[0.3em] uppercase mb-5">Global Presence</h4>
            <div>
              <p className="text-[10px] text-[#c9a227] tracking-[0.2em] uppercase mb-2">Headquarters</p>
              <p className="text-sm text-gray-400 leading-relaxed">71 Hawthorne Street,<br />Kokstad, 4700,<br />South Africa</p>
            </div>
          </div>

          {/* Institutional Support */}
          <div>
            <h4 className="text-[10px] font-bold text-[#c9a227] tracking-[0.3em] uppercase mb-5">Institutional Support</h4>
            <div className="space-y-3">
              <a href="tel:0648945327" className="flex items-start gap-2 text-sm text-gray-400 hover:text-white transition-colors duration-200">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 flex-shrink-0">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.5 19.79 19.79 0 0 1 1.69 5 2 2 0 0 1 3.66 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.6a16 16 0 0 0 6 6l1.27-.73a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Phone: 064 894 5327
              </a>
              <a href="mailto:siwapostfast@gmail.com" className="flex items-start gap-2 text-sm text-gray-400 hover:text-white transition-colors duration-200">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="mt-0.5 flex-shrink-0">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
                siwapostfast@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-[#1a3a6c]/40 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[11px] text-gray-600 tracking-widest uppercase">
            © 2026 Number Cruncher Tax Specialist
          </p>
          <div className="flex items-center gap-6">
            <button className="text-[11px] text-gray-600 hover:text-white transition-colors duration-200 tracking-widest uppercase">
              Privacy Policy
            </button>
            <button className="text-[11px] text-gray-600 hover:text-white transition-colors duration-200 tracking-widest uppercase">
              Terms of Service
            </button>
          </div>
        </div>
      </div>

      {/* Back to top */}
      <div className="border-t border-[#1a3a6c]/40">
        <button
          onClick={scrollToTop}
          className="w-full py-4 flex items-center justify-center gap-3 text-[10px] text-gray-600 hover:text-white hover:bg-[#0d1b2a] transition-all duration-200 tracking-[0.3em] uppercase"
        >
          BACK TO TOP
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="19" x2="12" y2="5" />
            <polyline points="5 12 12 5 19 12" />
          </svg>
        </button>
      </div>
    </footer>
  );
}
