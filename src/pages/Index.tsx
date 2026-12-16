import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import DifferentialsSection from "@/components/DifferentialsSection";
import ProcessSection from "@/components/ProcessSection";
import AboutSection from "@/components/AboutSection";
import InsightsSection from "@/components/InsightsSection";
import FAQSection from "@/components/FAQSection";
import FinalCta from "@/components/FinalCta";
import PageMeta from "@/components/PageMeta";
import ProofOfImpact from "@/components/ProofOfImpact";
import LogosMarquee from "@/components/LogosMarquee";
const Index = () => <>
  <PageMeta title="Agência Innovation | Marketing, Branding e Tecnologia" description="Conectamos estratégia, criatividade e tecnologia para transformar marcas e acelerar negócios. Conheça as soluções da Agência Innovation." path="/" />
  <HeroSection /><LogosMarquee /><ServicesSection /><DifferentialsSection /><ProcessSection /><AboutSection /><ProofOfImpact /><InsightsSection /><FAQSection /><FinalCta />
</>;
export default Index;
