import { useScrollAnimation, useStaggerAnimation } from "@/hooks/use-scroll-animation";

const complianceItems = [
  {
    title: "SARS Tax Compliance",
    desc: "Full SARS registration, tax clearance certificates, and comprehensive compliance management to keep your business in good standing with the South African Revenue Service.",
    points: ["Income Tax Registration", "VAT Registration & Returns", "PAYE Registration", "Tax Clearance Certificates"],
  },
  {
    title: "CIPC Company Compliance",
    desc: "Keep your company registration up to date with all CIPC requirements, from initial registration to annual returns and company amendments.",
    points: ["Company Registration", "Annual Returns", "Director Amendments", "Share Certificate Issuance"],
  },
  {
    title: "COIDA Compliance",
    desc: "Ensure full compliance with the Compensation for Occupational Injuries and Diseases Act, protecting your employees and your business.",
    points: ["COIDA Registration", "Annual ROE Submissions", "Letter of Good Standing", "Claims Assistance"],
  },
  {
    title: "UIF & Labour Compliance",
    desc: "Complete Unemployment Insurance Fund registration and compliance, ensuring your business meets all employment regulatory requirements.",
    points: ["UIF Registration", "Monthly Declarations", "Labour Act Compliance", "Employment Contracts"],
  },
];

export default function Compliance() {
  const header = useScrollAnimation(0.2);
  const { ref: gridRef, visibleItems } = useStaggerAnimation(4, 0.1);
  const cta = useScrollAnimation(0.3);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="compliance" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div
          ref={header.ref}
          className="text-center mb-16 transition-all duration-700"
          style={{
            opacity: header.isVisible ? 1 : 0,
            transform: header.isVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          <p className="text-[#c9a227] text-[10px] font-bold tracking-[0.4em] uppercase mb-3">Regulatory Compliance</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 mb-5">
            Full-Spectrum Compliance<br />Solutions
          </h2>
          <div className="w-14 h-[3px] bg-[#c9a227] mx-auto mb-5" />
          <p className="text-gray-500 text-base max-w-xl mx-auto leading-relaxed">
            We manage all South African regulatory requirements so you can focus on growing your business without compliance worries.
          </p>
        </div>

        {/* Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12"
        >
          {complianceItems.map((item, i) => (
            <div
              key={item.title}
              className="border border-gray-100 hover:border-[#c9a227]/40 p-8 group hover:shadow-lg transition-all duration-300"
              style={{
                opacity: visibleItems[i] ? 1 : 0,
                transform: visibleItems[i] ? "translateY(0)" : "translateY(28px)",
                transition: `opacity 0.5s ease ${i * 100}ms, transform 0.5s ease ${i * 100}ms, box-shadow 0.3s ease, border-color 0.3s ease`,
              }}
            >
              <div className="flex items-start justify-between mb-5">
                <div className="w-11 h-11 bg-[#0d1b2a] text-white flex items-center justify-center text-xs font-black tracking-wider">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="text-4xl font-black text-gray-100 group-hover:text-[#c9a227]/15 transition-colors duration-300 select-none">
                  {String(i + 1).padStart(2, "0")}
                </div>
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-3">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-5">{item.desc}</p>
              <ul className="space-y-2">
                {item.points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5 text-sm text-gray-600">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="2.5">
                      <path d="m9 12 2 2 4-4" />
                      <circle cx="12" cy="12" r="10" />
                    </svg>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          ref={cta.ref}
          className="bg-[#0d1b2a] p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6 transition-all duration-700"
          style={{
            opacity: cta.isVisible ? 1 : 0,
            transform: cta.isVisible ? "translateY(0)" : "translateY(24px)",
          }}
        >
          <div>
            <h3 className="text-2xl font-black text-white mb-2">Ensure Your Business is Fully Compliant</h3>
            <p className="text-gray-400 text-sm">Let our experts handle all your compliance requirements with precision and care.</p>
          </div>
          <button
            onClick={scrollToContact}
            className="flex-shrink-0 bg-[#c9a227] hover:bg-[#b8911f] text-black font-bold text-[11px] tracking-[0.2em] uppercase px-8 py-4 transition-colors duration-200 flex items-center gap-2"
          >
            GET COMPLIANT NOW <span className="text-base">→</span>
          </button>
        </div>
      </div>
    </section>
  );
}
