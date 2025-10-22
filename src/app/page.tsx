import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { LogosBar } from "@/components/LogosBar";
import { HowItWorks } from "@/components/HowItWorks";
import { Features } from "@/components/Features";
import { Courses } from "@/components/Courses";
import { Testimonials } from "@/components/Testimonials";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="font-sans">
      <Header />
      <Hero />
      <LogosBar />
      <HowItWorks />
      <Features />
      <Courses />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
