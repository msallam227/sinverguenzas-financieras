"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle } from "lucide-react";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    // Simulate async submit — replace with real API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  }

  return (
    <section
      id="newsletter"
      className="bg-[#C8472A] section-padding"
      aria-labelledby="newsletter-heading"
    >
      <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center">
        {/* Eyebrow */}
        <p className="text-[#F4EFE4]/70 text-xs sm:text-sm font-semibold tracking-widest uppercase mb-5">
          La Carta Sinvergüenza
        </p>

        {/* Headline */}
        <h2
          id="newsletter-heading"
          className="font-display font-bold text-[#F4EFE4] text-3xl sm:text-4xl md:text-5xl leading-tight mb-5 text-balance"
        >
          Una carta semanal que
          <br />
          <span className="italic">te hace más libre.</span>
        </h2>

        {/* Description */}
        <p className="text-[#F4EFE4]/80 text-lg mb-10 max-w-xl mx-auto text-balance">
          Sin spam. Sin cosas que ya sabes. Solo dinero, cultura y honestidad — cada semana en tu bandeja de entrada.
        </p>

        {/* Benefits */}
        <ul className="flex flex-wrap justify-center gap-4 mb-10">
          {[
            "1 tema financiero en profundidad",
            "Recursos gratuitos",
            "Comunidad privada",
            "Sin costo",
          ].map((benefit) => (
            <li
              key={benefit}
              className="flex items-center gap-2 text-[#F4EFE4]/90 text-sm font-medium"
            >
              <CheckCircle size={15} className="text-[#C9963A] flex-shrink-0" />
              {benefit}
            </li>
          ))}
        </ul>

        {/* Form or success state */}
        {submitted ? (
          <div className="inline-flex flex-col items-center gap-3 px-8 py-6 bg-[#F4EFE4] rounded-2xl">
            <CheckCircle size={32} className="text-[#C8472A]" />
            <p className="font-display font-bold text-[#0F0C09] text-xl">
              ¡Bienvenida, sinvergüenza!
            </p>
            <p className="text-[#0F0C09]/60 text-sm">
              Revisa tu correo para confirmar tu suscripción.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            aria-label="Formulario de suscripción a newsletter"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              Tu correo electrónico
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tucorreo@ejemplo.com"
              required
              autoComplete="email"
              className="flex-1 px-5 py-3.5 rounded-full bg-[#F4EFE4] text-[#0F0C09] placeholder:text-[#0F0C09]/40 text-sm font-medium border-2 border-transparent focus:outline-none focus:border-[#C9963A] transition-colors"
              aria-required="true"
            />
            <button
              type="submit"
              disabled={loading}
              className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#0F0C09] text-[#F4EFE4] text-sm font-bold rounded-full hover:bg-[#1a1612] disabled:opacity-70 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#F4EFE4] focus:ring-offset-2 focus:ring-offset-[#C8472A] whitespace-nowrap"
              aria-label="Unirte a la carta"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-[#F4EFE4]/30 border-t-[#F4EFE4] rounded-full animate-spin" />
              ) : (
                <>
                  Únete gratis
                  <ArrowRight
                    size={15}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </>
              )}
            </button>
          </form>
        )}

        {/* Disclaimer */}
        {!submitted && (
          <p className="mt-4 text-[#F4EFE4]/50 text-xs">
            Sin spam, nunca. Cancela cuando quieras.
          </p>
        )}
      </div>
    </section>
  );
}
