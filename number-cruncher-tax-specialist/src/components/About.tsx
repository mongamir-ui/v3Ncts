import { useScrollAnimation, useStaggerAnimation } from "@/hooks/use-scroll-animation";

const strengths = [
  { title: "Compliance Authority", desc: "Navigating complex South African regulations with absolute precision." },
  { title: "Analytical Competence", desc: "Data-driven insights that drive business performance and growth." },
  { title: "Professional Expertise", desc: "A decade of specialized experience in taxation and financial consulting." },
  { title: "Reliable Support", desc: "Dedicated advisory that understands your specific financial context." },
];

const credentials = [
  "BCom Degree — UNISA",
  "Honours in Taxation — UNISA",
  "Professional Accountant (SA)",
  "Commissioner of Oaths",
  "Professional Tax Practitioner (SA)",
];

export default function About() {
  const heading = useScrollAnimation(0.2);
  const director = useScrollAnimation(0.1);
  const { ref: strengthsRef, visibleItems } = useStaggerAnimation(4, 0.15);

  return (
    <section id="about" className="bg-white">
      {/* Who We Are */}
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-24 text-center">
        <div
          ref={heading.ref}
          className="transition-all duration-700"
          style={{
            opacity: heading.isVisible ? 1 : 0,
            transform: heading.isVisible ? "translateY(0)" : "translateY(30px)",
          }}
        >
          <p className="text-[#c9a227] text-[10px] font-bold tracking-[0.4em] uppercase mb-4">Who We Are</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 max-w-3xl mx-auto leading-tight mb-5">
            A serious professional advisory firm delivering expert financial solutions.
          </h2>
          <div className="w-14 h-[3px] bg-[#c9a227] mx-auto mb-7" />
          <p className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Number Cruncher Tax Specialist is a trusted accounting and taxation firm serving clients with compliant and structured financial solutions. We prioritize accuracy, regulatory compliance, and long-term financial health.
          </p>
        </div>
      </div>

      {/* Strengths Grid */}
      <div className="border-t border-gray-100">
        <div
          ref={strengthsRef}
          className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-12"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {strengths.map((s, i) => (
              <div
                key={s.title}
                className="p-6 border border-gray-100 hover:border-[#c9a227]/40 hover:shadow-md transition-all duration-300"
                style={{
                  opacity: visibleItems[i] ? 1 : 0,
                  transform: visibleItems[i] ? "translateY(0)" : "translateY(24px)",
                  transition: "opacity 0.5s ease, transform 0.5s ease, box-shadow 0.3s ease, border-color 0.3s ease",
                }}
              >
                <h3 className="text-[15px] font-black text-gray-900 mb-2">{s.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Director Profile */}
      <div className="bg-[#0d1b2a]">
        <div
          ref={director.ref}
          className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Photo */}
            <div
              className="transition-all duration-800"
              style={{
                opacity: director.isVisible ? 1 : 0,
                transform: director.isVisible ? "translateX(0)" : "translateX(-40px)",
                transitionDuration: "800ms",
              }}
            >
              <div className="relative max-w-sm mx-auto lg:mx-0">
                <div className="absolute -top-3 -left-3 w-full h-full border border-[#c9a227]/30" />
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src="/director.jpg"
                    alt="Mr S. Mphehlo - Director & Founder"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="absolute -bottom-3 -right-3 w-full h-full border border-[#c9a227]/20" />
              </div>
            </div>

            {/* Info */}
            <div
              className="transition-all duration-800 delay-200"
              style={{
                opacity: director.isVisible ? 1 : 0,
                transform: director.isVisible ? "translateX(0)" : "translateX(40px)",
                transitionDuration: "800ms",
                transitionDelay: "200ms",
              }}
            >
              <div className="inline-flex items-center gap-2 border border-[#c9a227]/40 rounded-full px-3 py-1 mb-6">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="2">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 8v4l3 3" />
                </svg>
                <span className="text-[10px] text-[#c9a227] font-bold tracking-[0.2em] uppercase">Executive Leadership</span>
              </div>

              <h3 className="text-4xl sm:text-5xl font-black text-white mb-2">Mr S. Mphehlo</h3>
              <p className="text-[#c9a227] text-[11px] font-bold tracking-[0.3em] uppercase mb-10">Director & Founder</p>

              {/* Credentials */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="2">
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                    <path d="M6 12v5c3 3 9 3 12 0v-5" />
                  </svg>
                  <span className="text-[10px] text-[#c9a227] font-bold tracking-[0.25em] uppercase">Academic Credentials</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {credentials.map((cred) => (
                    <div key={cred} className="flex items-center gap-2.5">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="2.5">
                        <circle cx="12" cy="12" r="10" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                      <span className="text-sm text-gray-300">{cred}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="2">
                    <rect x="2" y="7" width="20" height="14" rx="2" />
                    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
                  </svg>
                  <span className="text-[10px] text-[#c9a227] font-bold tracking-[0.25em] uppercase">Professional Experience</span>
                </div>
                <div className="space-y-4">
                  {[
                    { years: "6", label: "6 years experience before qualifying as an accountant" },
                    { years: "8", label: "8 years experience after qualifying as an accountant" },
                  ].map(({ years, label }) => (
                    <div key={years} className="flex items-center gap-5 border-b border-[#1a3a6c]/40 pb-4">
                      <span className="text-4xl font-black text-[#c9a227] leading-none w-10 flex-shrink-0">{years}</span>
                      <p className="text-sm text-gray-400 leading-relaxed">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
