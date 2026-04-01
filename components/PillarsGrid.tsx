const pillars = [
  {
    number: "01",
    icon: "🧠",
    title: "Mentalidad",
    description:
      "Desmontar las creencias limitantes sobre el dinero que te pusieron desde niña. Porque todo cambio financiero empieza en la cabeza.",
  },
  {
    number: "02",
    icon: "💸",
    title: "Flujo de caja",
    description:
      "Entender a dónde va tu dinero cada mes. Presupuestos que se adaptan a tu vida real, no a la vida de alguien más.",
  },
  {
    number: "03",
    icon: "🛡️",
    title: "Protección",
    description:
      "Seguros, fondos de emergencia, y todo lo que te da estabilidad cuando la vida se pone rara. Porque pasa.",
  },
  {
    number: "04",
    icon: "📉",
    title: "Deuda estratégica",
    description:
      "No toda deuda es mala. Aprende cuándo endeudarte con inteligencia y cómo salir cuando es una trampa.",
  },
  {
    number: "05",
    icon: "📈",
    title: "Inversión",
    description:
      "Desde fondos indexados hasta bienes raíces. Sin tecnicismos innecesarios ni productos que solo benefician al vendedor.",
  },
  {
    number: "06",
    icon: "🏛️",
    title: "Retiro & legado",
    description:
      "Pensar en tu futuro sin que te dé pavor. Cuentas de retiro, planificación a largo plazo, y dejar algo para quien amas.",
  },
  {
    number: "07",
    icon: "⚖️",
    title: "Finanzas en pareja",
    description:
      "Dinero y relaciones. Cómo hablar de plata sin pelear, acuerdos sanos y protegerte sin sentirte culpable.",
  },
];

export default function PillarsGrid() {
  return (
    <section
      id="pilares"
      className="bg-[#F4EFE4] section-padding"
      aria-labelledby="pillars-heading"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center mb-14 md:mb-20">
          <p className="text-[#C8472A] text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4">
            El método
          </p>
          <h2
            id="pillars-heading"
            className="font-display font-bold text-[#0F0C09] text-3xl sm:text-4xl md:text-5xl leading-tight text-balance"
          >
            7 pilares para una vida financiera{" "}
            <span className="text-[#C8472A] italic">completa.</span>
          </h2>
          <p className="mt-5 text-[#0F0C09]/60 text-lg max-w-2xl mx-auto text-balance">
            No solo ahorro. No solo inversión. Un enfoque holístico que cubre todo lo que nadie te enseñó.
          </p>
        </div>

        {/* Grid: 3 cols desktop, 2 cols tablet, 1 col mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {pillars.slice(0, 6).map((pillar) => (
            <PillarCard key={pillar.number} {...pillar} />
          ))}
          {/* 7th pillar centered on last row */}
          <div className="sm:col-span-2 lg:col-span-1">
            <PillarCard {...pillars[6]} />
          </div>
        </div>
      </div>
    </section>
  );
}

function PillarCard({
  number,
  icon,
  title,
  description,
}: {
  number: string;
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <article className="group relative bg-white rounded-2xl p-7 border border-[#0F0C09]/5 hover:border-[#C8472A]/20 hover:shadow-md transition-all duration-300 overflow-hidden">
      {/* Number background decoration */}
      <span
        className="absolute top-4 right-5 font-display font-black text-7xl text-[#0F0C09]/4 leading-none select-none pointer-events-none"
        aria-hidden="true"
      >
        {number}
      </span>

      {/* Icon */}
      <div className="w-12 h-12 rounded-xl bg-[#F4EFE4] flex items-center justify-center mb-5 text-2xl transition-colors group-hover:bg-[#C8472A]/5">
        <span role="img" aria-label={title}>{icon}</span>
      </div>

      {/* Number label */}
      <p className="text-[#C8472A] text-xs font-bold tracking-widest uppercase mb-2">
        Pilar {number}
      </p>

      {/* Title */}
      <h3 className="font-display font-bold text-[#0F0C09] text-xl mb-3 leading-tight">
        {title}
      </h3>

      {/* Description */}
      <p className="text-[#0F0C09]/65 text-sm leading-relaxed">{description}</p>
    </article>
  );
}
