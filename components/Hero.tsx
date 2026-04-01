import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen bg-[#0F0C09] flex flex-col justify-center overflow-hidden pt-16"
    >
      {/* Background texture overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, #C8472A 0%, transparent 50%),
                           radial-gradient(circle at 80% 20%, #C9963A 0%, transparent 40%)`,
        }}
        aria-hidden="true"
      />

      {/* Decorative line top */}
      <div className="absolute top-24 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9963A]/30 to-transparent" aria-hidden="true" />

      <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-20 md:py-28 flex flex-col lg:flex-row items-center gap-16">
        {/* Text content */}
        <div className="flex-1 text-center lg:text-left">
          {/* Eyebrow tag */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#C9963A]/40 text-[#C9963A] text-xs sm:text-sm font-medium tracking-widest uppercase mb-8">
            <Sparkles size={14} />
            Educación financiera feminista
          </div>

          {/* Main headline */}
          <h1 className="font-display font-bold text-[#F4EFE4] text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tight mb-6 text-balance">
            El dinero{" "}
            <em className="not-italic text-[#C8472A]">siempre</em>
            <br />
            fue tuyo.
          </h1>

          {/* Subheadline */}
          <p className="text-[#F4EFE4]/70 text-lg sm:text-xl md:text-2xl font-light leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0 text-balance">
            Finanzas femeninas, holísticas y sin vergüenza.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <a
              href="#quiz"
              className="group inline-flex items-center justify-center gap-2 px-8 py-4 bg-[#C8472A] text-[#F4EFE4] text-base font-semibold rounded-full hover:bg-[#e05a3a] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C8472A] focus:ring-offset-2 focus:ring-offset-[#0F0C09] shadow-lg shadow-[#C8472A]/20"
            >
              Haz el quiz
              <ArrowRight
                size={18}
                className="group-hover:translate-x-1 transition-transform duration-200"
              />
            </a>
            <a
              href="#newsletter"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-[#F4EFE4]/30 text-[#F4EFE4] text-base font-medium rounded-full hover:bg-[#F4EFE4]/5 hover:border-[#F4EFE4]/60 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#F4EFE4]/50"
            >
              Únete a la carta
            </a>
          </div>

          {/* Social proof */}
          <p className="mt-10 text-[#F4EFE4]/40 text-sm">
            Más de{" "}
            <span className="text-[#C9963A] font-semibold">2,400 mujeres</span>{" "}
            ya están construyendo su libertad financiera.
          </p>
        </div>

        {/* Visual card element */}
        <div className="flex-shrink-0 w-full max-w-sm lg:max-w-xs xl:max-w-sm">
          <div className="relative">
            {/* Main card */}
            <div className="bg-[#F4EFE4] rounded-2xl p-8 shadow-2xl shadow-black/40">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#C8472A] flex items-center justify-center">
                  <span className="text-white text-lg">✦</span>
                </div>
                <div>
                  <p className="text-[#0F0C09] font-semibold text-sm">Tu perfil financiero</p>
                  <p className="text-[#0F0C09]/50 text-xs">3 minutos · Gratis</p>
                </div>
              </div>

              <p className="font-display text-[#0F0C09] text-2xl font-bold leading-tight mb-6">
                ¿Cuál es tu<br />
                <span className="text-[#C8472A]">tipo financiero</span>?
              </p>

              {/* Quiz options preview */}
              <div className="space-y-3 mb-6">
                {["La Curiosa", "La Activada", "La Estratega"].map((tipo, i) => (
                  <div
                    key={tipo}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-colors ${
                      i === 1
                        ? "border-[#C8472A] bg-[#C8472A]/5"
                        : "border-[#0F0C09]/10 bg-white/50"
                    }`}
                  >
                    <div
                      className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                        i === 1
                          ? "border-[#C8472A]"
                          : "border-[#0F0C09]/20"
                      }`}
                    >
                      {i === 1 && (
                        <div className="w-2 h-2 rounded-full bg-[#C8472A]" />
                      )}
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        i === 1 ? "text-[#C8472A]" : "text-[#0F0C09]/60"
                      }`}
                    >
                      {tipo}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href="#quiz"
                className="w-full inline-flex justify-center items-center gap-2 py-3.5 bg-[#0F0C09] text-[#F4EFE4] text-sm font-semibold rounded-xl hover:bg-[#C8472A] transition-colors duration-200"
              >
                Empezar quiz
                <ArrowRight size={16} />
              </a>
            </div>

            {/* Floating accent */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-[#C9963A] rounded-full flex items-center justify-center shadow-lg" aria-hidden="true">
              <span className="font-display font-bold text-[#0F0C09] text-xs text-center leading-tight">
                100%<br />gratis
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 80L60 70C120 60 240 40 360 33.3C480 27 600 33 720 40C840 47 960 53 1080 50C1200 47 1320 33 1380 26.7L1440 20V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z"
            fill="#F4EFE4"
          />
        </svg>
      </div>
    </section>
  );
}
