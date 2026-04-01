const footerLinks = {
  Plataforma: [
    { label: "El Quiz", href: "#quiz" },
    { label: "Los 7 Pilares", href: "#pilares" },
    { label: "Tipos financieros", href: "#tipos" },
    { label: "Newsletter", href: "#newsletter" },
  ],
  Recursos: [
    { label: "Podcast", href: "#" },
    { label: "Guía gratuita", href: "#newsletter" },
    { label: "Blog", href: "#" },
    { label: "Herramientas (próx.)", href: "#newsletter" },
  ],
  Legal: [
    { label: "Política de privacidad", href: "#" },
    { label: "Términos de uso", href: "#" },
    { label: "Descargo de responsabilidad", href: "#" },
  ],
};

const socialLinks = [
  { label: "Instagram", href: "#", icon: "📸" },
  { label: "TikTok", href: "#", icon: "🎵" },
  { label: "Spotify", href: "#", icon: "🎙️" },
  { label: "YouTube", href: "#", icon: "▶️" },
];

export default function Footer() {
  return (
    <footer className="bg-[#0F0C09] pt-16 pb-8" role="contentinfo">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12 pb-12 border-b border-[#F4EFE4]/10">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <a
              href="#"
              className="font-display font-bold text-[#F4EFE4] text-xl leading-tight block mb-4"
            >
              Sinvergüenzas
              <span className="text-[#C8472A]"> Financieras</span>
            </a>
            <p className="text-[#F4EFE4]/50 text-sm leading-relaxed mb-6">
              Finanzas femeninas, holísticas y sin vergüenza. Para mujeres hispanohablantes que quieren libertad financiera.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-9 h-9 rounded-full bg-[#F4EFE4]/5 border border-[#F4EFE4]/10 flex items-center justify-center text-sm hover:bg-[#C8472A]/20 hover:border-[#C8472A]/30 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#C8472A]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-[#F4EFE4]/30 text-xs font-bold tracking-widest uppercase mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-[#F4EFE4]/60 text-sm hover:text-[#C8472A] transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[#F4EFE4]/30 text-xs">
          <p>
            © {new Date().getFullYear()} Sinvergüenzas Financieras. Todos los derechos reservados.
          </p>
          <p className="text-center sm:text-right">
            El contenido de esta plataforma es educativo y no constituye asesoría financiera profesional.
          </p>
        </div>
      </div>
    </footer>
  );
}
