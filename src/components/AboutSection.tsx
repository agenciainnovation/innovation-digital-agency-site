import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
const AboutSection = () => (
  <section className="py-20 lg:py-28"><div className="editorial-container grid gap-8 lg:grid-cols-12">
    <p className="eyebrow text-primary lg:col-span-3">03 / About us</p>
    <div className="lg:col-span-9"><h2 className="display-lg max-w-5xl font-medium">Não somos apenas uma agência. Somos parceiros da sua evolução.</h2><div className="mt-10 grid gap-8 md:grid-cols-2"><p className="text-lg leading-relaxed text-muted-foreground">Acreditamos que o futuro não acontece por acaso. Ele é construído por marcas que questionam, inovam e têm coragem de ir além do convencional.</p><div><p className="leading-relaxed text-muted-foreground">Conectamos estratégia, criatividade e tecnologia para transformar ideias em experiências, desafios em oportunidades e marcas em negócios preparados para evoluir.</p><Link to="/sobre" className="text-link mt-6">Conheça a Innovation <ArrowUpRight className="h-5 w-5" /></Link></div></div></div>
  </div></section>
);
export default AboutSection;
