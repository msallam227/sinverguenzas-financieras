import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import UserTypes from "@/components/UserTypes";
import PillarsGrid from "@/components/PillarsGrid";
import WhatYouGet from "@/components/WhatYouGet";
import FounderSection from "@/components/FounderSection";
import NewsletterSignup from "@/components/NewsletterSignup";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#F4EFE4]">
      <Navbar />
      <Hero />
      <ProblemSection />
      <UserTypes />
      <PillarsGrid />
      <WhatYouGet />
      <FounderSection />
      <NewsletterSignup />
      <Footer />
    </main>
  );
}
