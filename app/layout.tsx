import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sinvergüenzas Financieras — Tu libertad financiera sin vergüenza",
  description:
    "Finanzas femeninas, holísticas y sin vergüenza. Para mujeres hispanohablantes que quieren libertad financiera sin juicios. Haz el quiz y descubre tu tipo financiero.",
  keywords: [
    "finanzas para mujeres",
    "educación financiera en español",
    "libertad financiera",
    "finanzas personales",
    "mujeres latinas",
  ],
  openGraph: {
    title: "Sinvergüenzas Financieras",
    description: "El dinero siempre fue tuyo. Finanzas femeninas, holísticas y sin vergüenza.",
    type: "website",
    locale: "es_ES",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
