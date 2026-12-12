import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { solutions } from "@/data/siteData";
import { trackEvent } from "@/lib/tracking";
import PageMeta from "@/components/PageMeta";
import ProcessSection from "@/components/ProcessSection";
import FinalCta from "@/components/FinalCta";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import NotFound from "@/pages/NotFound";
const SolutionDetail = () => {
  const { slug } = useParams();
  const solution = solutions.find(item => item.slug === slug);
  useEffect(() => { if (solution) trackEvent("view_service", { service: solution.slug }); }, [solution]);
  if (!solution) return <NotFound />;
  return <><PageMeta title={solution.territory} description={solution.description} path={`/solucoes/${slug}`} />
    <section className="editorial-container py-16 lg:py-24"><nav aria-label="Breadcrumb" className="mb-10 flex gap-2 text-xs text-muted-foreground"><Link to="/">Home</Link><span>/</span><Link to="/solucoes">Soluções</Link><span>/</span><span>{solution.title}</span></nav><p className="eyebrow mb-8 text-primary">{solution.number} / {solution.territory}</p><h1 className="display-lg max-w-5xl font-medium">{solution.headline}</h1><p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">{solution.description}</p><Link to={`/briefing?solution=${encodeURIComponent(solution.title)}`} className="text-link mt-8">Vamos conversar <ArrowUpRight className="h-5 w-5" /></Link></section>
    <section className="bg-light-section py-20 text-light-foreground"><div className="editorial-container grid gap-10 lg:grid-cols-12"><p className="eyebrow lg:col-span-3">O contexto</p><div className="lg:col-span-9"><h2 className="display-md mb-8 max-w-4xl font-medium">Uma solução começa pela pergunta certa.</h2><p className="max-w-3xl text-lg leading-relaxed text-light-foreground/70">{solution.problem}</p></div></div></section>
    <section className="editorial-container py-20 lg:py-28"><div className="grid gap-10 lg:grid-cols-12"><h2 className="display-md font-medium lg:col-span-5">O que isso muda<br />para o negócio.</h2><ul className="lg:col-span-7">{solution.benefits.map((benefit,index) => <li key={benefit} className="flex gap-6 border-t border-border py-6 text-lg"><span className="text-sm text-primary">0{index+1}</span>{benefit}</li>)}</ul></div><div className="mt-20 grid gap-10 lg:grid-cols-12"><h2 className="eyebrow text-muted-foreground lg:col-span-5">Nosso escopo de atuação</h2><div className="grid gap-x-8 md:grid-cols-2 lg:col-span-7">{solution.services.map(service => <p key={service} className="border-t border-border py-5">{service}</p>)}</div></div></section>
    <ProcessSection /><section className="editorial-container grid gap-10 py-20 lg:grid-cols-12"><h2 className="display-md font-medium lg:col-span-5">Algumas respostas.</h2><Accordion type="single" collapsible className="lg:col-span-7">{solution.faq.map((faq,index) => <AccordionItem key={faq.question} value={`q-${index}`}><AccordionTrigger className="py-6 text-left text-base">{faq.question}</AccordionTrigger><AccordionContent className="text-base leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent></AccordionItem>)}</Accordion></section><FinalCta />
  </>;
};
export default SolutionDetail;
