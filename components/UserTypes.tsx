import { ArrowRight } from "lucide-react";

const userTypes = [
  {
    name: "La Curiosa",
    emoji: "🌱",
    tagline: "Empezando a despertar",
    description:
      "Sientes que el dinero es un tema ajeno, quizás te genera ansiedad o simplemente nunca te lo explicaron. Aquí empezamos desde cero, sin juicios y sin jerga rara.",
    traits: ["Nuevas en finanzas", "Quiero entender lo básico", "Sin deudas graves (aún)"],
    accentColor: "#C9963A",
    bgColor: "#fdf8f0",
  },
  {
    name: "La Activada",
    emoji: "⚡",
    tagline: "Lista para mover ficha",
    description:
      "Ya entiendes los conceptos básicos pero sientes que no avanzas. Tienes ganas de invertir, salir de deudas o ahorrar en serio — y necesitas el plan.",
    traits: ["Entiendo lo básico", "Quiero empezar a invertir", "Busco un plan concreto"],
    accentColor: "#C8472A",
    bgColor: "#fdf2f0",
    featured: true,
  },
  {
    name: "La Estratega",
    emoji: "♟️",
    tagline: "Construyendo patrimonio",
    description:
      "Llevas tiempo en esto. Quieres optimizar impuestos, diversificar portafolio, pensar en retiro o activos alternativos. Vas en serio y buscas comunidad de alto nivel.",
    traits: ["Tengo inversiones activas", "Pienso en largo plazo", "Quiero optimizar más"],
    accentColor: "#0F0C09",
    bgColor: "#f7f5f2",
  },
];

export default function UserTypes() {
  return (
    <section
      id="tipos"
      className="bg-[#0F0C09] section-padding"
      aria-labelledby="tipos-heading"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center mb-14 md:mb-20">
          <p className="text-[#C9963A] text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4">
            ¿Cuál eres tú?
          </p>
          <h2
            id="tipos-heading"
            className="font-display font-bold text-[#F4EFE4] text-3xl sm:text-4xl md:text-5xl leading-tight text-balance"
          >
            No todas estamos en
            <br />
            <span className="text-[#C8472A]">el mismo punto.</span>
          </h2>
          <p className="mt-5 text-[#F4EFE4]/60 text-lg max-w-2xl mx-auto text-balance">
            Haz el quiz para descubrir tu tipo y recibe contenido diseñado exactamente para donde estás.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {userTypes.map((type) => (
            <UserTypeCard key={type.name} {...type} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a
            href="#quiz"
            className="group inline-flex items-center gap-2 px-8 py-4 bg-[#C8472A] text-[#F4EFE4] text-base font-semibold rounded-full hover:bg-[#e05a3a] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C8472A] focus:ring-offset-2 focus:ring-offset-[#0F0C09] shadow-lg shadow-[#C8472A]/20"
          >
            Descubrir mi tipo financiero
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}

function UserTypeCard({
  name,
  emoji,
  tagline,
  description,
  traits,
  accentColor,
  bgColor,
  featured,
}: {
  name: string;
  emoji: string;
  tagline: string;
  description: string;
  traits: string[];
  accentColor: string;
  bgColor: string;
  featured?: boolean;
}) {
  return (
    <article
      className={`relative rounded-2xl p-7 flex flex-col gap-5 transition-transform duration-300 hover:-translate-y-1 ${
        featured ? "ring-2 ring-[#C8472A] ring-offset-2 ring-offset-[#0F0C09]" : ""
      }`}
      style={{ backgroundColor: bgColor }}
    >
      {featured && (
        <div
          className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full text-[#F4EFE4] text-xs font-bold tracking-widest uppercase"
          style={{ backgroundColor: accentColor }}
        >
          Más popular
        </div>
      )}

      {/* Emoji + name */}
      <div className="flex items-start gap-4">
        <span
          className="text-3xl w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ backgroundColor: accentColor + "15" }}
          role="img"
          aria-label={name}
        >
          {emoji}
        </span>
        <div>
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-1"
            style={{ color: accentColor }}
          >
            {tagline}
          </p>
          <h3 className="font-display font-bold text-[#0F0C09] text-2xl leading-tight">
            {name}
          </h3>
        </div>
      </div>

      {/* Description */}
      <p className="text-[#0F0C09]/70 text-sm leading-relaxed">{description}</p>

      {/* Traits */}
      <ul className="space-y-2">
        {traits.map((trait) => (
          <li key={trait} className="flex items-center gap-2.5 text-sm text-[#0F0C09]/80">
            <span
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: accentColor }}
              aria-hidden="true"
            />
            {trait}
          </li>
        ))}
      </ul>
    </article>
  );
}
