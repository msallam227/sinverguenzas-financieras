import { ArrowRight } from "lucide-react";

const offerings = [
  {
    icon: "✉️",
    label: "Newsletter",
    tag: "Disponible",
    tagColor: "#C9963A",
    title: "La Carta Sinvergüenza",
    description:
      "Una newsletter semanal que mezcla dinero, mentalidad y cultura. Sin spam, sin tecnicismos, con el tono de tu amiga que sabe de finanzas.",
    cta: "Suscribirme gratis",
    ctaHref: "#newsletter",
    available: true,
  },
  {
    icon: "🎙️",
    label: "Podcast",
    tag: "Disponible",
    tagColor: "#C9963A",
    title: "Sinvergüenzas Financieras Podcast",
    description:
      "Episodios semanales con historias reales, entrevistas y lecciones prácticas. Para escuchar en el bus, en el gym o mientras cocinas.",
    cta: "Escuchar episodio",
    ctaHref: "#",
    available: true,
  },
  {
    icon: "📖",
    label: "Guía",
    tag: "Gratis",
    tagColor: "#C8472A",
    title: "Guía: Tu primer presupuesto sin dolor",
    description:
      "La guía práctica para crear un presupuesto que realmente funciona con tu vida. Descargable, editable y sin jerga financiera.",
    cta: "Descargar gratis",
    ctaHref: "#newsletter",
    available: true,
  },
  {
    icon: "🛠️",
    label: "Herramientas",
    tag: "Próximamente",
    tagColor: "#0F0C09",
    title: "Kit de herramientas financieras",
    description:
      "Calculadoras de deuda, tracker de inversiones, simulador de retiro y más. Todo en español, diseñado para tu realidad.",
    cta: "Avisar cuando esté listo",
    ctaHref: "#newsletter",
    available: false,
  },
];

export default function WhatYouGet() {
  return (
    <section
      id="que-obtienes"
      className="bg-[#0F0C09] section-padding"
      aria-labelledby="whatyouget-heading"
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center mb-14 md:mb-20">
          <p className="text-[#C9963A] text-xs sm:text-sm font-semibold tracking-widest uppercase mb-4">
            Lo que encuentras aquí
          </p>
          <h2
            id="whatyouget-heading"
            className="font-display font-bold text-[#F4EFE4] text-3xl sm:text-4xl md:text-5xl leading-tight text-balance"
          >
            No un curso más.{" "}
            <span className="text-[#C8472A]">Un ecosistema.</span>
          </h2>
          <p className="mt-5 text-[#F4EFE4]/60 text-lg max-w-xl mx-auto text-balance">
            Todo lo que necesitas para transformar tu relación con el dinero — sin pagar una fortuna para empezar.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
          {offerings.map((item) => (
            <OfferingCard key={item.label} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function OfferingCard({
  icon,
  label,
  tag,
  tagColor,
  title,
  description,
  cta,
  ctaHref,
  available,
}: {
  icon: string;
  label: string;
  tag: string;
  tagColor: string;
  title: string;
  description: string;
  cta: string;
  ctaHref: string;
  available: boolean;
}) {
  return (
    <article
      className={`rounded-2xl p-7 flex flex-col gap-5 transition-all duration-300 ${
        available
          ? "bg-[#F4EFE4] hover:shadow-xl"
          : "bg-[#F4EFE4]/5 border border-[#F4EFE4]/10"
      }`}
    >
      {/* Icon + label row */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span
            className="w-11 h-11 rounded-xl flex items-center justify-center text-xl"
            style={{ backgroundColor: tagColor + "15" }}
            role="img"
            aria-label={label}
          >
            {icon}
          </span>
          <span
            className={`text-xs font-bold tracking-widest uppercase ${
              available ? "text-[#0F0C09]/50" : "text-[#F4EFE4]/40"
            }`}
          >
            {label}
          </span>
        </div>
        <span
          className="px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase"
          style={{
            backgroundColor: tagColor + "20",
            color: available ? tagColor : "#F4EFE4",
          }}
        >
          {tag}
        </span>
      </div>

      {/* Title */}
      <div>
        <h3
          className={`font-display font-bold text-xl leading-tight mb-2 ${
            available ? "text-[#0F0C09]" : "text-[#F4EFE4]/80"
          }`}
        >
          {title}
        </h3>
        <p
          className={`text-sm leading-relaxed ${
            available ? "text-[#0F0C09]/65" : "text-[#F4EFE4]/40"
          }`}
        >
          {description}
        </p>
      </div>

      {/* CTA */}
      <div className="mt-auto">
        <a
          href={ctaHref}
          className={`group inline-flex items-center gap-2 text-sm font-semibold transition-colors duration-200 focus:outline-none focus:underline ${
            available
              ? "text-[#C8472A] hover:text-[#a8391f]"
              : "text-[#F4EFE4]/30 pointer-events-none cursor-default"
          }`}
          tabIndex={available ? 0 : -1}
          aria-disabled={!available}
        >
          {cta}
          {available && (
            <ArrowRight
              size={15}
              className="group-hover:translate-x-1 transition-transform"
            />
          )}
        </a>
      </div>
    </article>
  );
}
