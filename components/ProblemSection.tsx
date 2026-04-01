const stats = [
  {
    figure: "76%",
    text: "de las mujeres latinas en EE.UU. no tienen inversiones activas.",
    source: "FINRA, 2023",
  },
  {
    figure: "58%",
    text: "siente vergüenza o incomodidad al hablar de dinero con su pareja.",
    source: "Encuesta SF, 2024",
  },
  {
    figure: "2×",
    text: "más probable que una mujer jubile en pobreza respecto a un hombre.",
    source: "NWLC, 2023",
  },
  {
    figure: "82%",
    text: "nunca recibió educación financiera formal en su vida.",
    source: "CFPB, 2022",
  },
  {
    figure: "67%",
    text: "de mujeres latinas son el principal sostén económico de su hogar.",
    source: "Pew Research, 2023",
  },
  {
    figure: "91%",
    text: "dice que nadie le explicó nunca cómo funciona un fondo de inversión.",
    source: "Encuesta SF, 2024",
  },
];

export default function ProblemSection() {
  return (
    <section
      id="problema"
      className="bg-[#F4EFE4] section-padding"
      aria-labelledby="problem-heading"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Section header */}
        <div className="text-center mb-14 md:mb-20">
          <p className="text-[#C8472A] text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4">
            El problema real
          </p>
          <h2
            id="problem-heading"
            className="font-display font-bold text-[#0F0C09] text-3xl sm:text-4xl md:text-5xl leading-tight text-balance"
          >
            No es que no sepas de dinero.
            <br className="hidden sm:block" />
            <span className="text-[#C8472A]"> Es que nadie te lo enseñó.</span>
          </h2>
          <p className="mt-5 text-[#0F0C09]/60 text-lg max-w-2xl mx-auto text-balance">
            El sistema no fue diseñado pensando en ti. Estos números lo confirman.
          </p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {stats.map((stat, i) => (
            <StatCard key={i} {...stat} />
          ))}
        </div>

        {/* Bottom callout */}
        <div className="mt-14 text-center">
          <p className="text-[#0F0C09] text-xl md:text-2xl font-display font-semibold text-balance">
            La vergüenza financiera es un sistema.{" "}
            <span className="text-[#C8472A] italic">Tú no eres el problema.</span>
          </p>
        </div>
      </div>
    </section>
  );
}

function StatCard({
  figure,
  text,
  source,
}: {
  figure: string;
  text: string;
  source: string;
}) {
  return (
    <article className="group bg-white rounded-2xl p-7 shadow-sm border border-[#0F0C09]/5 hover:shadow-md hover:border-[#C8472A]/20 transition-all duration-300">
      <div className="mb-4">
        <span className="font-display font-bold text-5xl sm:text-6xl text-[#C8472A] leading-none">
          {figure}
        </span>
      </div>
      <p className="text-[#0F0C09]/80 text-base leading-relaxed mb-4">{text}</p>
      <p className="text-[#0F0C09]/35 text-xs font-medium tracking-wide">{source}</p>
    </article>
  );
}
