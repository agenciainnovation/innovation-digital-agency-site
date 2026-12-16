import { Link, useSearchParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { publishedProjects, portfolioCopy } from "@/data/siteData";
import { Button } from "@/components/ui/button";
import PageMeta from "@/components/PageMeta";
import FinalCta from "@/components/FinalCta";

const Projects = () => {
  const [params, setParams] = useSearchParams();
  const filter = params.get("segment") || "Todos";
  const filtered = publishedProjects.filter(project => filter === "Todos" || project.segment === filter);
  const changeFilter = (value: string) => setParams(previous => {
    const next = new URLSearchParams(previous);
    if (value === "Todos") next.delete("segment"); else next.set("segment", value);
    return next;
  });
  return <>
    <PageMeta title="Success Stories | Projetos" description={portfolioCopy.headline} path="/projetos" noindex={!publishedProjects.length} />
    <section className="editorial-container py-16 lg:py-24">
      <p className="eyebrow mb-8 text-primary">{portfolioCopy.eyebrow}</p>
      <h1 className="display-lg max-w-6xl font-medium text-balance">{portfolioCopy.headline}</h1>
      <div className="mt-12 grid gap-8 border-t border-border pt-8 lg:grid-cols-12">
        <p className="max-w-lg text-2xl leading-relaxed lg:col-span-5">{portfolioCopy.introduction}</p>
        <div className="space-y-5 text-lg leading-relaxed text-muted-foreground lg:col-span-6 lg:col-start-7">
          {portfolioCopy.paragraphs.map(text => <p key={text}>{text}</p>)}
        </div>
      </div>
      {publishedProjects.length > 0 ? <>
        <div className="mt-14 flex flex-wrap gap-3" aria-label="Filtrar projetos por segmento">
          {["Todos", ...new Set(publishedProjects.map(project => project.segment))].map(item =>
            <Button key={item} onClick={() => changeFilter(item)} aria-pressed={item === filter} variant={item === filter ? "default" : "outline"} className="min-h-11 rounded-none">{item}</Button>)}
        </div>
        {(["featured", "selected"] as const).map(collection => {
          const items = filtered.filter(project => project.collection === collection);
          return items.length > 0 && <section key={collection} className="mt-16" aria-label={collection === "featured" ? "Projetos em destaque" : "Trabalhos selecionados"}>
            <h2 className="eyebrow mb-8 border-b border-border pb-5 text-muted-foreground">{collection === "featured" ? "Featured projects" : "Selected works"}</h2>
            <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
              {items.map((project, index) => <Link key={project.slug} to={`/projetos/${project.slug}`} className={`group ${collection === "featured" && index === 0 ? "md:col-span-2" : ""}`}>
                <div className="aspect-[16/10] overflow-hidden bg-card"><img src={project.heroImage} alt={project.client} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none" /></div>
                <div className="mt-6 flex justify-between gap-6"><div><p className="eyebrow text-muted-foreground">{project.category}</p><h3 className="mt-3 text-3xl">{project.client}</h3><p className="mt-3 max-w-3xl text-muted-foreground">{project.title}</p></div><ArrowUpRight className="h-6 w-6 shrink-0 text-primary" /></div>
              </Link>)}
            </div>
          </section>;
        })}
        {!filtered.length && <p role="status" className="mt-12 text-muted-foreground">Nenhum projeto publicado neste segmento.</p>}
      </> : <div className="mt-14 border-t border-border pt-8"><p role="status" className="max-w-xl text-lg leading-relaxed text-muted-foreground">Nosso portfólio está em curadoria. Vamos conversar sobre o que podemos construir para a sua marca?</p><Link to="/briefing" className="text-link mt-6">Iniciar uma conversa <ArrowUpRight className="h-5 w-5" /></Link></div>}
    </section>
    <FinalCta caseMode />
  </>;
};
export default Projects;
