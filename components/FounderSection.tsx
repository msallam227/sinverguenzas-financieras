const quotes = [
  "Crecí escuchando que el dinero era un tema de hombres. Que no era elegante hablar de plata.",
  "Me tardé años en entender que esa vergüenza no era mía. Era un sistema diseñado para mantenerme fuera.",
  "Sinvergüenzas Financieras existe para que tú no pierdas esos años.",
];

export default function FounderSection() {
  return (
    <section
      id="fundadora"
      className="bg-[#F4EFE4] section-padding"
      aria-labelledby="founder-heading"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image / visual placeholder */}
          <div className="relative order-2 lg:order-1">
            {/* Photo placeholder */}
            <div className="relative w-full max-w-sm mx-auto lg:mx-0">
              <div className="aspect-[4/5] bg-[#0F0C09] rounded-2xl overflow-hidden relative">
                {/* Placeholder gradient */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(135deg, #1a1612 0%, #C8472A22 50%, #1a1612 100%)",
                  }}
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8">
                  <div className="w-20 h-20 rounded-full bg-[#C8472A]/20 border-2 border-[#C8472A]/30 flex items-center justify-center">
                    <span className="text-4xl">👩🏽</span>
                  </div>
                  <p className="text-[#F4EFE4]/30 text-sm text-center">
                    Foto de la fundadora
                  </p>
                </div>
              </div>

              {/* Floating stat card */}
              <div className="absolute -bottom-5 -right-5 bg-white rounded-2xl px-5 py-4 shadow-xl border border-[#0F0C09]/5">
                <p className="text-[#C8472A] font-display font-bold text-3xl leading-none">
                  8+
                </p>
                <p className="text-[#0F0C09]/60 text-xs mt-1 font-medium">
                  años en finanzas personales
                </p>
              </div>

              {/* Floating gold accent */}
              <div
                className="absolute -top-4 -left-4 w-14 h-14 rounded-full border-2 border-[#C9963A]"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Text content */}
          <div className="order-1 lg:order-2">
            <p className="text-[#C8472A] text-xs sm:text-sm font-semibold tracking-widest uppercase mb-5">
              La fundadora
            </p>

            <h2
              id="founder-heading"
              className="font-display font-bold text-[#0F0C09] text-3xl sm:text-4xl md:text-5xl leading-tight mb-8 text-balance"
            >
              Hola, soy{" "}
              <span className="text-[#C8472A]">la que preguntó</span>
              <br />
              lo que nadie preguntaba.
            </h2>

            {/* Quote blocks */}
            <div className="space-y-5 mb-8">
              {quotes.map((quote, i) => (
                <blockquote
                  key={i}
                  className="relative pl-5 border-l-2 border-[#C9963A]"
                >
                  <p className="text-[#0F0C09]/75 text-base leading-relaxed italic">
                    &ldquo;{quote}&rdquo;
                  </p>
                </blockquote>
              ))}
            </div>

            {/* Bio */}
            <div className="bg-[#0F0C09] rounded-2xl p-6 mb-8">
              <p className="text-[#F4EFE4]/80 text-sm leading-relaxed">
                Consultora financiera certificada, host del podcast Sinvergüenzas Financieras y
                madre de dos. He ayudado a más de{" "}
                <span className="text-[#C9963A] font-semibold">500 mujeres</span>{" "}
                a transformar su relación con el dinero — desde salir de deudas hasta crear
                portafolios de inversión.
              </p>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap gap-3">
              {[
                "✓ Certificada CFP",
                "✓ +2,400 seguidoras",
                "✓ Podcast top 50",
              ].map((badge) => (
                <span
                  key={badge}
                  className="px-4 py-2 bg-white rounded-full text-xs font-semibold text-[#0F0C09]/70 border border-[#0F0C09]/10"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
