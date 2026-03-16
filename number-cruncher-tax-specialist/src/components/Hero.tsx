import { useEffect, useState } from "react";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background - dark blue with building silhouette */}
      <div className="absolute inset-0 bg-[#0d1b2a]" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(201,162,39,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(201,162,39,0.8) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Right side building image effect - CSS gradient overlay */}
      <div
        className="absolute right-0 top-0 bottom-0 w-[55%] hidden lg:block"
        style={{
          background: "linear-gradient(90deg, #0d1b2a 0%, transparent 30%), linear-gradient(135deg, #0d2244 0%, #0d1b2a 100%)",
          opacity: 0.9,
        }}
      />

      {/* Gold accent lines - right side */}
      <div className="absolute right-[28%] top-[35%] hidden lg:block">
        <div
          className="transition-all duration-[1500ms] ease-out"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "none" : "scale(0)",
          }}
        >
          <div className="relative">
            <div className="w-32 h-px bg-[#c9a227]/70" />
            <div className="absolute top-0 right-0 w-px h-32 bg-[#c9a227]/70" />
          </div>
        </div>
      </div>

      {/* SCROLL text */}
      <div
        className="absolute right-[42%] bottom-16 hidden lg:flex flex-col items-center gap-2 transition-all duration-1000 delay-700"
        style={{ opacity: loaded ? 1 : 0 }}
      >
        <div className="w-24 h-px bg-[#c9a227]/50" />
        <span className="text-[9px] tracking-[0.4em] text-gray-400 uppercase writing-mode-vertical">SCROLL</span>
        <div className="w-24 h-px bg-[#c9a227]/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 pt-28 pb-20 w-full">
        <div className="max-w-2xl">
          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 border border-[#c9a227]/60 rounded-full px-4 py-1.5 mb-10 transition-all duration-700"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(20px)",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#c9a227]" />
            <span className="text-[10px] text-[#c9a227] font-bold tracking-[0.2em] uppercase">
              Trusted Consulting Partner
            </span>
          </div>

          {/* Headline */}
          <div className="overflow-hidden mb-2">
            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] transition-all duration-700 delay-150"
              style={{
                opacity: loaded ? 1 : 0,
                transform: loaded ? "translateY(0)" : "translateY(40px)",
              }}
            >
              <span className="text-white">Precision </span>
              <span className="text-[#c9a227]">Accounting</span>
              <span className="text-white"> and</span>
            </h1>
          </div>
          <div className="overflow-hidden">
            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-black leading-[1.05] mb-6 transition-all duration-700 delay-200"
              style={{
                opacity: loaded ? 1 : 0,
                transform: loaded ? "translateY(0)" : "translateY(40px)",
              }}
            >
              <span className="text-white">Tax Advisory Services</span>
            </h1>
          </div>

          {/* Description */}
          <p
            className="text-gray-400 text-base sm:text-lg max-w-lg mb-10 leading-relaxed transition-all duration-700 delay-300"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(20px)",
            }}
          >
            Number Cruncher Tax Specialist provides professional accounting, taxation, and compliance solutions for individuals and businesses.
          </p>

          {/* Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-[400ms]"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(20px)",
            }}
          >
            <button
              onClick={() => scrollTo("contact")}
              className="bg-[#c9a227] hover:bg-[#b8911f] text-black font-bold text-[11px] tracking-[0.2em] uppercase px-8 py-4 transition-colors duration-200 flex items-center justify-center gap-3"
            >
              BOOK CONSULTATION
              <span className="text-lg">→</span>
            </button>
            <button
              onClick={() => scrollTo("services")}
              className="border border-gray-600 hover:border-gray-300 text-white font-bold text-[11px] tracking-[0.2em] uppercase px-8 py-4 transition-colors duration-200 flex items-center justify-center gap-3"
            >
              OUR SERVICES
              <span className="text-lg">›</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
