import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { ProblemSection } from "@/components/ProblemSection";
import { SolutionSection } from "@/components/SolutionSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { TargetAudienceSection } from "@/components/TargetAudienceSection";
import { BenefitsSection } from "@/components/BenefitsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <section id="cara-kerja">
          <HowItWorksSection />
        </section>
        <TargetAudienceSection />
        <section id="keuntungan">
          <BenefitsSection />
        </section>
        <section id="testimoni">
          <TestimonialsSection />
        </section>
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
