import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Simulator } from "@/components/landing/Simulator";
import { Products } from "@/components/landing/Products";
import { Benefits } from "@/components/landing/Benefits";
import { CTA } from "@/components/landing/CTA";
import { Footer } from "@/components/landing/Footer";
import { FloatingWhatsApp } from "@/components/landing/FloatingWhatsApp";

const Index = () => {
  return (
    <div className="min-h-screen min-w-0 bg-background">
      <Header />
      <main className="min-w-0">
        <Hero />
        <Simulator />
        <Products />
        <Benefits />
        <CTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default Index;
