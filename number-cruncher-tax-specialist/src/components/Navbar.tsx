import { useState, useEffect } from "react";

const navLinks = [
  { label: "Home", href: "home" },
  { label: "About", href: "about" },
  { label: "Services", href: "services" },
  { label: "Compliance", href: "compliance" },
  { label: "Contact", href: "contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      // Track active section
      const sections = navLinks.map((l) => l.href);
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled
          ? "bg-[#0d1b2a]/98 backdrop-blur-md shadow-[0_2px_30px_rgba(0,0,0,0.4)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 bg-[#c9a227] flex items-center justify-center flex-shrink-0 transition-transform duration-200 group-hover:scale-105">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="14" rx="1" />
                <path d="M7 7h2v2H7zM11 7h2v2h-2zM15 7h2v2h-2zM7 11h2v2H7zM11 11h2v2h-2zM15 11h2v2h-2z" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-[13px] font-black tracking-widest">
                <span className="text-white">NUMBER </span>
                <span className="text-[#c9a227]">CRUNCHER</span>
              </div>
              <div className="text-[9px] text-gray-400 tracking-[0.3em] uppercase">Tax Specialist</div>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`text-[12px] font-medium tracking-wide transition-colors duration-200 relative ${
                  activeSection === link.href
                    ? "text-white"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {link.label}
                {activeSection === link.href && (
                  <span className="absolute -bottom-1 left-0 right-0 h-px bg-[#c9a227]" />
                )}
              </button>
            ))}
            <button
              onClick={() => handleNavClick("contact")}
              className="bg-[#0d2244] hover:bg-[#1a3a6c] text-white text-[11px] font-bold tracking-[0.15em] uppercase px-5 py-2.5 border border-[#1a3a6c] hover:border-[#2a4a7c] transition-all duration-200"
            >
              BOOK CONSULTATION
            </button>
          </nav>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 text-gray-300 hover:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span className={`block h-0.5 bg-current transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-0.5 bg-current transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
              <span className={`block h-0.5 bg-current transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-400 overflow-hidden ${menuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0"}`}
      >
        <div className="bg-[#0a1520] border-t border-[#1a3a6c]/50 px-6 pt-4 pb-2">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="w-full flex items-center gap-4 py-4 border-b border-[#1a3a6c]/30 text-left"
            >
              <span className="w-2 h-2 rounded-full border border-[#c9a227]/60" />
              <span className="text-[12px] font-bold text-gray-300 hover:text-white tracking-[0.2em] uppercase">
                {link.label}
              </span>
            </button>
          ))}
        </div>

        {/* Global Presence */}
        <div className="bg-[#070f1a] px-6 py-8 border-t border-[#1a3a6c]/30">
          <h3 className="text-[#c9a227] text-[10px] font-bold tracking-[0.3em] uppercase mb-5">Global Presence</h3>
          <div className="mb-5">
            <p className="text-[10px] text-[#c9a227] tracking-[0.25em] uppercase mb-1.5">Headquarters</p>
            <p className="text-sm text-gray-300">71 Hawthorne Street, Kokstad, 4700, South Africa</p>
          </div>
          <div>
            <p className="text-[10px] text-[#c9a227] tracking-[0.25em] uppercase mb-1.5">Institutional Support</p>
            <p className="text-sm text-gray-300">Phone: 064 894 5327</p>
            <p className="text-sm text-gray-300">Email: siwapostfast@gmail.com</p>
          </div>
          <button
            onClick={() => handleNavClick("contact")}
            className="mt-6 w-full bg-[#c9a227] hover:bg-[#b8911f] text-black font-bold text-[11px] tracking-[0.2em] uppercase py-3.5 transition-colors duration-200"
          >
            BOOK CONSULTATION
          </button>
        </div>
      </div>
    </header>
  );
}
