"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "El Quiz", href: "#quiz" },
  { label: "Para ti", href: "#tipos" },
  { label: "Pilares", href: "#pilares" },
  { label: "La Carta", href: "#newsletter" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#F4EFE4]/95 backdrop-blur-sm border-b border-[#0F0C09]/10">
      <nav className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="font-display font-bold text-[#0F0C09] text-lg sm:text-xl leading-tight tracking-tight"
        >
          Sinvergüenzas
          <span className="text-[#C8472A]"> Financieras</span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium text-[#0F0C09]/70 hover:text-[#C8472A] transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <a
          href="#quiz"
          className="hidden md:inline-flex items-center px-5 py-2.5 bg-[#C8472A] text-[#F4EFE4] text-sm font-semibold rounded-full hover:bg-[#a8391f] transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-[#C8472A] focus:ring-offset-2"
        >
          Haz el quiz
        </a>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="md:hidden p-2 rounded-lg text-[#0F0C09] hover:bg-[#0F0C09]/5 transition-colors"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#F4EFE4] border-t border-[#0F0C09]/10 px-5 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-base font-medium text-[#0F0C09] py-2 border-b border-[#0F0C09]/10 hover:text-[#C8472A] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#quiz"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex justify-center items-center px-5 py-3 bg-[#C8472A] text-[#F4EFE4] font-semibold rounded-full hover:bg-[#a8391f] transition-colors"
          >
            Haz el quiz
          </a>
        </div>
      )}
    </header>
  );
}
