import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { publishedProjects } from "@/data/siteData";
import { getVerifiedResults } from "@/lib/projects";
import PageMeta from "@/components/PageMeta";
import FinalCta from "@/components/FinalCta";
import FadeUp from "@/components/FadeUp";
import NotFound from "@/pages/NotFound";
import { trackEvent } from "@/lib/tracking";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = publishedProjects.find(item => item.slug === slug);
  useEffect(() => { if (project) trackEvent("view_case", { case: project.slug }); }, [project]);
  if (!project) return <NotFound />;
  const next = publishedProjects[(publishedProjects.indexOf(project) + 1) % publishedProjects.length];
  const results = getVerifiedResults([project]);
  const milestones = project.milestones.filter(item => item.verified);
  return <>
    <PageMeta title={project.client} description={project.title} path={`/projetos/${project.slug}`} />
    <section className="editorial-container py-16 lg:py-24">
      <Link to="/projetos" className="text-link mb-12">Todos os projetos</Link>
      <p className="eyebrow mb-6 text-primary">{project.eyebrow || project.category}</p>
      <p className="mb-8 text-xl text-muted-foreground">{project.client}</p>
      <h1 className="display-lg max-w-6xl font-medium text-balance">{project.title}</h1>
      {project.introduction && <p className="mt-10 max-w-3xl text-xl leading-relaxed text-muted-foreground">{project.introduction}</p>}
    </section>
    <img src={project.heroImage} alt={`Projeto ${project.client}`} className="aspect-[16/9] w-full object-cover" fetchPriority="high" />
    <div className="editorial-container pb-20">
      <section className="grid gap-8 border-b border-border py-10 md:grid-cols-3" aria-label="Identificação do projeto">
        <div><h2 className="eyebrow mb-3 text-muted-foreground">Cliente / Segmento</h2><p>{project.client}</p><p className="mt-2 text-muted-foreground">{project.industry || project.segment}</p></div>
        <div><h2 className="eyebrow mb-3 text-muted-foreground">Especialidades</h2><p className="leading-relaxed">{project.services.join(" · ")}</p></div>
        <div>{project.year && <p className="mb-3">{project.year}</p>}{project.credits && <><h2 className="eyebrow mb-3 text-muted-foreground">Autoria e participação</h2><p className="leading-relaxed">{project.credits}</p></>}</div>
      </section>
      {[{ label: "O contexto", text: project.overview }, { label: "O desafio", text: project.challenge }, { label: "A estratégia", text: project.strategy }, { label: "As soluções", text: project.solution }].filter(block => block.text).map(block => <FadeUp key={block.label}><section className="grid gap-8 border-b border-border py-12 lg:grid-cols-12"><h2 className="eyebrow text-primary lg:col-span-4">{block.label}</h2><p className="whitespace-pre-line text-xl leading-relaxed text-muted-foreground lg:col-span-8">{block.text}</p></section></FadeUp>)}
      {project.gallery.length > 0 && <section aria-label="Galeria do projeto" className="mt-14 grid gap-8 md:grid-cols-2">{project.gallery.map((image, index) => <figure key={image.src} className={index % 3 === 0 ? "md:col-span-2" : ""}><img src={image.src} alt={image.alt} loading="lazy" className="w-full" /></figure>)}</section>}
      {(results.length > 0 || milestones.length > 0 || project.impact) && <section className="mt-14 border-t border-border py-12"><h2 className="eyebrow mb-8 text-primary">A transformação</h2>{project.impact && <p className="max-w-3xl text-xl leading-relaxed text-muted-foreground">{project.impact}</p>}
        {results.length > 0 && <div className="mt-12 grid gap-10 md:grid-cols-2">{results.map(result => <div key={result.label} className="border-t border-border pt-8"><p className="display-xl text-primary">{result.value}</p><p className="mt-5 max-w-lg text-lg">{result.label}</p><p className="mt-3 text-sm text-muted-foreground">{result.period} · {result.comparisonBase}</p><p className="mt-2 text-xs text-muted-foreground">Fonte: {result.source}</p></div>)}</div>}
        {milestones.length > 0 && <div className="mt-12 grid gap-8 md:grid-cols-3">{milestones.map(item => <div key={item.title} className="border-t border-border pt-8"><h3 className="text-3xl uppercase text-primary">{item.title}</h3><p className="mt-5 leading-relaxed text-muted-foreground">{item.description}</p></div>)}</div>}
      </section>}
      {project.closing && <p className="display-md max-w-5xl border-t border-border py-16 text-balance">{project.closing}</p>}
      {next && next.slug !== project.slug && <Link to={`/projetos/${next.slug}`} className="group mt-8 block border-t border-border pt-10"><p className="eyebrow mb-6 text-muted-foreground">Próximo projeto</p><div className="aspect-[16/9] overflow-hidden"><img src={next.heroImage} alt={next.client} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none" /></div><div className="mt-6 flex items-center justify-between gap-6"><h2 className="display-md">{next.client}</h2><ArrowUpRight className="h-8 w-8 text-primary" /></div></Link>}
    </div>
    <FinalCta caseMode caseOrigin={project.slug} />
  </>;
};
export default ProjectDetail;
