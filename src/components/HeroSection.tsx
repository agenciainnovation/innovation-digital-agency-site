import { ArrowDown, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { publishedProjects, siteConfig } from "@/data/siteData";
import { trackEvent } from "@/lib/tracking";
import BrandVisual from "@/components/BrandVisual";

const HeroSection = () => (
  <section id="home" className="relative overflow-hidden border-b border-border bg-background">
    <div className="editorial-container relative pb-8 pt-12 lg:pb-10 lg:pt-16">
      <div className="mb-10 flex items-center justify-between gap-4 lg:mb-14">
        <p className="eyebrow text-muted-foreground">Strategy. Creativity. Technology.</p>
        <span className="hidden text-xs text-muted-foreground sm:block">São Paulo · Brasil</span>
      </div>
      <div className="editorial-grid relative">
        <div className="relative z-10 col-span-4 min-w-0 md:col-span-6 lg:col-span-9">
          <p className="mb-5 font-display text-base font-medium text-primary">Agência Innovation / Beyond Marketing</p>
          <h1 className="display-xl max-w-6xl font-medium">Transformamos marcas em negócios preparados para o <span className="text-primary">futuro.</span></h1>
        </div>
        <div className="pointer-events-none absolute -right-16 top-2 hidden h-[460px] w-[460px] opacity-75 md:block lg:-right-12 lg:h-[520px] lg:w-[520px]">
          <BrandVisual />
        </div>
      </div>
      <div className="relative z-10 mt-10 grid gap-8 md:grid-cols-2 lg:mt-12 lg:grid-cols-12">
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground lg:col-span-5 lg:text-lg">{siteConfig.description}</p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 md:justify-end lg:col-span-7">
          <Link to="/briefing" onClick={() => trackEvent("click_cta", { location: "hero" })} className="inline-flex min-h-14 items-center justify-between gap-10 bg-primary px-6 font-semibold text-primary-foreground hover:bg-primary/90">Iniciar um projeto <ArrowUpRight className="h-5 w-5" /></Link>
          <Link to={publishedProjects.length ? "/projetos" : "/solucoes"} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground underline underline-offset-8">{publishedProjects.length ? "Explore nossos projetos" : "Conheça nossas soluções"}<ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </div>
      <div className="mt-12 flex items-center justify-between border-t border-border pt-6 lg:mt-14">
        <p className="text-xs text-muted-foreground">{siteConfig.tagline}</p>
        <a href="#servicos" className="flex h-11 w-11 items-center justify-center border border-border" aria-label="Explorar soluções"><ArrowDown className="h-4 w-4" /></a>
      </div>
    </div>
  </section>
);
export default HeroSection;
