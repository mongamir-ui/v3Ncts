import { useScrollAnimation, useStaggerAnimation } from "@/hooks/use-scroll-animation";

const services = [
  {
    num: "01",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: "Accounting & Bookkeeping",
    desc: "Professional recording of financial transactions, payroll management, and comprehensive financial statement preparation to keep your business running smoothly.",
  },
  {
    num: "02",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 14s1.5 2 4 2 4-2 4-2" />
        <line x1="9" y1="9" x2="9.01" y2="9" />
        <line x1="15" y1="9" x2="15.01" y2="9" />
      </svg>
    ),
    title: "Tax Services & SARS Compliance",
    desc: "Expert taxation advice, income tax planning, VAT returns, and full SARS representation to ensure maximum efficiency and compliance.",
  },
  {
    num: "03",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <line x1="12" y1="12" x2="12" y2="16" />
        <line x1="10" y1="14" x2="14" y2="14" />
      </svg>
    ),
    title: "Financial Advisory",
    desc: "Strategic financial planning, budget analysis, and advisory services tailored to help you navigate complex financial landscapes and achieve long-term growth.",
  },
  {
    num: "04",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18" />
        <path d="M9 21V9" />
      </svg>
    ),
    title: "CIPC Services",
    desc: "Complete company registration, amendments, and compliance with the Companies and Intellectual Property Commission of South Africa.",
  },
  {
    num: "05",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
    title: "COIDA Services",
    desc: "Full assistance with Compensation for Occupational Injuries and Diseases Act compliance, including registrations and annual letter of good standing.",
  },
];

export default function Services() {
  const header = useScrollAnimation(0.2);
  const { ref: gridRef, visibleItems } = useStaggerAnimation(6, 0.05);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="services" className="bg-[#0d1b2a]">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-24 pb-10">
        <div
          ref={header.ref}
          className="transition-all duration-700"
          style={{
            opacity: header.isVisible ? 1 : 0,
            transform: header.isVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          <div className="inline-flex items-center gap-2 border border-[#c9a227]/50 rounded-sm px-3 py-1.5 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a227]" />
            <span className="text-[10px] text-[#c9a227] font-bold tracking-[0.25em] uppercase">Consulting Services</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-end">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.05]">
              Strategic Financial<br />
              Solutions<br />
              For{" "}
              <em className="text-[#c9a227] not-italic font-black">Business Excellence</em>
            </h2>
            <p className="text-gray-400 text-base leading-relaxed border-l-2 border-[#c9a227] pl-6 lg:mb-1">
              Our structured service delivery model ensures that your business remains compliant, accurate, and strategically positioned for growth in any financial landscape.
            </p>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pb-12">
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1a3a6c]/20"
        >
          {services.map((service, i) => (
            <div
              key={service.num}
              className="bg-[#0d1b2a] border border-[#1a3a6c]/40 p-8 relative group hover:bg-[#0a2240] transition-all duration-300 cursor-default"
              style={{
                opacity: visibleItems[i] ? 1 : 0,
                transform: visibleItems[i] ? "translateY(0)" : "translateY(32px)",
                transition: `opacity 0.5s ease ${i * 80}ms, transform 0.5s ease ${i * 80}ms, background-color 0.3s ease`,
              }}
            >
              {/* Large faded number */}
              <div className="absolute top-4 right-5 text-[72px] font-black text-[#1a3a6c]/60 group-hover:text-[#c9a227]/10 leading-none select-none transition-colors duration-300">
                {service.num}
              </div>

              {/* Icon box */}
              <div className="w-12 h-12 bg-[#0d2244] border border-[#c9a227]/30 flex items-center justify-center text-[#c9a227] mb-6 group-hover:bg-[#c9a227] group-hover:text-black transition-all duration-300">
                {service.icon}
              </div>

              <h3 className="text-[17px] font-black text-white mb-3 pr-14 leading-snug">{service.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed mb-8">{service.desc}</p>

              <button
                onClick={scrollToContact}
                className="flex items-center gap-1.5 text-[11px] text-[#c9a227] font-bold tracking-[0.2em] uppercase group-hover:gap-3 transition-all duration-200"
              >
                CONSULT EXPERT <span className="text-base">›</span>
              </button>

              {/* Dot accent */}
              <div className="absolute bottom-6 right-6 w-2 h-2 rounded-full bg-[#1a3a6c]/60 group-hover:bg-[#c9a227]/40 transition-colors duration-300" />
            </div>
          ))}

          {/* CTA Card */}
          <div
            className="bg-[#c9a227] p-8 flex flex-col justify-center"
            style={{
              opacity: visibleItems[5] ? 1 : 0,
              transform: visibleItems[5] ? "translateY(0)" : "translateY(32px)",
              transition: `opacity 0.5s ease ${5 * 80}ms, transform 0.5s ease ${5 * 80}ms`,
            }}
          >
            <h3 className="text-3xl font-black text-black leading-tight mb-4">
              NEED<br />EXPERT<br />ADVICE?
            </h3>
            <p className="text-black/65 text-sm mb-8 leading-relaxed">
              Book your free initial consultation with our senior tax consultant.
            </p>
            <button
              onClick={scrollToContact}
              className="bg-[#0d1b2a] hover:bg-[#0d2244] text-white text-[11px] font-bold tracking-[0.2em] uppercase py-3.5 px-6 flex items-center justify-center gap-2.5 transition-colors duration-200"
            >
              GET STARTED
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 8l4 4-4 4" />
                <path d="M8 12h8" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
