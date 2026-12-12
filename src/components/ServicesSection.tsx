import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { solutions } from "@/data/siteData";

const ServicesSection = () => (
  <section id="servicos" className="bg-light-section py-20 text-light-foreground lg:py-28">
    <div className="editorial-container">
      <div className="mb-12 grid gap-6 lg:grid-cols-12">
        <p className="eyebrow lg:col-span-3">01 / Our expertise</p>
        <div className="lg:col-span-9"><h2 className="display-md max-w-4xl font-medium">Tudo o que sua marca precisa para ir além.</h2><p className="mt-6 max-w-2xl leading-relaxed text-light-foreground/65">Integramos diferentes competências para desenvolver soluções que acompanham os desafios e as oportunidades de cada negócio.</p></div>
      </div>
      <div className="border-t border-light-foreground/25">
        {solutions.map((solution) => (
          <Link key={solution.slug} to={`/solucoes/${solution.slug}`} className="group grid items-start gap-4 border-b border-light-foreground/25 py-8 transition-colors hover:bg-primary md:grid-cols-12 md:items-center md:gap-6 lg:py-10">
            <span className="text-sm text-light-foreground/60 md:col-span-1">{solution.number}</span>
            <h3 className="font-display text-2xl font-medium md:col-span-6 lg:text-3xl">{solution.territory}</h3>
            <p className="max-w-sm text-sm leading-relaxed text-light-foreground/65 md:col-span-4">{solution.description}</p>
            <ArrowUpRight className="h-6 w-6 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 md:col-span-1 md:justify-self-end" />
          </Link>
        ))}
      </div>
    </div>
  </section>
);
export default ServicesSection;
